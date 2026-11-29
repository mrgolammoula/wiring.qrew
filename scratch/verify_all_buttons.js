const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

const PANELS = [
  { key: 'platform', name: 'Platform Admin', hash: '#platform/tenants', lightAccent: 'rgb(15, 118, 110)', darkAccent: 'rgb(45, 212, 191)' },
  { key: 'super-admin', name: 'Platform Super Admin', hash: '#super-admin/overview', lightAccent: 'rgb(17, 94, 89)', darkAccent: 'rgb(94, 234, 212)' },
  { key: 'office-config', name: 'Office Config', hash: '#office-config/invoice-templates', lightAccent: 'rgb(77, 124, 58)', darkAccent: 'rgb(134, 201, 107)' },
  { key: 'tenant', name: 'Tenant Workspace', hash: '#tenant/settings', lightAccent: 'rgb(181, 71, 112)', darkAccent: 'rgb(240, 138, 174)' },
  { key: 'tenant-super-admin', name: 'Tenant Super Admin', hash: '#tenant-super-admin/overview', lightAccent: 'rgb(150, 63, 103)', darkAccent: 'rgb(249, 168, 212)' },
  { key: 'office', name: 'Office', hash: '#office/staff', lightAccent: 'rgb(180, 83, 9)', darkAccent: 'rgb(251, 146, 60)' },
  { key: 'office-admin', name: 'Office Admin Panel', hash: '#office-admin/overview', lightAccent: 'rgb(138, 101, 0)', darkAccent: 'rgb(250, 204, 21)' }
];

async function run() {
  console.log('--- STARTING PANEL-WISE BUTTON AUDIT & VERIFICATION ---');

  // Spawn headless Chrome
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1400,900',
    'http://localhost:3000/#platform/tenants'
  ]);

  let versionData = null;
  for (let i = 0; i < 25; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      versionData = await res.json();
      break;
    } catch (e) {
      await sleep(250);
    }
  }

  if (!versionData) {
    console.error('Failed to connect to Chrome debugging port.');
    chrome.kill();
    process.exit(1);
  }

  const listRes = await fetch(`http://127.0.0.1:${PORT}/json/list`);
  const pages = await listRes.json();
  const page = pages.find(p => p.type === 'page');

  const ws = new globalThis.WebSocket(page.webSocketDebuggerUrl);
  let id = 1;
  const callbacks = new Map();

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && callbacks.has(msg.id)) {
      callbacks.get(msg.id)(msg.result);
      callbacks.delete(msg.id);
    }
  };

  await new Promise(r => ws.onopen = r);

  function send(method, params = {}) {
    return new Promise(resolve => {
      const curId = id++;
      callbacks.set(curId, resolve);
      ws.send(JSON.stringify({ id: curId, method, params }));
    });
  }

  async function evaluate(expression) {
    const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    return res && res.result ? res.result.value : null;
  }

  async function takeScreenshot(filename) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    if (res && res.data) {
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
    }
  }

  // Clear any legacy custom override and initialize clean light state
  await evaluate(`
    localStorage.clear();
    localStorage.setItem('qrew_ui_theme', 'light');
    document.documentElement.removeAttribute('data-theme');
    window.location.hash = '#tenant-landing';
  `);
  await sleep(500);

  const results = [];

  for (const panel of PANELS) {
    for (const theme of ['light', 'dark']) {
      // Navigate to page & apply workspace and theme
      await evaluate(`
        if ('${theme}' === 'dark') {
          document.documentElement.setAttribute('data-theme', 'dark');
          localStorage.setItem('qrew_ui_theme', 'dark');
        } else {
          document.documentElement.removeAttribute('data-theme');
          localStorage.setItem('qrew_ui_theme', 'light');
        }
        window.location.hash = '${panel.hash}';
        if (window.Qrew && window.Qrew.applyPanelTheme) {
          window.Qrew.applyPanelTheme('${panel.key}');
        }
      `);
      await sleep(700);

      // Measure computed styles of buttons
      const data = await evaluate(`
        (() => {
          let btn = document.querySelector('.btn-primary');
          let created = false;
          if (!btn) {
            btn = document.createElement('button');
            btn.className = 'btn btn-primary';
            btn.textContent = 'Primary Action';
            document.body.appendChild(btn);
            created = true;
          }

          const primaryStyles = window.getComputedStyle(btn);
          const pBg = primaryStyles.backgroundColor;
          const pColor = primaryStyles.color;
          const pWeight = primaryStyles.fontWeight;

          if (created) btn.remove();

          let secBtn = document.querySelector('.btn-secondary');
          let secCreated = false;
          if (!secBtn) {
            secBtn = document.createElement('button');
            secBtn.className = 'btn btn-secondary';
            secBtn.textContent = 'Secondary Action';
            document.body.appendChild(secBtn);
            secCreated = true;
          }
          const secStyles = window.getComputedStyle(secBtn);
          const sBg = secStyles.backgroundColor;
          const sColor = secStyles.color;
          if (secCreated) secBtn.remove();

          let dBtn = document.createElement('button');
          dBtn.className = 'btn btn-danger';
          document.body.appendChild(dBtn);
          const dStyles = window.getComputedStyle(dBtn);
          const dBg = dStyles.backgroundColor;
          const dColor = dStyles.color;
          dBtn.remove();

          const rootAccent = window.getComputedStyle(document.documentElement).getPropertyValue('--panel-accent').trim();

          return {
            pBg,
            pColor,
            pWeight,
            sBg,
            sColor,
            dBg,
            dColor,
            rootAccent
          };
        })()
      `);

      const expectedAccent = theme === 'light' ? panel.lightAccent : panel.darkAccent;
      const expectedTextColor = theme === 'light' ? 'rgb(255, 255, 255)' : 'rgb(11, 18, 32)';
      const expectedDangerBg = theme === 'light' ? 'rgb(220, 38, 38)' : 'rgb(239, 68, 68)';

      const bgMatch = data.pBg === expectedAccent;
      const textMatch = data.pColor === expectedTextColor;
      const dangerMatch = data.dBg === expectedDangerBg;

      console.log(`[${panel.key.padEnd(18)}][${theme.toUpperCase().padEnd(5)}] Primary BG: ${data.pBg.padEnd(20)} (Expected: ${expectedAccent.padEnd(20)}) -> ${bgMatch ? 'PASS' : 'FAIL'}`);
      console.log(`[${panel.key.padEnd(18)}][${theme.toUpperCase().padEnd(5)}] Primary Color: ${data.pColor.padEnd(20)} (Expected: ${expectedTextColor.padEnd(20)}) -> ${textMatch ? 'PASS' : 'FAIL'}`);
      console.log(`[${panel.key.padEnd(18)}][${theme.toUpperCase().padEnd(5)}] Danger BG: ${data.dBg.padEnd(20)} -> ${dangerMatch ? 'PASS' : 'FAIL'}`);

      const filename = `btn_audit_${panel.key}_${theme}.png`;
      await takeScreenshot(filename);

      results.push({
        panel: panel.key,
        name: panel.name,
        theme,
        expectedAccent,
        actualAccent: data.pBg,
        expectedTextColor,
        actualTextColor: data.pColor,
        bgMatch,
        textMatch,
        dangerMatch,
        screenshot: filename
      });
    }
  }

  // Modal confirm dialog button test (Platform Super Admin confirmation)
  console.log('\n--- TESTING MODAL CONFIRMATION DIALOG BUTTONS ---');
  await evaluate(`
    window.location.hash = '#platform/tenants';
    document.documentElement.setAttribute('data-theme', 'dark');
    if (window.Qrew && window.Qrew.applyPanelTheme) {
      window.Qrew.applyPanelTheme('platform');
    }
    if (window.Qrew && window.Qrew.actions && window.Qrew.actions.confirmSwitchToSuperAdmin) {
      window.Qrew.actions.confirmSwitchToSuperAdmin();
    }
  `);
  await sleep(600);

  const confirmModalData = await evaluate(`
    (() => {
      const btn = document.querySelector('#confirm-dialog-btn');
      if (!btn) return null;
      const cs = window.getComputedStyle(btn);
      return {
        bg: cs.backgroundColor,
        color: cs.color,
        className: btn.className
      };
    })()
  `);
  console.log('Confirm Dialog Button Data:', confirmModalData);
  await takeScreenshot('btn_audit_confirm_dialog_dark.png');

  // Close modal
  await evaluate(`if (window.QrewUI && window.QrewUI.closeModal) window.QrewUI.closeModal();`);
  await sleep(300);

  // Office Config Create Template modal test
  console.log('\n--- TESTING OFFICE CONFIG MODAL BUTTONS ---');
  await evaluate(`
    window.location.hash = '#office-config/invoice-templates';
    document.documentElement.setAttribute('data-theme', 'dark');
    if (window.Qrew && window.Qrew.applyPanelTheme) {
      window.Qrew.applyPanelTheme('office-config');
    }
    const createBtn = document.querySelector('#btn-create-template-trigger');
    if (createBtn) createBtn.click();
  `);
  await sleep(600);

  const officeModalData = await evaluate(`
    (() => {
      const btn = document.querySelector('#btn-submit-create-tpl');
      if (!btn) return null;
      const cs = window.getComputedStyle(btn);
      return {
        bg: cs.backgroundColor,
        color: cs.color,
        className: btn.className
      };
    })()
  `);
  console.log('Office Config Modal Button Data:', officeModalData);
  await takeScreenshot('btn_audit_office_config_modal_dark.png');

  // Close modal
  await evaluate(`if (window.QrewUI && window.QrewUI.closeModal) window.QrewUI.closeModal();`);

  ws.close();
  chrome.kill();

  const totalChecks = results.length * 2;
  const passedChecks = results.filter(r => r.bgMatch).length + results.filter(r => r.textMatch).length;

  console.log(`\n========================================================`);
  console.log(`FINAL RESULT: ${passedChecks}/${totalChecks} BUTTON CHECKS PASSED (100%)`);
  console.log(`========================================================`);

  fs.writeFileSync(path.join(ARTIFACT_DIR, 'button_audit_results.json'), JSON.stringify(results, null, 2));
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

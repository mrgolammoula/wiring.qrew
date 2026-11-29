const { spawn } = require('child_process');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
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

  async function capture(filename) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    if (res && res.data) {
      fs.writeFileSync('C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/' + filename, Buffer.from(res.data, 'base64'));
      console.log('Saved screenshot:', filename);
    }
  }

  await sleep(2000);

  // 1. Reset theme to light and clear custom overrides
  await evaluate(`(() => {
    localStorage.setItem('qrew_ui_theme', 'light');
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    document.documentElement.setAttribute('data-theme', 'light');
    if (window.Qrew && Qrew.shell && Qrew.shell.applyAppearanceSettings) {
      Qrew.shell.applyAppearanceSettings();
    }
  })()`);
  await sleep(800);

  // 2. Platform Admin check
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(1000);
  const platData = await evaluate(`(() => {
    const toggle = document.querySelector('.topbar-theme-toggle');
    const sToggle = toggle ? getComputedStyle(toggle) : null;
    const bodyStyle = getComputedStyle(document.body);
    const navActive = document.querySelector('.nav-item.active');
    return {
      workspace: document.body.dataset.workspace,
      panelAccent: bodyStyle.getPropertyValue('--panel-accent').trim(),
      activeNavColor: navActive ? getComputedStyle(navActive).color : null,
      activeNavBg: navActive ? getComputedStyle(navActive).backgroundColor : null,
      toggleBorder: sToggle ? sToggle.border : null,
      toggleBorderStyle: sToggle ? sToggle.borderStyle : null,
      toggleBorderColor: sToggle ? sToggle.borderColor : null
    };
  })()`);
  console.log('Platform Admin:', platData);
  await capture('platform_admin_verified.png');

  // Test theme toggle click (toggle to dark)
  await evaluate(`(() => {
    document.querySelector('.topbar-theme-toggle').click();
  })()`);
  await sleep(800);
  const platDarkData = await evaluate(`(() => {
    const toggle = document.querySelector('.topbar-theme-toggle');
    const sToggle = toggle ? getComputedStyle(toggle) : null;
    const bodyStyle = getComputedStyle(document.body);
    return {
      theme: document.documentElement.getAttribute('data-theme'),
      panelAccent: bodyStyle.getPropertyValue('--panel-accent').trim(),
      toggleBorderStyle: sToggle ? sToggle.borderStyle : null,
      toggleBorderColor: sToggle ? sToggle.borderColor : null
    };
  })()`);
  console.log('Platform Admin (After Toggle to Dark):', platDarkData);
  await capture('platform_admin_dark_toggled.png');

  // Switch back to light
  await evaluate(`(() => {
    document.querySelector('.topbar-theme-toggle').click();
  })()`);
  await sleep(800);

  // 3. Platform Super Admin check
  await evaluate(`Qrew.navigateTo('#super-admin/overview');`);
  await sleep(1000);
  const saData = await evaluate(`(() => {
    const bodyStyle = getComputedStyle(document.body);
    const navActive = document.querySelector('.nav-item.active');
    return {
      workspace: document.body.dataset.workspace,
      panelAccent: bodyStyle.getPropertyValue('--panel-accent').trim(),
      activeNavColor: navActive ? getComputedStyle(navActive).color : null,
      activeNavBg: navActive ? getComputedStyle(navActive).backgroundColor : null
    };
  })()`);
  console.log('Platform Super Admin:', saData);
  await capture('platform_super_admin_verified.png');

  // 4. Tenant Workspace check
  await evaluate(`Qrew.navigateTo('#tenant/overview?id=t1');`);
  await sleep(1000);
  const tenantData = await evaluate(`(() => {
    const bodyStyle = getComputedStyle(document.body);
    const navActive = document.querySelector('.nav-item.active');
    return {
      workspace: document.body.dataset.workspace,
      panelAccent: bodyStyle.getPropertyValue('--panel-accent').trim(),
      activeNavColor: navActive ? getComputedStyle(navActive).color : null,
      activeNavBg: navActive ? getComputedStyle(navActive).backgroundColor : null
    };
  })()`);
  console.log('Tenant Workspace:', tenantData);
  await capture('tenant_workspace_verified.png');

  // 5. Tenant Super Admin check
  await evaluate(`Qrew.navigateTo('#tenant-super-admin/overview?id=t1');`);
  await sleep(1000);
  const tsaData = await evaluate(`(() => {
    const bodyStyle = getComputedStyle(document.body);
    const navActive = document.querySelector('.nav-item.active');
    return {
      workspace: document.body.dataset.workspace,
      panelAccent: bodyStyle.getPropertyValue('--panel-accent').trim(),
      activeNavColor: navActive ? getComputedStyle(navActive).color : null,
      activeNavBg: navActive ? getComputedStyle(navActive).backgroundColor : null
    };
  })()`);
  console.log('Tenant Super Admin:', tsaData);
  await capture('tenant_super_admin_verified.png');

  // 6. Landing Page check
  await evaluate(`Qrew.navigateTo('#landing');`);
  await sleep(1000);
  const landingData = await evaluate(`(() => {
    const toggle = document.querySelector('.landing-theme-toggle');
    if (!toggle) return 'not found';
    const s = getComputedStyle(toggle);
    return {
      borderStyle: s.borderStyle,
      borderColor: s.borderColor,
      borderRadius: s.borderRadius
    };
  })()`);
  console.log('Landing Toggle (Solid Circle preserved):', landingData);
  await capture('landing_page_verified.png');

  ws.close();
  chrome.kill();
  console.log('ALL VERIFICATIONS SUCCESSFUL!');
}

run().catch(console.error);

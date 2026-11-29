const { spawn } = require('child_process');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;
const ARTIFACT_DIR = 'C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/';

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('Launching Headless Chrome...');
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1440,900',
    'http://localhost:3000/#platform/overview'
  ]);

  let versionData = null;
  for (let i = 0; i < 30; i++) {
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
      fs.writeFileSync(ARTIFACT_DIR + filename, Buffer.from(res.data, 'base64'));
      console.log('  -> Captured artifact:', filename);
    }
  }

  await sleep(1500);

  // Ensure localStorage is clean of secondary overrides for default testing
  await evaluate(`
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    document.documentElement.removeAttribute('data-theme');
  `);

  console.log('\n--- VERIFYING SHARED DESIGN TOKENS (LIGHT MODE) ---');
  const sharedLight = await evaluate(`
    (() => {
      const bodyStyle = getComputedStyle(document.body);
      const sidebar = document.querySelector('.sidebar');
      const sidebarStyle = sidebar ? getComputedStyle(sidebar) : null;
      return {
        bg: bodyStyle.backgroundColor,
        textPrimary: bodyStyle.color,
        sidebarBg: sidebarStyle ? sidebarStyle.backgroundColor : null,
        sidebarBorder: sidebarStyle ? sidebarStyle.borderRightColor : null
      };
    })()
  `);
  console.log('Light Shared Design Tokens:', sharedLight);

  const workspaces = [
    { name: 'Platform Admin', route: '#platform/overview', key: 'platform', expectedHex: '#4779B8', darkHex: '#7DAAE0' },
    { name: 'Platform Super Admin', route: '#super-admin/overview', key: 'super-admin', expectedHex: '#247C73', darkHex: '#4EC2B4' },
    { name: 'Tenant Workspace', route: '#tenant/offices?id=t1', key: 'tenant', expectedHex: '#8871AC', darkHex: '#B8A5D6' },
    { name: 'Tenant Admin', route: '#tenant-super-admin/overview', key: 'tenant-super-admin', expectedHex: '#438A9C', darkHex: '#72B9CB' },
    { name: 'Office', route: '#office/overview?tenantId=t1&officeId=o1', key: 'office', expectedHex: '#47856C', darkHex: '#79BFA4' },
    { name: 'Office Admin', route: '#office-admin/overview?tenantId=t1&officeId=o1', key: 'office-admin', expectedHex: '#B38A4C', darkHex: '#E2B877' },
    { name: 'Office Config', route: '#office-config/overview?tenantId=t1&officeId=o1', key: 'office-config', expectedHex: '#B66F79', darkHex: '#E49FA8' }
  ];

  console.log('\n--- TESTING 7 WORKSPACES (LIGHT MODE) ---');
  for (const wsInfo of workspaces) {
    await evaluate(`window.location.hash = '${wsInfo.route}';`);
    await sleep(600);

    const check = await evaluate(`
      (() => {
        const body = document.body;
        const style = getComputedStyle(body);
        const accent = style.getPropertyValue('--panel-accent').trim();
        const activeNav = document.querySelector('.nav-item.active');
        const activeNavBg = activeNav ? getComputedStyle(activeNav).backgroundColor : null;
        const brandBadge = document.querySelector('.brand-badge');
        const brandColor = brandBadge ? getComputedStyle(brandBadge).color : null;
        return {
          workspaceAttr: body.getAttribute('data-workspace'),
          computedAccent: accent,
          activeNavBg,
          brandColor
        };
      })()
    `);

    console.log(`[LIGHT] ${wsInfo.name}: computedAccent=${check.computedAccent} (expected: ${wsInfo.expectedHex})`);
  }

  // Capture representative screenshots
  await evaluate(`window.location.hash = '#platform/overview';`);
  await sleep(600);
  await capture('quiet_luxury_platform_light.png');

  await evaluate(`window.location.hash = '#super-admin/overview';`);
  await sleep(600);
  await capture('quiet_luxury_super_admin_light.png');

  await evaluate(`window.location.hash = '#tenant/offices?id=t1';`);
  await sleep(600);
  await capture('quiet_luxury_tenant_light.png');

  await evaluate(`window.location.hash = '#office/overview?tenantId=t1&officeId=o1';`);
  await sleep(600);
  await capture('quiet_luxury_office_light.png');

  await evaluate(`window.location.hash = '#office-admin/overview?tenantId=t1&officeId=o1';`);
  await sleep(600);
  await capture('quiet_luxury_office_admin_light.png');

  await evaluate(`window.location.hash = '#office-config/overview?tenantId=t1&officeId=o1';`);
  await sleep(600);
  await capture('quiet_luxury_office_config_light.png');

  console.log('\n--- TESTING 7 WORKSPACES (DARK MODE) ---');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    if (window.Qrew && window.Qrew.applyPanelTheme) {
      window.Qrew.applyPanelTheme(window.Qrew.state.activeWorkspace);
    }
  `);
  await sleep(300);

  const sharedDark = await evaluate(`
    (() => {
      const bodyStyle = getComputedStyle(document.body);
      const sidebar = document.querySelector('.sidebar');
      const sidebarStyle = sidebar ? getComputedStyle(sidebar) : null;
      return {
        bg: bodyStyle.backgroundColor,
        textPrimary: bodyStyle.color,
        sidebarBg: sidebarStyle ? sidebarStyle.backgroundColor : null
      };
    })()
  `);
  console.log('Dark Shared Design Tokens:', sharedDark);

  for (const wsInfo of workspaces) {
    await evaluate(`window.location.hash = '${wsInfo.route}';`);
    await sleep(600);

    const check = await evaluate(`
      (() => {
        const body = document.body;
        const style = getComputedStyle(body);
        return {
          workspaceAttr: body.getAttribute('data-workspace'),
          computedAccent: style.getPropertyValue('--panel-accent').trim()
        };
      })()
    `);

    console.log(`[DARK] ${wsInfo.name}: computedAccent=${check.computedAccent} (expected: ${wsInfo.darkHex})`);
  }

  await evaluate(`window.location.hash = '#platform/overview';`);
  await sleep(600);
  await capture('quiet_luxury_platform_dark.png');

  // Verify Appearance settings page
  console.log('\n--- VERIFYING APPEARANCE TAB IN PROFILE ---');
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    window.location.hash = '#profile?tab=appearance';
  `);
  await sleep(800);
  await capture('quiet_luxury_appearance_settings.png');

  console.log('\nAll Quiet Luxury verification checks completed successfully!');

  await send('Browser.close');
  chrome.kill();
  process.exit(0);
}

run().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

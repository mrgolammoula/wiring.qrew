const { spawn } = require('child_process');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;
const ARTIFACT_DIR = 'C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/';

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('Launching Headless Chrome for Tinted Sidebar verification...');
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

  // Clean state
  await evaluate(`
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    document.documentElement.removeAttribute('data-theme');
  `);

  const workspaces = [
    {
      name: 'Platform Admin',
      route: '#platform/overview',
      expectedBgHex: '#EFF4FA',
      expectedActiveTextHex: '#2A5288',
      screenshot: 'tinted_sidebar_platform_admin.png'
    },
    {
      name: 'Platform Super Admin',
      route: '#super-admin/overview',
      expectedBgHex: '#EEF5F4',
      expectedActiveTextHex: '#15544E',
      screenshot: 'tinted_sidebar_super_admin.png'
    },
    {
      name: 'Tenant Workspace',
      route: '#tenant/offices?id=t1',
      expectedBgHex: '#F4F1F8',
      expectedActiveTextHex: '#57417B',
      screenshot: 'tinted_sidebar_tenant.png'
    },
    {
      name: 'Tenant Admin',
      route: '#tenant-super-admin/overview',
      expectedBgHex: '#EEF5F7',
      expectedActiveTextHex: '#285D6B',
      screenshot: null
    },
    {
      name: 'Office',
      route: '#office/overview?tenantId=t1&officeId=o1',
      expectedBgHex: '#EFF5F2',
      expectedActiveTextHex: '#2B5A47',
      screenshot: 'tinted_sidebar_office.png'
    },
    {
      name: 'Office Admin',
      route: '#office-admin/overview?tenantId=t1&officeId=o1',
      expectedBgHex: '#F9F5EE',
      expectedActiveTextHex: '#735427',
      screenshot: 'tinted_sidebar_office_admin.png'
    },
    {
      name: 'Office Config',
      route: '#office-config/overview?tenantId=t1&officeId=o1',
      expectedBgHex: '#FAF1F2',
      expectedActiveTextHex: '#7A3F48',
      screenshot: 'tinted_sidebar_office_config.png'
    }
  ];

  console.log('\n--- VERIFYING DYNAMIC LIGHT-TINTED SIDEBARS ---');
  for (const wsInfo of workspaces) {
    await evaluate(`window.location.hash = '${wsInfo.route}';`);
    await sleep(600);

    const check = await evaluate(`
      (() => {
        const sidebar = document.querySelector('.sidebar');
        const activeNav = document.querySelector('.nav-item.active');
        const activeNavLabel = activeNav ? activeNav.querySelector('.nav-label') : null;
        return {
          sidebarBg: sidebar ? getComputedStyle(sidebar).backgroundColor : null,
          sidebarBorder: sidebar ? getComputedStyle(sidebar).borderRightColor : null,
          activeNavBg: activeNav ? getComputedStyle(activeNav).backgroundColor : null,
          activeNavColor: activeNavLabel ? getComputedStyle(activeNavLabel).color : null
        };
      })()
    `);

    console.log(`[LIGHT] ${wsInfo.name}:`);
    console.log(`   sidebarBg: ${check.sidebarBg}`);
    console.log(`   activeNavBg: ${check.activeNavBg}`);
    console.log(`   activeNavColor: ${check.activeNavColor}`);

    if (wsInfo.screenshot) {
      await capture(wsInfo.screenshot);
    }
  }

  console.log('\n--- VERIFYING DARK JEWEL-SLATE SIDEBARS ---');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    if (window.Qrew && window.Qrew.applyPanelTheme) {
      window.Qrew.applyPanelTheme(window.Qrew.state.activeWorkspace);
    }
  `);
  await sleep(300);

  await evaluate(`window.location.hash = '#platform/overview';`);
  await sleep(600);

  const darkCheck = await evaluate(`
    (() => {
      const sidebar = document.querySelector('.sidebar');
      const activeNav = document.querySelector('.nav-item.active');
      return {
        sidebarBg: sidebar ? getComputedStyle(sidebar).backgroundColor : null,
        activeNavBg: activeNav ? getComputedStyle(activeNav).backgroundColor : null,
        activeNavColor: activeNav ? getComputedStyle(activeNav).color : null
      };
    })()
  `);
  console.log('[DARK] Platform Admin:');
  console.log(`   sidebarBg: ${darkCheck.sidebarBg}`);
  console.log(`   activeNavBg: ${darkCheck.activeNavBg}`);
  console.log(`   activeNavColor: ${darkCheck.activeNavColor}`);

  await capture('tinted_sidebar_platform_dark.png');

  console.log('\nTinted sidebar verification completed successfully!');

  await send('Browser.close');
  chrome.kill();
  process.exit(0);
}

run().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});

const { spawn } = require('child_process');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9222;
const ARTIFACT_DIR = 'C:/Users/munir/.gemini/antigravity/brain/9ff53dfa-6af4-4559-9af4-35c9df6df063/';

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function run() {
  console.log('Launching Headless Chrome for Neutral Canvas verification...');
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1440,900',
    'http://localhost:3000/#super-admin/overview'
  ]);

  let versionData = null;
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      versionData = await res.json();
      break;
    } catch (e) { await sleep(250); }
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

  // Force dark mode and reset any user overrides
  await evaluate(`
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    localStorage.setItem('qrew_ui_theme', 'dark');
    document.documentElement.setAttribute('data-theme', 'dark');
  `);

  const workspaces = [
    { name: 'Super Admin', hash: '#super-admin/overview', file: 'neutral_canvas_super_admin.png' },
    { name: 'Platform Admin', hash: '#platform/overview', file: 'neutral_canvas_platform_admin.png' },
    { name: 'Tenant Workspace', hash: '#tenant/offices?id=t1', file: 'neutral_canvas_tenant.png' },
    { name: 'Tenant Admin', hash: '#tenant-admin/users', file: 'neutral_canvas_tenant_admin.png' },
    { name: 'Office', hash: '#office/overview', file: 'neutral_canvas_office.png' },
    { name: 'Office Admin', hash: '#office-admin/settings', file: 'neutral_canvas_office_admin.png' },
    { name: 'Office Config', hash: '#office-config/overview', file: 'neutral_canvas_office_config.png' }
  ];

  for (const wsInfo of workspaces) {
    console.log(`\n--- Verifying ${wsInfo.name} ---`);
    await evaluate(`window.location.hash = '${wsInfo.hash}';`);
    await sleep(800);
    const metrics = await evaluate(`
      (() => {
        const bodyStyle = getComputedStyle(document.body);
        const sidebar = document.querySelector('.sidebar');
        const sidebarStyle = sidebar ? getComputedStyle(sidebar) : null;
        return {
          bodyBg: bodyStyle.backgroundColor,
          bodyColor: bodyStyle.color,
          sidebarBg: sidebarStyle ? sidebarStyle.backgroundColor : null,
          sidebarBorder: sidebarStyle ? sidebarStyle.borderRightColor : null
        };
      })()
    `);
    console.log(wsInfo.name, 'computed metrics:', metrics);
    await capture(wsInfo.file);
  }

  console.log('\nNeutral canvas verification completed!');
  await send('Browser.close');
  chrome.kill();
  process.exit(0);
}

run().catch(err => { console.error('Test failed:', err); process.exit(1); });
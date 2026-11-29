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
    '--window-size=1440,900',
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
  const consoleErrors = [];

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map(a => a.value || a.description).join(' '));
    }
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

  await send('Page.enable');
  await send('Runtime.enable');
  await sleep(1500);

  // 1. Reset theme to light and verify platform admin
  await evaluate(`(() => {
    localStorage.setItem('qrew_ui_theme', 'light');
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    document.documentElement.setAttribute('data-theme', 'light');
    Qrew.shell.applyAppearanceSettings();
    Qrew.navigateTo('#platform/tenants');
  })()`);
  await sleep(1000);
  await capture('unslop_platform_tenants_light.png');

  // 2. Platform Super Admin
  await evaluate(`Qrew.navigateTo('#super-admin/overview');`);
  await sleep(800);
  await capture('unslop_super_admin_light.png');

  // 3. Office Config Overview
  await evaluate(`Qrew.navigateTo('#office-config/overview?tenantId=t1&officeId=o1');`);
  await sleep(800);
  await capture('unslop_office_config_overview_light.png');

  // 4. Tenant Workspace Offices
  await evaluate(`Qrew.navigateTo('#tenant/offices?id=t1');`);
  await sleep(800);
  await capture('unslop_tenant_offices_light.png');

  // 5. Tenant Super Admin
  await evaluate(`Qrew.navigateTo('#tenant-super-admin/overview?id=t1');`);
  await sleep(800);
  await capture('unslop_tenant_super_admin_light.png');

  // 6. Test Dark Mode on Platform Admin
  await evaluate(`(() => {
    document.querySelector('.topbar-theme-toggle').click();
  })()`);
  await sleep(800);
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(600);
  await capture('unslop_platform_tenants_dark.png');

  console.log('Console errors encountered:', consoleErrors.length);
  if (consoleErrors.length > 0) {
    console.log(consoleErrors);
  }

  ws.close();
  chrome.kill();
  console.log('All unslop verification screenshots captured successfully!');
}

run().catch(console.error);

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
    'http://localhost:3000/#profile?tab=appearance'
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

  await sleep(1500);

  // Set to Light Mode and Default
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('qrew_ui_theme', 'light');
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    if (Qrew.shell.applyAppearanceSettings) Qrew.shell.applyAppearanceSettings();
  `);
  await sleep(500);

  console.log('Testing Default Panel Colors in Light Mode:');
  
  // Platform
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(1000);
  const platformColor = await evaluate(`window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor`);

  // Office Config
  await evaluate(`Qrew.navigateTo('#office-config/overview');`);
  await sleep(1000);
  const officeConfigColor = await evaluate(`window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor`);

  // Tenant
  await evaluate(`Qrew.navigateTo('#tenant/settings');`);
  await sleep(1000);
  const tenantColor = await evaluate(`window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor`);

  console.log('Platform (Expected rgb(15, 118, 110)):', platformColor);
  console.log('Office Config (Expected rgb(77, 124, 58)):', officeConfigColor);
  console.log('Tenant (Expected rgb(181, 71, 112)):', tenantColor);

  chrome.kill();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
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
    'http://localhost:3000/#office-config/overview'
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

  async function takeScreenshot(filename) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    if (res && res.data) {
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
    }
  }

  // Baseline Light Overview
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_ui_theme', 'light');
    window.location.hash = '#office-config/overview';
    if (window.Qrew && window.Qrew.applyPanelTheme) window.Qrew.applyPanelTheme('office-config');
  `);
  await sleep(700);
  await takeScreenshot('office_config_overview_baseline_light.png');

  // Baseline Dark Overview
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_ui_theme', 'dark');
    if (window.Qrew && window.Qrew.applyPanelTheme) window.Qrew.applyPanelTheme('office-config');
  `);
  await sleep(700);
  await takeScreenshot('office_config_overview_baseline_dark.png');

  // Baseline Light Invoice Templates
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_ui_theme', 'light');
    window.location.hash = '#office-config/invoice-templates';
    if (window.Qrew && window.Qrew.applyPanelTheme) window.Qrew.applyPanelTheme('office-config');
  `);
  await sleep(700);
  await takeScreenshot('office_config_templates_baseline_light.png');

  ws.close();
  chrome.kill();
  console.log('Baseline captures complete.');
}

run().catch(console.error);

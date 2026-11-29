const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9235;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1280,850',
    'http://localhost:3000/#profile'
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

  await sleep(1000);

  // Set Light Mode and open modal
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_theme', 'light');
    const wrapper = document.getElementById('avatar-hover-wrapper');
    if (wrapper) wrapper.classList.add('is-open');
    const viewBtn = document.getElementById('btn-avatar-hover-view');
    if (viewBtn) viewBtn.click();
  `);
  await sleep(600);

  const modalMetrics = await evaluate(`
    (() => {
      const modal = document.querySelector('.modal-container');
      if (!modal) return null;
      const rect = modal.getBoundingClientRect();
      return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
    })()
  `);

  if (modalMetrics) {
    const res = await send('Page.captureScreenshot', {
      format: 'png',
      clip: {
        x: Math.max(0, Math.floor(modalMetrics.x - 20)),
        y: Math.max(0, Math.floor(modalMetrics.y - 20)),
        width: Math.floor(modalMetrics.width + 40),
        height: Math.floor(modalMetrics.height + 40),
        scale: 1
      }
    });
    fs.writeFileSync(path.join(ARTIFACT_DIR, 'avatar_modal_centered_light.png'), Buffer.from(res.data, 'base64'));
    console.log('Saved avatar_modal_centered_light.png');
  }

  ws.close();
  chrome.kill();
}

run().catch(console.error);

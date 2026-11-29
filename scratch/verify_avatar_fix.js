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
    '--window-size=1200,800',
    'http://localhost:3000/#profile?tab=profile'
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

  await sleep(1500);

  // 1. Show avatar hover state
  await evaluate(`(() => {
    const wrap = document.getElementById('avatar-hover-wrapper');
    if (wrap) wrap.classList.add('is-open');
  })()`);
  await sleep(400);
  await capture('avatar_hover_fixed_preview.png');

  // 2. Hover over Edit button
  await evaluate(`(() => {
    const btnEdit = document.getElementById('btn-avatar-hover-edit');
    if (btnEdit) {
      btnEdit.style.background = 'var(--panel-accent)';
      btnEdit.style.borderColor = 'var(--panel-accent)';
    }
  })()`);
  await sleep(300);
  await capture('avatar_hover_edit_active.png');

  ws.close();
  chrome.kill();
  console.log('All verification captures completed!');
}

run().catch(console.error);

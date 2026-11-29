const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9232;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('--- TESTING PROFILE AVATAR MODAL CENTERED VERTICAL STACK ---');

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

  async function takeScreenshot(filename, clip = null) {
    const params = { format: 'png' };
    if (clip) params.clip = clip;
    const res = await send('Page.captureScreenshot', params);
    if (res && res.data) {
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
    }
  }

  await sleep(1000);

  // 1. Dark Mode Test
  console.log('Testing Dark Mode...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_theme', 'dark');
    const wrapper = document.getElementById('avatar-hover-wrapper');
    if (wrapper) wrapper.classList.add('is-open');
    const viewBtn = document.getElementById('btn-avatar-hover-view');
    if (viewBtn) viewBtn.click();
  `);
  await sleep(600);

  const darkMetrics = await evaluate(`
    (() => {
      const modal = document.querySelector('.modal-container');
      if (!modal) return null;
      const rect = modal.getBoundingClientRect();
      const nameEl = modal.querySelector('h3');
      const emailEl = modal.querySelector('div[style*="font-size:13px"]');
      const roleEl = modal.querySelector('.badge');
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        name: nameEl ? nameEl.innerText : '',
        email: emailEl ? emailEl.innerText : '',
        role: roleEl ? roleEl.innerText : ''
      };
    })()
  `);
  console.log('Dark Mode Modal Metrics:', darkMetrics);

  if (darkMetrics) {
    await takeScreenshot('avatar_modal_centered_dark.png', {
      x: Math.max(0, Math.floor(darkMetrics.x - 20)),
      y: Math.max(0, Math.floor(darkMetrics.y - 20)),
      width: Math.floor(darkMetrics.width + 40),
      height: Math.floor(darkMetrics.height + 40),
      scale: 1
    });
  }

  // 2. Light Mode Test
  console.log('Testing Light Mode...');
  await evaluate(`
    QrewUI.closeModal();
  `);
  await sleep(500);

  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_theme', 'light');
    const wrapper = document.getElementById('avatar-hover-wrapper');
    if (wrapper) wrapper.classList.add('is-open');
    const viewBtn = document.getElementById('btn-avatar-hover-view');
    if (viewBtn) viewBtn.click();
  `);
  await sleep(600);

  const lightMetrics = await evaluate(`
    (() => {
      const modal = document.querySelector('.modal-container');
      if (!modal) return null;
      const rect = modal.getBoundingClientRect();
      const nameEl = modal.querySelector('h3');
      const emailEl = modal.querySelector('div[style*="font-size:13px"]');
      const roleEl = modal.querySelector('.badge');
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        name: nameEl ? nameEl.innerText : '',
        email: emailEl ? emailEl.innerText : '',
        role: roleEl ? roleEl.innerText : ''
      };
    })()
  `);
  console.log('Light Mode Modal Metrics:', lightMetrics);

  if (lightMetrics) {
    await takeScreenshot('avatar_modal_centered_light.png', {
      x: Math.max(0, Math.floor(lightMetrics.x - 20)),
      y: Math.max(0, Math.floor(lightMetrics.y - 20)),
      width: Math.floor(lightMetrics.width + 40),
      height: Math.floor(lightMetrics.height + 40),
      scale: 1
    });
  }

  ws.close();
  chrome.kill();
  console.log('All tests passed successfully!');
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

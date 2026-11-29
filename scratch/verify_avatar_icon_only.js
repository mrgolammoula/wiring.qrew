const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9228;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('--- TESTING AVATAR HOVER ICON-ONLY BUTTONS ---');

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
  console.log('Testing Dark Mode Avatar Hover (Icon-Only)...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_theme', 'dark');
    const wrapper = document.getElementById('avatar-hover-wrapper');
    if (wrapper) wrapper.classList.add('is-open');
  `);
  await sleep(400);

  const darkMetrics = await evaluate(`
    (() => {
      const avatar = document.getElementById('profile-avatar-preview');
      const viewBtn = document.getElementById('btn-avatar-hover-view');
      const editBtn = document.getElementById('btn-avatar-hover-edit');
      const actions = document.querySelector('.avatar-hover-actions');
      if (!avatar) return null;
      const rect = avatar.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        actionsText: actions ? actions.innerText.trim() : 'NONE',
        hasViewBtn: !!viewBtn,
        hasEditBtn: !!editBtn,
        viewBtnText: viewBtn ? viewBtn.innerText.trim() : '',
        editBtnText: editBtn ? editBtn.innerText.trim() : '',
        viewBtnTag: viewBtn ? viewBtn.tagName : '',
        editBtnTag: editBtn ? editBtn.tagName : ''
      };
    })()
  `);
  console.log('Dark Mode Metrics:', darkMetrics);

  // Crop around avatar in dark mode
  if (darkMetrics) {
    await takeScreenshot('avatar_hover_icon_only_dark.png', {
      x: Math.max(0, Math.floor(darkMetrics.x - 10)),
      y: Math.max(0, Math.floor(darkMetrics.y - 10)),
      width: Math.floor(darkMetrics.width + 20),
      height: Math.floor(darkMetrics.height + 20),
      scale: 1
    });
  }

  // 2. Light Mode Test
  console.log('Testing Light Mode Avatar Hover (Icon-Only)...');
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_theme', 'light');
  `);
  await sleep(400);

  const lightMetrics = await evaluate(`
    (() => {
      const avatar = document.getElementById('profile-avatar-preview');
      const actions = document.querySelector('.avatar-hover-actions');
      if (!avatar) return null;
      const rect = avatar.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        actionsText: actions ? actions.innerText.trim() : 'NONE'
      };
    })()
  `);
  console.log('Light Mode Metrics:', lightMetrics);

  if (lightMetrics) {
    await takeScreenshot('avatar_hover_icon_only_light.png', {
      x: Math.max(0, Math.floor(lightMetrics.x - 10)),
      y: Math.max(0, Math.floor(lightMetrics.y - 10)),
      width: Math.floor(lightMetrics.width + 20),
      height: Math.floor(lightMetrics.height + 20),
      scale: 1
    });
  }

  // 3. Test View button click
  console.log('Testing View button click (should open modal)...');
  await evaluate(`
    const viewBtn = document.getElementById('btn-avatar-hover-view');
    if (viewBtn) viewBtn.click();
  `);
  await sleep(500);

  const modalOpened = await evaluate(`
    (() => {
      const modal = document.querySelector('.modal-container');
      return !!modal;
    })()
  `);
  console.log('Modal opened on View button click:', modalOpened);

  ws.close();
  chrome.kill();
  console.log('All tests finished successfully!');
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

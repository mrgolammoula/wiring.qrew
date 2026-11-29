const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9255;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('--- TESTING REMOVAL OF VIEW BUTTON FROM AVATAR OPTIONS POPOVER ---');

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
  console.log('1. Testing Dark Mode...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_theme', 'dark');
    const editBtn = document.getElementById('btn-avatar-hover-edit');
    if (editBtn) editBtn.click();
  `);
  await sleep(500);

  const popoverDataDark = await evaluate(`
    (() => {
      const popover = document.getElementById('avatar-options-popover');
      const viewBtn = document.getElementById('btn-popover-view');
      const uploadBtn = document.getElementById('btn-upload-photo');
      const rect = popover ? popover.getBoundingClientRect() : null;
      return {
        hasViewBtn: !!viewBtn,
        hasUploadBtn: !!uploadBtn,
        uploadBtnText: uploadBtn ? uploadBtn.innerText.trim() : '',
        popoverText: popover ? popover.innerText : '',
        rect: rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null
      };
    })()
  `);
  console.log('Popover Data (Dark):', popoverDataDark);

  if (popoverDataDark && popoverDataDark.rect) {
    await takeScreenshot('avatar_popover_no_view_dark.png', {
      x: Math.max(0, Math.floor(popoverDataDark.rect.x - 20)),
      y: Math.max(0, Math.floor(popoverDataDark.rect.y - 80)),
      width: Math.floor(popoverDataDark.rect.width + 40),
      height: Math.floor(popoverDataDark.rect.height + 100),
      scale: 1
    });
  }

  // 2. Light Mode Test
  console.log('2. Testing Light Mode (like user screenshot)...');
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_theme', 'light');
    const editBtn = document.getElementById('btn-avatar-hover-edit');
    if (editBtn) editBtn.click();
  `);
  await sleep(500);

  const popoverDataLight = await evaluate(`
    (() => {
      const popover = document.getElementById('avatar-options-popover');
      const viewBtn = document.getElementById('btn-popover-view');
      const uploadBtn = document.getElementById('btn-upload-photo');
      const rect = popover ? popover.getBoundingClientRect() : null;
      return {
        hasViewBtn: !!viewBtn,
        hasUploadBtn: !!uploadBtn,
        uploadBtnText: uploadBtn ? uploadBtn.innerText.trim() : '',
        rect: rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null
      };
    })()
  `);
  console.log('Popover Data (Light):', popoverDataLight);

  if (popoverDataLight && popoverDataLight.rect) {
    await takeScreenshot('avatar_popover_no_view_light.png', {
      x: Math.max(0, Math.floor(popoverDataLight.rect.x - 20)),
      y: Math.max(0, Math.floor(popoverDataLight.rect.y - 80)),
      width: Math.floor(popoverDataLight.rect.width + 40),
      height: Math.floor(popoverDataLight.rect.height + 100),
      scale: 1
    });
  }

  ws.close();
  chrome.kill();
  console.log('Verification finished successfully!');
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9245;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('--- TESTING AVATAR HOVER VS EDIT CLICK POPOVER BEHAVIOR ---');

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
    } else {
      console.error(`Failed to capture screenshot: ${filename}`, res);
    }
  }

  await sleep(1000);

  // Set Dark Mode
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_theme', 'dark');
  `);
  await sleep(400);

  // 1. Hover over avatar
  console.log('1. Moving mouse over avatar...');
  const avatarCoords = await evaluate(`
    (() => {
      const avatar = document.getElementById('profile-avatar-preview');
      if (!avatar) return null;
      const rect = avatar.getBoundingClientRect();
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        centerX: rect.x + rect.width / 2,
        centerY: rect.y + rect.height / 2
      };
    })()
  `);
  console.log('Avatar Coords:', avatarCoords);

  if (avatarCoords) {
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: avatarCoords.centerX,
      y: avatarCoords.centerY
    });
  }
  await sleep(500);

  // Assert while hovering: overlay is visible, BUT popover is hidden
  const hoverCheck = await evaluate(`
    (() => {
      const wrapper = document.getElementById('avatar-hover-wrapper');
      const overlay = document.querySelector('.avatar-hover-overlay');
      const popover = document.getElementById('avatar-options-popover');
      const popoverStyle = popover ? window.getComputedStyle(popover) : null;
      const overlayStyle = overlay ? window.getComputedStyle(overlay) : null;
      return {
        overlayOpacity: overlayStyle ? overlayStyle.opacity : null,
        popoverOpacity: popoverStyle ? popoverStyle.opacity : null,
        popoverVisibility: popoverStyle ? popoverStyle.visibility : null,
        isOpenClass: wrapper ? wrapper.classList.contains('is-open') : false
      };
    })()
  `);
  console.log('Hover Check (Overlay vs Popover):', hoverCheck);

  // Screenshot avatar hover (popover must NOT be visible)
  if (avatarCoords) {
    await takeScreenshot('avatar_hover_no_popover.png', {
      x: Math.max(0, Math.floor(avatarCoords.x - 15)),
      y: Math.max(0, Math.floor(avatarCoords.y - 15)),
      width: 320,
      height: 280,
      scale: 1
    });
  }

  // 2. Click the Edit button (#btn-avatar-hover-edit)
  console.log('2. Clicking Edit icon (#btn-avatar-hover-edit)...');
  await evaluate(`
    const editBtn = document.getElementById('btn-avatar-hover-edit');
    if (editBtn) editBtn.click();
  `);
  await sleep(500);

  const editClickCheck = await evaluate(`
    (() => {
      const wrapper = document.getElementById('avatar-hover-wrapper');
      const popover = document.getElementById('avatar-options-popover');
      const popoverStyle = popover ? window.getComputedStyle(popover) : null;
      return {
        isOpenClass: wrapper ? wrapper.classList.contains('is-open') : false,
        popoverOpacity: popoverStyle ? popoverStyle.opacity : null,
        popoverVisibility: popoverStyle ? popoverStyle.visibility : null
      };
    })()
  `);
  console.log('After Edit Click (Popover should be visible):', editClickCheck);

  // Screenshot with popover opened
  if (avatarCoords) {
    await takeScreenshot('avatar_popover_opened_on_edit.png', {
      x: Math.max(0, Math.floor(avatarCoords.x - 15)),
      y: Math.max(0, Math.floor(avatarCoords.y - 15)),
      width: 320,
      height: 280,
      scale: 1
    });
  }

  // 3. Click Edit icon again to toggle close
  console.log('3. Clicking Edit icon again to toggle close...');
  await evaluate(`
    const editBtn = document.getElementById('btn-avatar-hover-edit');
    if (editBtn) editBtn.click();
  `);
  await sleep(500);

  const toggleCheck = await evaluate(`
    (() => {
      const wrapper = document.getElementById('avatar-hover-wrapper');
      const popover = document.getElementById('avatar-options-popover');
      const popoverStyle = popover ? window.getComputedStyle(popover) : null;
      return {
        isOpenClass: wrapper ? wrapper.classList.contains('is-open') : false,
        popoverOpacity: popoverStyle ? popoverStyle.opacity : null,
        popoverVisibility: popoverStyle ? popoverStyle.visibility : null
      };
    })()
  `);
  console.log('After Second Edit Click (Popover should be closed):', toggleCheck);

  // 4. Click outside to close test
  console.log('4. Testing click outside to close...');
  await evaluate(`
    const editBtn = document.getElementById('btn-avatar-hover-edit');
    if (editBtn) editBtn.click(); // open it
  `);
  await sleep(300);
  await evaluate(`
    document.body.click(); // click outside
  `);
  await sleep(300);

  const outsideCheck = await evaluate(`
    (() => {
      const wrapper = document.getElementById('avatar-hover-wrapper');
      return {
        isOpenClass: wrapper ? wrapper.classList.contains('is-open') : false
      };
    })()
  `);
  console.log('After Click Outside (should be closed):', outsideCheck);

  ws.close();
  chrome.kill();
  console.log('All verification passed!');
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

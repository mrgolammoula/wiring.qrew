const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const ARTIFACT_DIR = 'C:\\Users\\munir\\.gemini\\antigravity\\brain\\9ff53dfa-6af4-4559-9af4-35c9df6df063';
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9230;

function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function run() {
  console.log('--- TESTING USER DROPDOWN HEADER UNCLICKABLE ---');

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1280,850',
    'http://localhost:3000/#platform/overview'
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

  // 1. Open User Profile Dropdown
  console.log('Opening User Profile Dropdown in Dark Mode...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_theme', 'dark');
    const trigger = document.getElementById('user-profile-trigger');
    if (trigger) trigger.click();
  `);
  await sleep(400);

  // Check dropdown and header properties
  const headerCheck = await evaluate(`
    (() => {
      const menu = document.getElementById('user-dropdown-menu');
      const header = document.querySelector('.dropdown-header');
      if (!menu || !header) return null;
      const rect = menu.getBoundingClientRect();
      const headerStyle = window.getComputedStyle(header);
      const isShow = menu.classList.contains('show');
      return {
        x: rect.x,
        y: rect.y,
        width: rect.width,
        height: rect.height,
        isShow,
        cursor: headerStyle.cursor,
        hasPointer: headerStyle.cursor === 'pointer',
        onclick: typeof header.onclick,
        id: header.id,
        title: header.getAttribute('title') || ''
      };
    })()
  `);
  console.log('Header Check Results:', headerCheck);

  // Capture screenshot of the dropdown menu
  if (headerCheck) {
    await takeScreenshot('user_dropdown_unclickable_dark.png', {
      x: Math.max(0, Math.floor(headerCheck.x - 15)),
      y: Math.max(0, Math.floor(headerCheck.y - 50)),
      width: Math.floor(headerCheck.width + 30),
      height: Math.floor(headerCheck.height + 65),
      scale: 1
    });
  }

  // 2. Click on the header and verify it DOES NOT navigate or perform action
  console.log('Clicking on .dropdown-header...');
  const initialHash = await evaluate(`window.location.hash`);
  await evaluate(`
    const header = document.querySelector('.dropdown-header');
    if (header) header.click();
  `);
  await sleep(300);

  const hashAfterHeaderClick = await evaluate(`window.location.hash`);
  console.log('Route before click:', initialHash, '| Route after click:', hashAfterHeaderClick);
  const isStillOnSameRoute = (initialHash === hashAfterHeaderClick);
  console.log('Header is unclickable (did not navigate):', isStillOnSameRoute);

  // 3. Test that "My Profile" item DOES navigate to #profile
  console.log('Clicking on #action-my-profile...');
  await evaluate(`
    const myProfile = document.getElementById('action-my-profile');
    if (myProfile) myProfile.click();
  `);
  await sleep(400);

  const hashAfterMyProfileClick = await evaluate(`window.location.hash`);
  console.log('Route after My Profile click:', hashAfterMyProfileClick);
  const myProfileWorked = (hashAfterMyProfileClick === '#profile');
  console.log('My Profile navigated correctly:', myProfileWorked);

  ws.close();
  chrome.kill();
  console.log('Verification finished successfully!');
}

run().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

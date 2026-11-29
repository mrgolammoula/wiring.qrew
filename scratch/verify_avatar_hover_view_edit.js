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
  console.log('--- TESTING PROFILE AVATAR HOVER, VIEW & EDIT ACTIONS ---');

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1400,900',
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

  async function takeScreenshot(filename) {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    if (res && res.data) {
      fs.writeFileSync(path.join(ARTIFACT_DIR, filename), Buffer.from(res.data, 'base64'));
      console.log(`Saved screenshot: ${filename}`);
    }
  }

  // 1. Light Mode Profile Avatar Hover
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_ui_theme', 'light');
    window.location.hash = '#profile';
  `);
  await sleep(800);

  // Trigger hover state by adding is-open or simulating mouseover
  await evaluate(`
    const wrapper = document.getElementById('avatar-hover-wrapper');
    if (wrapper) {
      wrapper.classList.add('is-open');
    }
  `);
  await sleep(400);

  const hoverElements = await evaluate(`
    (() => {
      const viewBtn = document.getElementById('btn-avatar-hover-view');
      const editBtn = document.getElementById('btn-avatar-hover-edit');
      const popoverView = document.getElementById('btn-popover-view');
      const popoverUpload = document.getElementById('btn-upload-photo');

      return {
        hasViewBtn: !!viewBtn,
        hasEditBtn: !!editBtn,
        hasPopoverView: !!popoverView,
        hasPopoverUpload: !!popoverUpload,
        viewBtnText: viewBtn ? viewBtn.innerText.trim() : '',
        editBtnText: editBtn ? editBtn.innerText.trim() : ''
      };
    })()
  `);
  console.log('Hover elements verified:', hoverElements);
  await takeScreenshot('avatar_hover_view_edit_light.png');

  // 2. Click "View" to open View Avatar Modal
  console.log('Testing View Avatar modal...');
  await evaluate(`
    const viewBtn = document.getElementById('btn-avatar-hover-view');
    if (viewBtn) viewBtn.click();
  `);
  await sleep(600);

  const modalData = await evaluate(`
    (() => {
      const modal = document.querySelector('.modal-container');
      const modalTitle = document.querySelector('.modal-header h3, .modal-header .card-title, .modal-title');
      const editBtn = document.getElementById('modal-btn-edit-avatar');
      return {
        isOpen: !!modal,
        title: modalTitle ? modalTitle.innerText.trim() : '',
        hasEditBtn: !!editBtn
      };
    })()
  `);
  console.log('View Avatar Modal verified:', modalData);
  await takeScreenshot('avatar_view_modal_light.png');

  // Close modal
  await evaluate(`if (window.QrewUI && window.QrewUI.closeModal) window.QrewUI.closeModal();`);
  await sleep(400);

  // 3. Dark Mode Profile Avatar Hover & Modal
  console.log('Testing Dark Mode Profile Avatar Hover & Modal...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_ui_theme', 'dark');
    const wrapper = document.getElementById('avatar-hover-wrapper');
    if (wrapper) wrapper.classList.add('is-open');
  `);
  await sleep(400);
  await takeScreenshot('avatar_hover_view_edit_dark.png');

  await evaluate(`
    const viewBtn = document.getElementById('btn-popover-view');
    if (viewBtn) viewBtn.click();
  `);
  await sleep(600);
  await takeScreenshot('avatar_view_modal_dark.png');

  // Close modal
  await evaluate(`if (window.QrewUI && window.QrewUI.closeModal) window.QrewUI.closeModal();`);

  ws.close();
  chrome.kill();
  console.log('--- AVATAR HOVER, VIEW & EDIT VERIFICATION COMPLETE ---');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

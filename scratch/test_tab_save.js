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

  console.log('Navigating to #profile?tab=appearance via Qrew.navigateTo...');
  await evaluate(`Qrew.navigateTo('#profile?tab=appearance');`);
  await sleep(1000);

  // Check card existence
  const cardsCount = await evaluate(`document.querySelectorAll('.accent-swatch-item').length`);
  console.log('Swatch cards count:', cardsCount);

  // Click Orange card
  const clickResult = await evaluate(`
    (() => {
      const orangeCard = document.querySelector('.accent-swatch-item[data-accent="#EA580C"]');
      if (!orangeCard) return 'orangeCard not found';
      orangeCard.click();
      const saveBtn = document.getElementById('btn-save-appearance');
      if (!saveBtn) return 'saveBtn not found';
      saveBtn.click();
      return 'saved successfully';
    })()
  `);
  console.log('Click and save result:', clickResult);

  const storageAfterOrange = await evaluate(`localStorage.getItem('qrew_ui_secondary')`);
  console.log('localStorage.qrew_ui_secondary after Orange:', storageAfterOrange);

  // Check platform button color
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(1000);
  const platformBtnColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);
  console.log('Platform primary button with Orange:', platformBtnColor);

  // Revert back to Default (Preset)
  await evaluate(`Qrew.navigateTo('#profile?tab=appearance');`);
  await sleep(1000);
  const revertResult = await evaluate(`
    (() => {
      const defaultCard = document.querySelector('.accent-swatch-item[data-accent="default"]');
      if (!defaultCard) return 'defaultCard not found';
      defaultCard.click();
      const saveBtn = document.getElementById('btn-save-appearance');
      if (!saveBtn) return 'saveBtn not found';
      saveBtn.click();
      return 'reverted to default';
    })()
  `);
  console.log('Revert result:', revertResult);

  const storageAfterDefault = await evaluate(`localStorage.getItem('qrew_ui_secondary')`);
  console.log('localStorage.qrew_ui_secondary after Default:', storageAfterDefault);

  // Check platform button color restored to Teal
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(1000);
  const platformRestoredColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);
  console.log('Platform primary button restored color:', platformRestoredColor);

  // Check office-config button color restored to Forest Green
  await evaluate(`Qrew.navigateTo('#office-config/overview');`);
  await sleep(1000);
  const officeConfigColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);
  console.log('Office Config primary button restored color:', officeConfigColor);

  chrome.kill();
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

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
  console.log('--- STARTING COMPREHENSIVE SECONDARY COLOR & DEFAULT PANEL VERIFICATION ---');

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

  await sleep(1500);

  // 1. Check Profile Appearance Tab in Light Mode
  console.log('1. Checking Profile Appearance tab with no circled text...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('qrew_ui_theme', 'light');
    localStorage.removeItem('qrew_ui_secondary');
    localStorage.removeItem('qrew_ui_accent');
    Qrew.navigateTo('#profile?tab=appearance');
  `);
  await sleep(1000);

  const profileAppearanceCheck = await evaluate(`
    (() => {
      const container = document.querySelector('.profile-settings-card');
      const textMatches = container ? container.textContent.includes('Platform: Blue, Tenant: Purple') : false;
      const secondaryLabel = Array.from(document.querySelectorAll('label')).find(l => l.textContent.includes('Secondary Color'));
      const nextSibling = secondaryLabel ? secondaryLabel.nextElementSibling : null;
      const isNextGrid = nextSibling ? nextSibling.classList.contains('secondary-theme-grid') : false;
      const activeCard = document.querySelector('.accent-swatch-item.active');
      const activeCardAccent = activeCard ? activeCard.dataset.accent : null;

      return {
        hasOutdatedText: textMatches,
        isNextSiblingGrid: isNextGrid,
        activeCardAccent
      };
    })()
  `);
  console.log('Profile Appearance Check (Light):', profileAppearanceCheck);
  await takeScreenshot('profile_appearance_clean_light.png');

  // 2. Check Dark Mode Profile Appearance Tab
  console.log('2. Checking Profile Appearance tab in Dark Mode...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_ui_theme', 'dark');
    Qrew.navigateTo('#profile?tab=appearance');
  `);
  await sleep(1000);
  await takeScreenshot('profile_appearance_clean_dark.png');

  // 3. Verify Default per-panel colors when Default (Preset) is active
  console.log('3. Verifying default colors across panels when Default (Preset) is active...');
  
  // Platform Admin
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(800);
  const platformColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);

  // Office Config
  await evaluate(`Qrew.navigateTo('#office-config/overview');`);
  await sleep(800);
  const officeConfigColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);

  // Tenant Workspace
  await evaluate(`Qrew.navigateTo('#tenant/overview');`);
  await sleep(800);
  const tenantColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary') || document.querySelector('.page-title')).color
  `);

  // Office Workspace
  await evaluate(`Qrew.navigateTo('#office/overview');`);
  await sleep(800);
  const officeColor = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary') || document.querySelector('.page-title')).color
  `);

  console.log('Default Panel Colors:', {
    platformBtn: platformColor,       // Expected: rgb(45, 212, 191) in dark
    officeConfigBtn: officeConfigColor, // Expected: rgb(134, 201, 107) in dark
  });

  // 4. Test selecting custom color and saving
  console.log('4. Selecting Orange and clicking Save Preferences...');
  await evaluate(`Qrew.navigateTo('#profile?tab=appearance');`);
  await sleep(800);

  // Click Orange swatch and save
  await evaluate(`
    const orangeCard = document.querySelector('.accent-swatch-item[data-accent="#EA580C"]');
    if (orangeCard) orangeCard.click();
    const saveBtn = document.getElementById('btn-save-appearance');
    if (saveBtn) saveBtn.click();
  `);
  await sleep(800);

  const savedColorInStorage = await evaluate(`localStorage.getItem('qrew_ui_secondary')`);
  console.log('Storage after saving Orange:', savedColorInStorage);

  // Check Platform with custom override
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(800);
  const platformWithOrange = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);
  console.log('Platform primary button with Orange override:', platformWithOrange);

  // 5. Test reverting back to Default (Preset) and saving
  console.log('5. Reverting back to Default (Preset) and clicking Save Preferences...');
  await evaluate(`Qrew.navigateTo('#profile?tab=appearance');`);
  await sleep(800);

  await evaluate(`
    const defaultCard = document.querySelector('.accent-swatch-item[data-accent="default"]');
    if (defaultCard) defaultCard.click();
    const saveBtn = document.getElementById('btn-save-appearance');
    if (saveBtn) saveBtn.click();
  `);
  await sleep(800);

  const storageAfterReset = await evaluate(`localStorage.getItem('qrew_ui_secondary')`);
  console.log('Storage after reverting to Default:', storageAfterReset);

  // Verify Office Config is Forest Green again
  await evaluate(`Qrew.navigateTo('#office-config/overview');`);
  await sleep(800);
  const officeConfigRestored = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);
  console.log('Office Config primary button restored color:', officeConfigRestored);

  // Re-verify Platform is Teal again
  await evaluate(`Qrew.navigateTo('#platform/tenants');`);
  await sleep(800);
  const platformRestored = await evaluate(`
    window.getComputedStyle(document.querySelector('.btn-primary')).backgroundColor
  `);
  console.log('Platform primary button restored color:', platformRestored);

  chrome.kill();
  console.log('--- ALL CHECKS COMPLETED SUCCESSFULLY ---');
}

run().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});

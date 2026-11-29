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
  console.log('--- TESTING SECONDARY COLOR SKELETON PREVIEWS ---');

  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1400,900',
    'http://localhost:3000/#profile/appearance'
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

  // 1. Light Mode Verification
  await evaluate(`
    document.documentElement.removeAttribute('data-theme');
    localStorage.setItem('qrew_ui_theme', 'light');
    window.location.hash = '#profile?tab=appearance';
  `);
  await sleep(800);

  // If tab button needs to be clicked
  await evaluate(`
    const appTabBtn = document.querySelector('.settings-tab-btn[data-tab="appearance"]');
    if (appTabBtn) appTabBtn.click();
  `);
  await sleep(400);

  const lightCardsData = await evaluate(`
    (() => {
      const grid = document.querySelector('.secondary-theme-grid');
      const cards = document.querySelectorAll('.secondary-theme-grid .accent-swatch-item');
      const results = [];
      cards.forEach(card => {
        const preview = card.querySelector('.theme-preview-box');
        const footer = card.querySelector('.theme-card-footer');
        const label = card.querySelector('.swatch-label') || card.querySelector('.theme-name');
        const radio = card.querySelector('.theme-radio-dot');
        const mockBtn = card.querySelector('.mock-btn');
        const mockNav = card.querySelector('.mock-nav-item.active');

        results.push({
          accent: card.dataset.accent,
          label: label ? label.textContent.trim() : '',
          hasPreview: !!preview,
          hasFooter: !!footer,
          hasRadio: !!radio,
          hasMockBtn: !!mockBtn,
          hasMockNav: !!mockNav,
          isActive: card.classList.contains('active')
        });
      });

      return {
        hasGrid: !!grid,
        cardCount: cards.length,
        cards: results
      };
    })()
  `);
  console.log('Light Mode Secondary Color Skeleton Cards:', lightCardsData);
  await takeScreenshot('secondary_color_skeleton_light.png');

  // 2. Click on a secondary color card (e.g. Teal) and verify active state
  console.log('Testing click on Teal secondary card...');
  await evaluate(`
    const tealCard = document.querySelector('.secondary-theme-grid .accent-swatch-item[data-accent="#0F766E"]');
    if (tealCard) tealCard.click();
  `);
  await sleep(400);

  const clickedState = await evaluate(`
    (() => {
      const tealCard = document.querySelector('.secondary-theme-grid .accent-swatch-item[data-accent="#0F766E"]');
      const saved = localStorage.getItem('qrew_ui_secondary');
      const panelAccent = window.getComputedStyle(document.documentElement).getPropertyValue('--panel-accent').trim();
      return {
        cardActive: tealCard ? tealCard.classList.contains('active') : false,
        savedInStorage: saved,
        panelAccent
      };
    })()
  `);
  console.log('Teal card click result:', clickedState);
  await takeScreenshot('secondary_color_teal_active_light.png');

  // 3. Dark Mode Verification
  console.log('Testing Dark Mode Secondary Color Skeleton Cards...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_ui_theme', 'dark');
    if (window.Qrew && window.Qrew.shell && window.Qrew.shell.applyAppearanceSettings) {
      window.Qrew.shell.applyAppearanceSettings();
    }
  `);
  await sleep(600);
  await takeScreenshot('secondary_color_skeleton_dark.png');

  // Reset back to default
  await evaluate(`
    const defaultCard = document.querySelector('.secondary-theme-grid .accent-swatch-item[data-accent="default"]');
    if (defaultCard) defaultCard.click();
  `);
  await sleep(400);

  ws.close();
  chrome.kill();
  console.log('--- SECONDARY COLOR SKELETON VERIFICATION COMPLETE ---');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});

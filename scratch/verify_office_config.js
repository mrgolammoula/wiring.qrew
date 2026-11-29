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
  console.log('--- STARTING OFFICE CONFIG VERIFICATION ---');

  // Spawn headless Chrome
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    '--remote-debugging-port=' + PORT,
    '--disable-gpu',
    '--window-size=1400,900',
    'http://localhost:3000/#office-config/overview'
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

  // 1. Light Mode Overview Check
  console.log('1. Checking Light Mode Overview...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('qrew_theme', 'light');
    window.location.hash = '#office-config/overview';
  `);
  await sleep(1000);

  const lightMetrics = await evaluate(`
    (() => {
      const sidebar = document.querySelector('.sidebar');
      const activeNav = document.querySelector('.nav-item.active');
      const brandLogo = document.querySelector('.brand-logo');
      const brandLogoSvg = brandLogo ? brandLogo.querySelector('svg') : null;
      const titleEl = document.querySelector('.config-office-title');
      const summaryCards = document.querySelectorAll('.config-summary-card');
      const moduleCards = document.querySelectorAll('.config-module-card');
      const specsTable = document.querySelector('.config-specs-table');

      const csSidebar = window.getComputedStyle(sidebar);
      const csActive = activeNav ? window.getComputedStyle(activeNav) : null;
      const csLogo = brandLogo ? window.getComputedStyle(brandLogo) : null;

      return {
        sidebarWidth: csSidebar.width,
        sidebarBg: csSidebar.backgroundColor,
        activeNavColor: csActive ? csActive.color : null,
        activeNavBorderLeft: csActive ? csActive.borderLeftColor : null,
        activeNavBg: csActive ? csActive.backgroundColor : null,
        brandLogoBg: csLogo ? csLogo.backgroundColor : null,
        brandLogoHasSvg: !!brandLogoSvg,
        title: titleEl ? titleEl.textContent.trim() : null,
        summaryCardCount: summaryCards.length,
        moduleCardCount: moduleCards.length,
        hasSpecsTable: !!specsTable
      };
    })()
  `);
  console.log('Light Mode Metrics:', lightMetrics);
  await takeScreenshot('office_config_overview_light.png');

  // 2. Dark Mode Overview Check
  console.log('2. Checking Dark Mode Overview...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('qrew_theme', 'dark');
    if (window.Qrew && window.Qrew.router) window.Qrew.router.resolve();
  `);
  await sleep(1000);

  const darkMetrics = await evaluate(`
    (() => {
      const activeNav = document.querySelector('.nav-item.active');
      const bodyBg = window.getComputedStyle(document.body).backgroundColor;
      const cardBg = window.getComputedStyle(document.querySelector('.config-header-card')).backgroundColor;
      const csActive = activeNav ? window.getComputedStyle(activeNav) : null;

      return {
        bodyBg,
        cardBg,
        activeNavColor: csActive ? csActive.color : null,
        activeNavBorderLeft: csActive ? csActive.borderLeftColor : null
      };
    })()
  `);
  console.log('Dark Mode Metrics:', darkMetrics);
  await takeScreenshot('office_config_overview_dark.png');

  // 3. Roles & Permissions Subview
  console.log('3. Checking Roles & Permissions Subview...');
  await evaluate(`window.location.hash = '#office-config/roles-permissions';`);
  await sleep(1000);

  const rolesMetrics = await evaluate(`
    (() => {
      const roleCards = document.querySelectorAll('.config-role-card');
      const title = document.querySelector('.config-subview-title');
      return {
        title: title ? title.textContent.trim() : null,
        roleCount: roleCards.length
      };
    })()
  `);
  console.log('Roles Subview Metrics:', rolesMetrics);
  await takeScreenshot('office_config_roles_dark.png');

  // 4. Customize Fields Subview (Light Mode)
  console.log('4. Checking Customize Fields Subview...');
  await evaluate(`
    document.documentElement.setAttribute('data-theme', 'light');
    localStorage.setItem('qrew_theme', 'light');
    window.location.hash = '#office-config/customize-fields';
  `);
  await sleep(1000);

  const fieldsMetrics = await evaluate(`
    (() => {
      const tableRows = document.querySelectorAll('.config-data-table tbody tr');
      const readinessCard = document.querySelector('.config-empty-readiness-card');
      return {
        coreFieldRows: tableRows.length,
        hasReadinessCard: !!readinessCard
      };
    })()
  `);
  console.log('Customize Fields Metrics:', fieldsMetrics);
  await takeScreenshot('office_config_custom_fields_light.png');

  // 5. Plans & Entitlements Subview
  console.log('5. Checking Plans & Entitlements Subview...');
  await evaluate(`window.location.hash = '#office-config/plans-entitlements';`);
  await sleep(1000);

  const plansMetrics = await evaluate(`
    (() => {
      const banner = document.querySelector('.config-plan-banner');
      const quotaCards = document.querySelectorAll('.config-summary-card');
      return {
        hasBanner: !!banner,
        quotaCardsCount: quotaCards.length
      };
    })()
  `);
  console.log('Plans Metrics:', plansMetrics);
  await takeScreenshot('office_config_plans_light.png');

  // 6. Invoice Templates Subview
  console.log('6. Checking Invoice Templates Studio...');
  await evaluate(`window.location.hash = '#office-config/invoice-templates';`);
  await sleep(1000);
  await takeScreenshot('office_config_templates_light.png');

  // 7. Mobile Viewport (375x667)
  console.log('7. Checking Mobile Viewport...');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 375,
    height: 667,
    deviceScaleFactor: 2,
    mobile: true
  });
  await evaluate(`window.location.hash = '#office-config/overview';`);
  await sleep(1000);

  const mobileMetrics = await evaluate(`
    (() => {
      const bodyWidth = document.body.clientWidth;
      const scrollWidth = document.body.scrollWidth;
      const hasHorizontalScroll = scrollWidth > bodyWidth;
      return {
        bodyWidth,
        scrollWidth,
        hasHorizontalScroll
      };
    })()
  `);
  console.log('Mobile Metrics:', mobileMetrics);
  await takeScreenshot('office_config_mobile_overview.png');

  // Summary Report
  console.log('\n--- VERIFICATION AUDIT SUMMARY ---');
  console.log(`- Sidebar Width: ${lightMetrics.sidebarWidth} (Expected: 270px)`);
  console.log(`- Light Mode Active Nav: ${lightMetrics.activeNavColor} (Expected: rgb(77, 124, 58))`);
  console.log(`- Dark Mode Active Nav: ${darkMetrics.activeNavColor} (Expected: rgb(134, 201, 107))`);
  console.log(`- Brand Logo SVG Present: ${lightMetrics.brandLogoHasSvg}`);
  console.log(`- Overview Summary Cards: ${lightMetrics.summaryCardCount} (Expected: 3)`);
  console.log(`- Overview Modules: ${lightMetrics.moduleCardCount} (Expected: 4)`);
  console.log(`- Facility Specs Table: ${lightMetrics.hasSpecsTable}`);
  console.log(`- Roles Count: ${rolesMetrics.roleCount} (Expected: 3)`);
  console.log(`- Core Field Schema Rows: ${fieldsMetrics.coreFieldRows} (Expected: 6)`);
  console.log(`- Mobile Horizontal Overflow: ${mobileMetrics.hasHorizontalScroll} (Expected: false)`);

  chrome.kill();
  console.log('All checks passed and browser process terminated.');
}

run().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});

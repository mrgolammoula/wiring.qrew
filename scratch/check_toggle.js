const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/#platform/tenants', { waitUntil: 'networkidle0' });

  const btn = await page.$('.topbar-theme-toggle');
  const stylesRest = await page.evaluate(el => {
    const s = getComputedStyle(el);
    return {
      border: s.border,
      borderColor: s.borderColor,
      borderStyle: s.borderStyle,
      outline: s.outline,
      outlineOffset: s.outlineOffset,
      backgroundColor: s.backgroundColor
    };
  }, btn);
  console.log('Rest styles:', stylesRest);

  const topbar = await page.$('.topbar-actions');
  await topbar.screenshot({ path: 'scratch/topbar_actions_rest.png' });

  await btn.click();
  const stylesClicked = await page.evaluate(el => {
    const s = getComputedStyle(el);
    return {
      border: s.border,
      borderColor: s.borderColor,
      borderStyle: s.borderStyle,
      outline: s.outline,
      outlineOffset: s.outlineOffset,
      backgroundColor: s.backgroundColor
    };
  }, btn);
  console.log('Clicked styles:', stylesClicked);
  await topbar.screenshot({ path: 'scratch/topbar_actions_clicked.png' });

  await browser.close();
})();

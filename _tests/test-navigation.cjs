// Exercise the public Pages build at its real subpath, without contacting a server.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
const site = 'https://portfolio.test/mechanical-systems-and-structures-design/';
const base = site + 'cssm/';

async function test(browser) {
  const context = await browser.newContext({ viewport: { width: 667, height: 320 }, serviceWorkers: 'block' });
  // Model browsers predating these APIs without changing the host environment.
  await context.addInitScript(() => {
    Object.defineProperty(URL, 'canParse', { value: undefined });
    Object.defineProperty(Object, 'hasOwn', { value: undefined });
  });
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  await context.route('**/*', route => {
    const url = route.request().url();
    if (!url.startsWith(site)) {
      errors.push('Unexpected external request');
      return route.abort();
    }
    const relative = decodeURIComponent(url.slice(site.length).split('?')[0]);
    const file = path.resolve(root, relative + (!relative || relative.endsWith('/') ? 'index.html' : ''));
    assert.ok(file.startsWith(root + path.sep));
    if (file.endsWith('index.json')) return route.fulfill({ json: [] });
    if (!fs.existsSync(file)) {
      if (relative !== 'cssm/page-absente/') errors.push('Missing file ' + relative);
      return route.fulfill({ status: 404, path: path.join(root, '404.html') });
    }
    return route.fulfill({ path: file });
  });
  await page.goto(site);
  await page.waitForURL(base);
  await page.locator('main h1').waitFor();
  const menu = page.getByRole('button', { name: 'Ouvrir le menu' });
  await menu.click();
  const dialog = page.getByRole('dialog');
  assert.ok((await dialog.boundingBox()).height <= 320);
  await dialog.getByRole('link', { name: 'Contact', exact: true }).click();
  await page.waitForURL(base + 'contact/');
  await page.locator('main h1').waitFor();
  assert.match(await page.title(), /^Contact/);

  await page.goto(base + 'projets/');
  for (const [query, slug] of [
    ['Construction mecanique', 'etau-mecanique'],
    ['Matériaux composites', 'plaque-composite-stratifiee'],
    ["Flambement d'un poteau metallique", 'flambement-structure-metallique'],
    ['Systeme bielle manivelle', 'bielle-manivelle'],
  ]) {
    await page.getByRole('searchbox').fill(query);
    await page.getByRole('button', { name: 'Rechercher' }).click();
    await page.waitForURL(url => url.searchParams.get('q') === query);
    await page.locator('article a[href$="/' + slug + '/"]').waitFor();
    assert.equal(await page.getByRole('article').count(), 1);
  }
  await page.getByRole('article').getByRole('link').click();
  await page.getByRole('link', { name: 'Consulter les pièces jointes' }).click();
  assert.ok(page.url().endsWith('/bielle-manivelle/#pieces-jointes'));
  await page.goto(base + 'parcours/#s1');
  for (const n of [1, 10, 7]) {
    await page.getByRole('link', { name: 'Semestre ' + n, exact: true }).click();
    await page.getByRole('heading', { name: 'Semestre ' + n, exact: true }).waitFor();
  }
  await page.goBack();
  await page.getByRole('heading', { name: 'Semestre 10', exact: true }).waitFor();

  const missing = await page.goto(base + 'page-absente/');
  assert.equal(missing.status(), 404);
  await page.getByRole('heading', { name: 'Page introuvable' }).waitFor();
  await page.getByRole('link', { name: 'Consulter les projets' }).click();
  await page.waitForURL(base + 'projets/');
  await page.getByRole('searchbox').waitFor();
  assert.deepEqual(errors, []);
  await context.close();
  console.log('Legacy APIs, landscape menu, search, attachments, semester history and 404 recovery passed.');
}

(async () => {
  const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || (fs.existsSync(chrome) ? chrome : undefined) });
  try { await test(browser); } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });

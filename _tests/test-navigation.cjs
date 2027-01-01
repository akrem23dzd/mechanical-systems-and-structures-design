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
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('Indisponible'); } });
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
  await page.emulateMedia({colorScheme: 'dark'});
  await page.goto(site);
  await page.waitForURL(base);
  await page.locator('main h1').waitFor();
  assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
  const menu = page.getByRole('button', { name: 'Ouvrir le menu' });
  await menu.click();
  const dialog = page.getByRole('dialog');
  assert.ok((await dialog.boundingBox()).height <= 320);
  await dialog.getByRole('link', { name: 'Contact', exact: true }).click();
  await page.waitForURL(base + 'contact/');
  await page.locator('main h1').waitFor();
  assert.match(await page.title(), /^Contact/);

  await page.getByRole('button', {name:'Préparer le brouillon'}).click();
  await page.getByLabel('Votre nom').fill('Exemple');
  assert.equal(await page.locator('[aria-invalid="true"]').count(), 3);
  for (const width of [401, 412, 430, 480, 481]) {
    await page.setViewportSize({width, height: 640});
    await page.evaluate(() => document.fonts.ready);
    const rect = await menu.boundingBox();
    assert.ok(rect && rect.x >= 0 && rect.x + rect.width <= width, 'Menu clipped at ' + width);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await menu.click();
  await dialog.waitFor();
  await page.setViewportSize({width:1280, height:800});
  await dialog.waitFor({state:'detached'});
  assert.equal(await page.evaluate(() => document.body.style.overflow), '');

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
  // Load the actual app after the browser has already looked for the fragment.
  for (const [pathName, id] of [
    ['projets/support-mecanique/', 'cao'],
    ['projets/etau-mecanique/', 'pieces-jointes'],
    ['methodologie/', 'simulation'],
  ]) {
    const target = base + pathName;
    let script;
    await page.route(target, route => {
      const html = fs.readFileSync(path.join(root, 'cssm', pathName, 'index.html'), 'utf8')
        .replace(/<script src="([^"]+\/assets\/site\.js\?v=\w+)"><\/script>/, (_, src) => {
          script = src;
          return '';
        });
      return route.fulfill({ contentType: 'text/html', body: html });
    }, { times: 1 });
    await page.goto(target + '#' + id, { waitUntil: 'load' });
    assert.ok(script);
    await page.addScriptTag({ url: script });
    await page.locator('#' + id).waitFor();
    await page.waitForFunction(name => {
      const top = document.getElementById(name).getBoundingClientRect().top;
      return top >= 0 && top < innerHeight;
    }, id);
  }
  await page.setViewportSize({width:390, height:640});
  await page.goto(base + 'parcours/#s1');
  for (const n of [1, 10, 7]) {
    await page.getByRole('link', { name: 'Semestre ' + n, exact: true }).click();
    await page.getByRole('heading', { name: 'Semestre ' + n, exact: true }).waitFor();
    await page.waitForFunction(() => {
      const rect = document.querySelector('#semester-heading')?.getBoundingClientRect();
      return rect && rect.top >= 0 && rect.bottom <= innerHeight;
    });
  }
  await page.goBack();
  await page.getByRole('heading', { name: 'Semestre 10', exact: true }).waitFor();

  // The previous page must show the query that actually produced its cards.
  const go = async route => {
    await page.goto(base + route);
    await page.locator('main h1').waitFor();
  };
  const search = page.getByRole('searchbox');
  const cards = () => page.locator('main article a').evaluateAll(as => as.map(a => a.pathname).sort());
  const hx = 'projets/echangeur-thermique/';
  await go('');
  await page.locator('.project-row a[href$="/echangeur-thermique/"]').waitFor();
  for (const [domain, route] of [['cao','conception-cao/'], ['simulation','simulation/']]) {
    await go('projets/?domaine=' + domain);
    const expected = await cards();
    assert.ok(expected.includes(new URL(hx,base).pathname));
    await go(route);
    assert.deepEqual(await cards(), expected);
  }
  await go('projets/?q=CB300');
  await search.fill('HX12');
  await page.getByLabel('Domaine scientifique').selectOption('thermique');
  await search.press('Enter');
  await page.waitForURL(url => url.searchParams.get('q') === 'HX12');
  await page.locator('article a[href$="/echangeur-thermique/"]').waitFor();
  await page.goBack();
  await page.locator('article a[href$="/soufflante-centrifuge-cb300/"]').waitFor();
  assert.equal(await search.inputValue(),'CB300');
  assert.equal(await page.getByLabel('Domaine scientifique').inputValue(),'');
  await go('projets/?q=CSSM.8.5');
  assert.deepEqual(await cards(), [new URL(hx,base).pathname]);

  await go('documents/');
  await search.fill('HX_RevB_AR.pdf');
  const type = page.getByLabel('Type de projet');
  await type.selectOption({label:'Étude en cours'});
  await page.locator('.doc-list a.resource-link').click();
  await page.locator('main h1').waitFor();
  await page.goBack();
  await page.locator('.doc-list a[href$="HX_RevB_AR.pdf"]').waitFor();
  assert.equal(await search.inputValue(),'HX_RevB_AR.pdf');
  assert.equal(await type.inputValue(),'Étude en cours');
  assert.equal(await page.locator('.doc-list li').count(),1);
  await page.getByRole('button',{name:'Effacer les filtres'}).click();
  assert.equal(new URL(page.url()).search,'');
  await page.reload();
  await page.locator('.doc-list li').first().waitFor();
  assert.equal(await search.inputValue(),'');
  assert.equal(await type.inputValue(),'');

  // Keep the simulation heading aligned after the previous stage gains a file.
  let release;
  const pending = new Promise(resolve => { release = resolve; });
  await page.route('**/pieces-projets/echangeur-thermique/index.json', async route => {
    await pending;
    return route.fulfill({json:['cao/documents/echangeur-thermique.pdf']});
  }, {times:1});
  await go(hx + '#simulation');
  const aligned = () => page.waitForFunction(() => {
    const section = document.getElementById('simulation');
    return Math.abs(section.getBoundingClientRect().top - parseFloat(getComputedStyle(section).scrollMarginTop)) < 3;
  });
  try {
    await page.evaluate(() => document.fonts.ready);
    await aligned();
    await page.locator('figure a[href$="echangeur-thermique.pdf"]').waitFor();
  } finally { release(); }
  await page.locator('#cao a[href$="echangeur-thermique.pdf"]').waitFor();
  await aligned();
  await page.getByRole('link',{name:'Explorer le modèle 3D simplifié'}).click();
  const modelName = page.locator('.model-notes h2');
  await modelName.waitFor();
  assert.equal(await modelName.innerText(),'Échangeur thermique');
  await page.getByRole('button',{name:'Support mécanique',exact:true}).click();
  await page.getByRole('link',{name:'Voir le projet'}).click();
  await page.waitForURL(base+'projets/support-mecanique/');
  await page.goBack();
  await modelName.waitFor();
  assert.equal(await modelName.innerText(),'Support mécanique');
  await go('modeles-3d/?modele=inconnu');
  assert.equal(await page.locator('.model-tabs [aria-pressed="true"]').count(),1);
  await go('dashboard/');
  await page.getByRole('button',{name:'Documents',exact:true}).click();
  await page.reload();
  await page.locator('#preview-panel a[href$="/documents/"]').waitFor();
  console.log('History, filters, catalog, late attachments, 3D selection and dashboard passed.');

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

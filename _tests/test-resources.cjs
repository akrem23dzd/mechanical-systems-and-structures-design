// Test the static GitHub Pages mirror at its deployment path with offline assets.
const {chromium} = require('playwright');
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const root = path.resolve(__dirname,'..','cssm');
const publicBase = 'https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/';
let base;
function file(url) {
  if (url.startsWith(publicBase)) url=base+url.slice(publicBase.length);
  assert.ok(url.startsWith(base),url);
  let name = decodeURIComponent(url.slice(base.length).split(/[?#]/)[0]);
  if (!name || name.endsWith('/')) name += 'index.html';
  const f = path.resolve(root,name);
  assert.ok(f.startsWith(root+path.sep) && fs.existsSync(f),f);
  return f;
}
async function test(browser) {
  const ctx = await browser.newContext({serviceWorkers:'block'});
  const errors = [];
  await ctx.route('**/*', r => {
    if (r.request().url()===base+'cv/CV-Zennoun-Akram-Mouiz.pdf') return r.continue();
    try { return r.fulfill({path:file(r.request().url())}); }
    catch (error) { errors.push(error.message);return r.abort(); }
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(8000);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', e => { if(e.type()==='error')errors.push(e.text().slice(0,180)); });
  const main = page.locator('main');
  const go = async route => { await page.goto(base+route);await main.locator('h1').waitFor(); };
  await go('projets/');
  for(const [q,count] of [['Abaqus',4],['SOLIDWORKS',5],['Python',5],['MATLAB',2],['NumPy',3],['CB-300',1],['CB 300',1],['Flow Simulation',2],['HX12',1],['acetone',1]]){
    await page.getByRole('searchbox').fill(q);
    await page.getByRole('searchbox').press('Enter');
    await page.waitForURL(u=>u.searchParams.get('q')===q);
    await main.locator('h2').first().waitFor();
    assert.equal(await main.locator('article').count(),count,q);
  }
  await go('documents/');
  const links = main.locator('a[href$=".pdf"]');
  assert.equal(await links.count(),12);
  for (const href of await links.evaluateAll(as => as.map(a=>a.href))) {
    assert.equal(fs.readFileSync(file(href)).subarray(0,5).toString(),'%PDF-');
  }
  await page.getByRole('searchbox').fill('Abaqus');
  assert.equal(await links.count(),4);
  await page.getByLabel('Type de projet').selectOption({label:'Étude en cours'});
  assert.equal(await links.count(),0);
  await page.getByRole('searchbox').fill('GPS CB-300');
  assert.equal(await links.count(),1);
  await main.getByText('Effacer les filtres').click();
  assert.equal(await links.count(),12);
  await go('projets/echangeur-thermique/');
  assert.equal(await main.locator('.hx12-links a').count(),3);
  assert.match(await main.innerText(),/39,47 kW/);
  for (const href of await main.locator('.hx12-links a').evaluateAll(as => as.map(a=>a.href))) {
    const data = fs.readFileSync(file(href));
    assert.ok(data.length > 1000);
    if(href.endsWith('.zip')) assert.equal(data.subarray(0,2).toString(),'PK');
  }
  await go('modeles-3d/');
  const canvas = page.locator('canvas');
  async function pixels() {
    return canvas.evaluate(async el => {
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const data = el.getContext('2d').getImageData(0,0,el.width,el.height).data;
      let n=0, sum=0;
      for(let i=3;i<data.length;i+=40) if(data[i]) { n++; sum+=data[i-1]*(i+1); }
      if(n<100) throw Error('Empty mesh');
      return sum;
    });
  }
  for(const width of [1280,320]){
    await page.setViewportSize({width,height:860});
    for (const name of ['Réducteur à engrenages','Support mécanique','Échangeur thermique']) {
      await page.getByRole('button',{name,exact:true}).click();
      await main.getByRole('heading',{name,exact:true}).waitFor();
      const initial=await pixels();
      await canvas.press('ArrowLeft');
      assert.notEqual(await pixels(),initial);
      await main.getByRole('button',{name:/^Masquer /}).click();
      await main.getByRole('button',{name:/^Afficher /}).waitFor();
      await main.getByRole('button',{name:'Agrandir'}).click();
      assert.equal(await main.locator('output').innerText(),'120 %');
      await main.getByText('Réinitialiser').click();
      assert.equal(await pixels(),initial);
      await canvas.scrollIntoViewIfNeeded();
      const b=await canvas.boundingBox();
      await page.mouse.move(b.x+90,b.y+70);await page.mouse.down();
      await page.mouse.move(b.x+140,b.y+130,{steps:4});await page.mouse.up();
      assert.notEqual(await pixels(),initial);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0);
      for(const href of await main.locator('.model-notes a').evaluateAll(as=>as.map(a=>a.href)))file(href);
    }
  }
  await go('cv/');
  const link = main.locator('a[download]');
  const href = await link.evaluate(a=>a.href);
  assert.equal(href,await main.locator('a[target="_blank"]').evaluate(a=>a.href));
  const pending = page.waitForEvent('download');
  await link.click();
  const download = await pending;
  assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync(file(href)));
  assert.deepEqual(errors,[]);
  console.log('Search, project PDFs, 3D controls, layouts and CV download passed.');
  await ctx.close();
}
(async () => {
  // Chrome downloads bypass request interception. Serve just the CV on loopback.
  const server=require('node:http').createServer((req,res)=>{
    const url = new URL(req.url,base).href;
    if (url!==base+'cv/CV-Zennoun-Akram-Mouiz.pdf') { res.writeHead(404);res.end();return; }
    res.writeHead(200,{'Content-Type':'application/pdf'});
    res.end(fs.readFileSync(file(url)));
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base='http://127.0.0.1:'+server.address().port+new URL(publicBase).pathname;
  try {
    const browser = await chromium.launch({executablePath:process.env.CHROME_PATH});
    try { await test(browser); } finally { await browser.close(); }
  } finally { server.close(); }
})().catch(error=>{ console.error(error); process.exitCode=1; });

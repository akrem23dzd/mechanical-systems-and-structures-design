// Offline regression check of the actual Pages release. No writes to GitHub.
// Run with Node, Playwright and Chrome: node _tests/test-upload-visibility.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../cssm');
const base = 'https://portfolio.test/mechanical-systems-and-structures-design/cssm/';
const projects = fs.readdirSync(path.join(root,'projets'),{withFileTypes:true})
  .filter(entry=>entry.isDirectory()).map(entry=>'projets/'+entry.name+'/');
assert(projects.length > 0);

async function test(browser,width) {
  const context = await browser.newContext({viewport:{width,height:875},serviceWorkers:'block'});
  const page = await context.newPage();
  page.setDefaultTimeout(9000);
  const problems = [];
  page.on('pageerror',e=>problems.push(e.message));
  let approval = null;
  let calls = 0;
  await context.route('**/*', async route=>{
    const url = route.request().url();
    if (url.startsWith('https://api.github.com/repos/akrem23dzd/mechanical-systems-and-structures-design/actions/workflows/443219847/runs?')) {
      calls++;
      return approval ? route.fulfill({json:{workflow_runs:[approval]}}) : route.fulfill({status:503,body:''});
    }
    if (!url.startsWith(base)) {problems.push('Unexpected external request');return route.abort();}
    const rel = decodeURIComponent(url.slice(base.length).split('?')[0]);
    const file = path.resolve(root,rel+(rel.endsWith('/')?'index.html':''));
    if (!file.startsWith(root + path.sep)) return route.abort();
    if (file.endsWith('index.json')) return route.fulfill({json:['cao/documents/Plan.pdf']});
    return route.fulfill({path:file});
  });
  async function checkHidden() {
    assert.equal(await page.locator('a[href*="/upload/"],input[type=file],.projects_uploadActions,.projects_stageSelect,.projects_uploadNote').count(),0);
    assert.doesNotMatch(await page.locator('main').innerText(),/ajouter (des fichiers|un fichier|des images)|déposez|pour partager un modèle|commit changes/i);
  }
  for(const route of [...projects,'documents/','modeles-3d/','dashboard/']) {
    await page.goto(base+route);
    await page.locator('main h1').waitFor();
    if(route.startsWith('projets/')) {
      await page.getByRole('link',{name:'Plan.pdf',exact:true}).waitFor();
      assert.equal(await page.locator('a[href="#pieces-jointes"]').count(),1);
      assert.equal(await page.locator('main section h2').count(),8);
    }
    if(route==='dashboard/') await page.getByRole('button',{name:'Fichiers',exact:true}).click();
    assert.equal(await page.locator('.projects_ownerAccess,.projects_ownerButton').count(),0);
    await checkHidden();
  }
  assert.equal(calls,0);
  await page.goto(base+projects[0]+'?gestion=1');
  await page.getByText(/Vérification GitHub indisponible/).waitFor();
  await checkHidden();
  const code = await page.getByLabel('Code de cet onglet').inputValue();
  assert.match(code,/^[a-f0-9]{64}$/);
  approval = {actor:{id:1},repository:{id:1218389654},workflow_id:443219847,
    event:'workflow_dispatch',head_branch:'main',conclusion:'success',display_title:'CSSM device '+code,
    created_at:new Date().toISOString()};
  const verify=page.getByRole('button',{name:'Vérifier l’autorisation'});
  await verify.click();
  await page.getByText(/En attente d’une autorisation/).waitFor();
  await checkHidden();
  approval.actor.id=216971051;
  await verify.click();
  await page.getByLabel('Étape du dossier').selectOption('cao');
  assert.equal(await page.locator('a[href*="/upload/"]').count(),18);
  for (const name of ['documents','images']) {
    assert.equal(await page.locator('#pieces-jointes a[href$="/cao/'+name+'"]').count(),1);
  }
  // Browser history may restore a tab after the approved session has ended.
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', {persisted:true})));
  await page.locator('a[href*="/upload/"]').first().waitFor({state:'detached'});
  await checkHidden();
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true})));
  await page.getByLabel('Étape du dossier').waitFor();
  await page.getByRole('button',{name:'Quitter le mode propriétaire'}).click();
  await checkHidden();
  await page.reload();
  await page.getByRole('link',{name:'Plan.pdf',exact:true}).waitFor();
  await checkHidden();
  assert.deepEqual(problems,[]);
  console.log(width,projects.length,'projects and 3 related pages. Guest, unavailable, denied, approved and signed-out views passed.');
  await context.close();
}

(async()=>{
  const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || (fs.existsSync(chrome)?chrome:undefined)});
  try { await Promise.all([390,1280].map(w=>test(browser,w))); } finally { await browser.close(); }
})().catch(err=>{ console.error(err);process.exitCode=1; });

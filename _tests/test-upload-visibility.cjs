// Offline regression check of the actual Pages release. No writes to GitHub.
// Run with Node, Playwright and Chrome: node _tests/test-upload-visibility.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../cssm');
const base = 'https://portfolio.test/mechanical-systems-and-structures-design/cssm/';
const stages = ['presentation','methodologie','cahier-des-charges','etude-preliminaire',
  'calcul-analytique','cao','simulation','verification-validation','optimisation',
  'fabrication','resultats','livrables','annexes'];
const fileOnly = ['fabrication','resultats','annexes'];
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
  const plan = ['cao/documents/Plan.pdf'];
  let attachments = plan;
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
    if (file.endsWith('index.json')) return route.fulfill({json:attachments});
    return route.fulfill({path:file});
  });
  async function checkHidden() {
    assert.equal(await page.locator('a[href*="/upload/"],input[type=file],.projects_uploadActions,.projects_stageSelect,.projects_uploadNote').count(),0);
    assert.doesNotMatch(await page.locator('main').innerText(),/ajouter (des fichiers|un fichier|des images)|déposez|pour partager un modèle|commit changes/i);
  }
  const sectionIds = () => page.locator('main section[id]').evaluateAll(nodes=>nodes.map(node=>node.id));
  async function checkPublicStages() {
    const ids = await sectionIds();
    assert.ok(ids.includes('cao'),page.url());
    assert.deepEqual(ids,stages.filter(id=>ids.includes(id)),page.url());
    for (const id of fileOnly) {
      if (id === 'resultats' && page.url().includes('/soufflante-centrifuge-cb300/')) {
        assert.ok(ids.includes(id));
        assert.match(await page.locator('#resultats').innerText(), /49,80 %/);
      } else if (page.url().includes('/echangeur-thermique/') && ['resultats','annexes'].includes(id)) {
        assert.ok(ids.includes(id));
        assert.match(await page.locator('#'+id).innerText(), id === 'resultats' ? /35,94 °C/ : /02_Echangeur_CFD/);
      } else assert.ok(!ids.includes(id),'Empty '+id+' on '+page.url());
    }
  }
  await page.goto(base+'methodologie/');
  await page.locator('main section h2').first().waitFor();
  assert.deepEqual(await sectionIds(),stages,'Shared methodology');
  await checkHidden();
  for(const route of [...projects,'documents/','modeles-3d/','dashboard/']) {
    await page.goto(base+route);
    await page.locator('main h1').waitFor();
    if(route.startsWith('projets/')) {
      await page.locator('#cao').getByRole('link',{name:'Plan.pdf',exact:true}).waitFor();
      assert.equal(await page.locator('a[href="#pieces-jointes"]').count(),1);
      await checkPublicStages();
    }
    if(route==='dashboard/') await page.getByRole('button',{name:'Fichiers',exact:true}).click();
    assert.equal(await page.locator('.projects_ownerAccess,.projects_ownerButton').count(),0);
    await checkHidden();
  }
  // An attachment can populate a stage without any authored text.
  attachments = fileOnly.map(id=>id+'/documents/'+id+'.pdf');
  await page.goto(base+projects[0]);
  for (const id of fileOnly) {
    await page.locator('#'+id).getByRole('link',{name:id+'.pdf',exact:true}).waitFor();
  }
  await checkHidden();
  attachments = [];
  await page.getByRole('button',{name:'Actualiser',exact:true}).click();
  await page.locator('section#annexes').waitFor({state:'detached'});
  await checkPublicStages();
  await checkHidden();
  // Re-check an empty index without leaving the page, including keyboard use.
  const refresh = page.getByRole('button',{name:/^Actualiser/});
  await page.goto(base+projects[1]+'#annexes');
  await page.getByRole('button',{name:'Actualiser les pièces jointes',exact:true}).waitFor();
  await checkPublicStages();
  attachments = ['annexes/documents/Notice.pdf'];
  await refresh.press('Enter');
  await page.locator('#annexes a').waitFor();
  await page.waitForFunction(() => {
    const rect = document.querySelector('#annexes h2').getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight;
  });
  await checkHidden();
  assert.equal(calls,0);
  attachments = plan;
  await page.goto(base+projects[0]+'?gestion=1');
  await page.getByText(/Vérification GitHub indisponible/).waitFor();
  await page.getByRole('link',{name:'Plan.pdf',exact:true}).waitFor();
  await checkPublicStages();
  await checkHidden();
  const code = await page.getByLabel('Code de cet onglet').inputValue();
  assert.match(code,/^[a-f0-9]{64}$/);
  approval = {actor:{id:1},repository:{id:1218389654},workflow_id:443219847,
    event:'workflow_dispatch',head_branch:'main',conclusion:'success',display_title:'CSSM device '+code,
    created_at:new Date().toISOString()};
  const verify=page.getByRole('button',{name:'Vérifier l’autorisation'});
  await verify.click();
  await page.getByText(/En attente d’une autorisation/).waitFor();
  await checkPublicStages();
  await checkHidden();
  approval.actor.id=216971051;
  await verify.click();
  const select = page.getByLabel('Étape du dossier');
  await select.waitFor();
  assert.deepEqual(await sectionIds(),stages,'Owner dossier');
  assert.deepEqual(await select.locator('option').evaluateAll(nodes=>nodes.map(node=>node.value)),stages);
  assert.equal(await page.locator('a[href*="/upload/"]').count(),2*(stages.length+1));
  const folder = '/upload/main/cssm/pieces-projets/'+projects[0].split('/')[1]+'/';
  for (const id of stages) {
    await select.selectOption(id);
    for (const group of ['documents','images']) {
      const link = ' a[href$="'+folder+id+'/'+group+'"]';
      assert.equal(await page.locator('section#'+id+link).count(),1,id+' '+group);
      assert.equal(await page.locator('#pieces-jointes'+link).count(),1,'Top selector '+id+' '+group);
    }
  }
  // Browser history may restore a tab after the approved session has ended.
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', {persisted:true})));
  await page.locator('a[href*="/upload/"]').first().waitFor({state:'detached'});
  await checkPublicStages();
  await checkHidden();
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', {persisted:true})));
  await page.getByLabel('Étape du dossier').waitFor();
  await page.getByRole('button',{name:'Quitter le mode propriétaire'}).click();
  await select.waitFor({state:'detached'});
  await checkPublicStages();
  await checkHidden();
  await page.reload();
  await page.getByRole('link',{name:'Plan.pdf',exact:true}).waitFor();
  await checkPublicStages();
  await checkHidden();
  assert.deepEqual(problems,[]);
  console.log(width,projects.length,'projects and 4 related pages. Shared methodology, attachment refresh, guest, unavailable, denied, approved and signed-out views passed.');
  await context.close();
}

(async()=>{
  const chrome='C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || (fs.existsSync(chrome)?chrome:undefined)});
  try { await Promise.all([390,1280].map(w=>test(browser,w))); } finally { await browser.close(); }
})().catch(err=>{ console.error(err);process.exitCode=1; });

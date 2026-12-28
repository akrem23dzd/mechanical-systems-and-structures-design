// Offline checks for the GitHub project index and the structure used by Pages.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const site = 'https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const readme = read('README.md');
const landing = read('index.html');
const htmlFiles = fs.readdirSync(root, {recursive:true}).map(f => f.split(path.sep).join('/'))
  .filter(f => /^(?:index|404|cssm\/.*)\.html$/.test(f));
const approvals = 'https://api.github.com/repos/akrem23dzd/mechanical-systems-and-structures-design/actions/workflows/443219847/runs';
for (const name of htmlFiles) {
  const doc = read(name);
  const policy = doc.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/i);
  assert.ok(policy && policy.index < doc.indexOf('<link'), 'Missing or late CSP in ' + name);
  const rules = policy[1].split(';').map(item => item.trim());
  for (const rule of ["default-src 'none'", "script-src 'self'", "script-src-attr 'none'",
    "object-src 'none'", "base-uri 'none'", "frame-src 'none'"]) {
    assert.ok(rules.includes(rule), name + ' missing ' + rule);
  }
  const project = /^cssm\/projets\/[^/]+\/index\.html$/.test(name);
  assert.ok(rules.includes(project ? "connect-src 'self' " + approvals : "connect-src 'none'"), name);
  assert.ok(rules.includes(name === 'cssm/projets/index.html' ? "form-action 'self'" : "form-action 'none'"), name);
  assert.ok(doc.includes('<meta name="referrer" content="no-referrer">'), name);
}
assert.match(landing, /http-equiv="refresh" content="0; url=\.\/cssm\/"/i);
assert.ok(landing.includes('href="./cssm/"') && landing.includes('href="' + site + '"'));
assert.ok(!fs.existsSync(path.join(root, '.nojekyll')), 'Pages must generate the attachment indexes');

const entries = new Set();
const documents = new Set();
for (const file of ['README.md', '.github/MAINTENANCE.md']) {
  for (const [, href] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
    if (href.startsWith(site)) {
      const target = new URL(href);
      const page = target.pathname.slice(new URL(site).pathname.length);
      if (target.hash && /^projets\/[^/]+\/$/.test(page)) {
        const stage = target.hash.slice(1);
        assert.match(stage, /^[a-z-]+$/);
        assert.ok(fs.existsSync(path.join(root, 'cssm', 'pieces-projets', page.split('/')[1], stage)), href);
      }
      assert.ok(fs.existsSync(path.join(root, 'cssm', page, 'index.html')), href);
      const project = page.match(/^projets\/([^/]+)\/$/);
      if (project && file === 'README.md') entries.add(project[1]);
    } else {
      const target = path.resolve(root, path.dirname(file), decodeURIComponent(href));
      assert.ok(target.startsWith(root + path.sep) && fs.existsSync(target), href);
      const pdf = href.match(/^cssm\/pieces-projets\/([^/]+)\/[^/]+\/documents\/.+\.pdf$/);
      if (pdf && file === 'README.md') documents.add(pdf[1]);
    }
  }
}
const folders = name => fs.readdirSync(path.join(root,'cssm',name), {withFileTypes:true})
  .filter(f=>f.isDirectory()).map(f=>f.name).sort();
const projects = folders('projets');
assert.ok(projects.length > 0);
assert.deepEqual(projects, folders('pieces-projets'));
assert.deepEqual(projects, [...entries].sort(), 'Project missing from README');
assert.deepEqual(projects, [...documents].sort(), 'Missing PDF link');
const stages = ['presentation','methodologie','cahier-des-charges','etude-preliminaire',
  'calcul-analytique','cao','simulation','verification-validation','optimisation',
  'fabrication','resultats','livrables','annexes'];
assert.ok(fs.existsSync(path.join(root,'cssm','methodologie','index.html')), 'Missing shared methodology');
for (const slug of projects) {
  const project = 'projets/' + slug + '/';
  const html = read('cssm/' + project + 'index.html');
  const title = html.match(/property="og:title" content="([^"]+)"/)?.[1];
  assert.ok(title && readme.includes('[' + title + '](' + site + project + ')'),slug);
  assert.ok(html.includes('property="og:image" content="' + site + project + 'partage.jpg"'), slug);
  assert.ok(fs.statSync(path.join(root,'cssm',project,'partage.jpg')).size > 0);
  const media = 'cssm/pieces-projets/' + slug;
  assert.ok(read(media + '/index.json').includes('site.static_files'), media);
  for (const stage of stages) {
    for (const group of ['images','documents']) {
      const folder = path.join(root, media, stage, group);
      assert.ok(fs.statSync(folder).isDirectory(), folder);
    }
  }
}
console.log(projects.length + ' project pages, PDF links, previews and ' + stages.length + ' pairs of attachment folders per project verified.');

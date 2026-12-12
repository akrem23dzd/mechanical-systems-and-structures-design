// Offline checks for the GitHub project index and the structure used by Pages.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const site = 'https://akrem23dzd.github.io/mechanical-systems-and-structures-design/cssm/';
const read = name => fs.readFileSync(path.join(root, name), 'utf8');
const readme = read('README.md');
const landing = read('index.html');
assert.match(landing, /http-equiv="refresh" content="0; url=\.\/cssm\/"/i);
assert.ok(landing.includes('href="./cssm/"') && landing.includes('href="' + site + '"'));
assert.ok(!fs.existsSync(path.join(root, '.nojekyll')), 'Pages must generate the attachment indexes');

const entries = new Set();
const documents = new Set();
for (const file of ['README.md', '.github/MAINTENANCE.md']) {
  for (const [, href] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
    if (href.startsWith(site)) {
      const page = href.slice(site.length);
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
const stages = ['cahier-des-charges','cao','calcul-analytique','simulation',
  'verification-validation','optimisation','resultats','livrables'];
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
      assert.ok(fs.statSync(path.join(root,media,stage,group)).isDirectory());
    }
  }
}
console.log(projects.length + ' project pages, PDF links, previews and attachment folders verified.');

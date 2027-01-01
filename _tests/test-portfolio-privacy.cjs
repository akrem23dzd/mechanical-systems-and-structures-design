// Offline regression checks for the CSSM GitHub Pages repository.
// Requires Node.js, Git, Playwright and Chromium. Set CHROME_PATH for system Chrome.
// Run: node test-portfolio-privacy.cjs <repository-directory>
// Exit 0: checks passed, 1: privacy findings, 2: incomplete test.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const findings = [];
const mount = '/mechanical-systems-and-structures-design/';
const origin = 'https://portfolio.test';
const drawing = 'cssm/pieces-projets/etau-mecanique/cao/';
const reviewedAssets = new Map([
  ['cssm/pieces-projets/echangeur-thermique/annexes/documents/HX12-Revision-B.zip', 'bc3e5385ca86a4c6c8acfed9d6dc2f963b6c12ad'],
  ['cssm/pieces-projets/echangeur-thermique/simulation/images/HX12_RevB_Flow.png', 'f7e8682419e524454e05936c1631d518fd756924'],
  ['cssm/pieces-projets/echangeur-thermique/livrables/documents/HX_RevB_AR.pdf', '716357d32b91c3636b06f22829255ea6c7cf7b4e'],
  ['cssm/pieces-projets/echangeur-thermique/simulation/documents/HX12-Convergence-B.csv', 'fbe6258da2cfc51f07408cd52633a0c4cac3cdff'],
  ['cssm/pieces-projets/soufflante-centrifuge-cb300/cao/documents/soufflante-centrifuge-cb300.pdf', '2b9fcef78dded85b55d841c57d49b22ca8635032'],
  ['cssm/pieces-projets/reducteur-a-engrenages/cao/documents/reducteur-a-engrenages.pdf', '034618d69cbea1c161dbbd88cbae1003bf17e13f'],
  ['cssm/pieces-projets/support-mecanique/cao/documents/support-mecanique.pdf', '94461c41214beb87d9b022df27020cc3c4c730c5'],
  ['cssm/pieces-projets/echangeur-thermique/cao/documents/echangeur-thermique.pdf', '19529bda9846a7105e464e09dbac548ea237331e'],
  ['cssm/pieces-projets/pince-robotique-parallele/cao/documents/pince-robotique-parallele.pdf', 'fab010f79bd45a4f08b125699c1fc1d772723433'],
  ['cssm/pieces-projets/flambement-structure-metallique/calcul-analytique/documents/flambement-structure-metallique.pdf', '302be62500e5f43eab8618fae993946c041900d5'],
  ['cssm/pieces-projets/plaque-composite-stratifiee/cao/documents/plaque-composite-stratifiee.pdf', 'db18e35082c941e1d9a8295bf59c225e2de834a3'],
  ['cssm/pieces-projets/bielle-manivelle/cao/documents/bielle-manivelle.pdf', 'cf2d9f271bed9c580c8c8151293e2f257f24eb58'],
  ['cssm/pieces-projets/solveur-mef-python/simulation/documents/solveur-mef-python.pdf', '37b4f1cbc2f36afa7c3fd64f31d19e680d94c3a9'],
  ['cssm/pieces-projets/analyse-vibratoire-machine-tournante/simulation/documents/analyse-vibratoire-machine-tournante.pdf', '3fda6b94696f15dfa4e6defd81ea8bbcb5770f22'],
  [drawing + 'documents/Etau - schema de principe.pdf', '23f24adb390f0e379adcbb82fa71fbc2bbf06e27'],
  [drawing + 'images/Etau - schema de principe.webp', 'f554131edff452ad504f858aa89424cc3f7d4919'],
]);

function git(repo, ...args) {
  return execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' }).trimEnd();
}

function inspectPublication(repo, files) {
  const emails = git(repo, 'log', '--format=%ae').split(/\r?\n/)
    .filter(value => value && !/@(?:users\.)?noreply\.github\.com$/i.test(value));
  if (emails.length) findings.push('Review author email visibility in ' + emails.length + ' commits (' +
    new Set(emails).size + ' distinct non-GitHub-noreply addresses).');

  const suspectPath = /(?:^|\/)(?:\.env(?:\..+)?|id_rsa|id_ed25519|[^/]+\.(?:p12|pfx|key|sqlite3?|bak))$/i;
  const credential = /-----BEGIN (?:OPENSSH |RSA |EC |ENCRYPTED )?PRIVATE KEY-----|\bgh[pousr]_[A-Za-z0-9]{30,}|\bgithub_pat_[A-Za-z0-9_]{55,}|\bAKIA[A-Z0-9]{16}\b/;
  let sensitiveFiles = 0, credentialFiles = 0, newAttachments = 0;
  for (const file of files) {
    const filename = path.join(repo, file);
    if (suspectPath.test(file) && !file.endsWith('.env.example')) sensitiveFiles++;
    if (!fs.lstatSync(filename).isFile()) throw new Error('Expected ordinary tracked files only.');
    const bytes = fs.readFileSync(filename);
    if (credential.test(bytes.toString('latin1'))) credentialFiles++;
    if (!file.startsWith('cssm/pieces-projets/')) continue;
    if (/^cssm\/pieces-projets\/[^/]+\/index\.json$/.test(file) || (file.endsWith('/.gitkeep') && !bytes.length)) continue;
    // Compare the publishable Git blob, including the checkout's line-ending filters.
    const blob = git(repo, 'hash-object', '--', file);
    if (reviewedAssets.get(file) !== blob) newAttachments++;
  }
  if (sensitiveFiles) findings.push(sensitiveFiles + ' tracked filenames suggest private data.');
  if (credentialFiles) findings.push(credentialFiles + ' tracked files matched common credential markers.');
  if (newAttachments) findings.push(newAttachments + ' new or changed attachments need privacy review.');
  console.log('Checked ' + files.size + ' tracked files; credential marker matches: ' + credentialFiles +
    '; attachments outside reviewed baseline: ' + newAttachments + '.');
}

async function inspectContact(repo, files) {
  const { chromium } = require('playwright');
  const installed = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const executablePath = process.env.CHROME_PATH || (fs.existsSync(installed) ? installed : undefined);
  const browser = await chromium.launch({ executablePath });
  try {
    const context = await browser.newContext({ serviceWorkers: 'block' });
    const marker = 'privacy-test-' + crypto.randomUUID();
    let markedRequests = 0, externalRequests = 0, nonReadRequests = 0;
    const page = await context.newPage();
    await context.route('**/*', async route => {
      const request = route.request();
      const url = new URL(request.url());
      if ([url.href, request.postData() || '', ...Object.values(await request.allHeaders())]
        .some(value => value.includes(marker))) markedRequests++;
      if (!['GET','HEAD'].includes(request.method())) nonReadRequests++;
      if (url.origin !== origin) { externalRequests++; return route.abort(); }
      if (!url.pathname.startsWith(mount)) return route.abort();
      let file = decodeURIComponent(url.pathname.slice(mount.length));
      if (file.endsWith('/')) file += 'index.html';
      if (!files.has(file)) return route.fulfill({ status: 404, body: '' });
      return route.fulfill({ path: path.join(repo, file) });
    });
    // Route WebSockets separately from HTTP(S). Never establish an external connection.
    await context.routeWebSocket('**/*', socket => { externalRequests++; socket.close(); });
    await page.goto(origin + mount + 'cssm/contact/');
    for (const [field, value] of Object.entries({
      name: marker, email: marker + '@example.invalid', subject: marker, message: marker,
    })) await page.locator('#contact-' + field).fill(value);
    await page.getByRole('button', { name: /parer le brouillon/i }).click();
    await page.locator('pre').filter({ hasText: marker }).waitFor();
    const saved = await page.evaluate(token =>
      [localStorage, sessionStorage].some(area => Object.entries(area).flat().some(v => v.includes(token))),
      marker);
    const cookies = (await context.cookies()).some(c => (c.name + c.value).includes(marker));
    await page.reload({ waitUntil: 'networkidle' });
    const restored = await page.locator('pre').filter({ hasText: marker }).count();
    if (markedRequests || saved || cookies || restored)
      findings.push('Synthetic contact data appeared in requests, web storage, cookies or a restored draft.');
    if (externalRequests || nonReadRequests)
      findings.push('Contact form attempted external or non-read requests; review before publishing.');
    console.log('Contact draft prepared and reloaded; marked requests: ' + markedRequests +
      '; external connection attempts: ' + externalRequests + '; marked storage/cookies: ' + (saved || cookies) +
      '; restored drafts: ' + restored + '.');
  } finally { await browser.close(); }
}

async function main() {
  if (!process.argv[2]) throw new Error('Pass the path of the Pages Git checkout.');
  const repo = path.resolve(process.argv[2]);
  const files = new Set(git(repo, 'ls-files', '-z').split('\0').filter(Boolean));
  if (!files.has('cssm/contact/index.html')) throw new Error('Expected the CSSM Pages Git checkout.');
  console.log('Testing checkout ' + git(repo, 'rev-parse', '--short', 'HEAD'));
  inspectPublication(repo, files);
  await inspectContact(repo, files);
  process.exitCode = findings.length ? 1 : 0;
}

main().catch(error => {
  console.error('Test incomplete: ' + error.message.split('\n')[0]);
  process.exitCode = 2;
}).finally(() => findings.forEach(finding => console.log('REVIEW: ' + finding)));

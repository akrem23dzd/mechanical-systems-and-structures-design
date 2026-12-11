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

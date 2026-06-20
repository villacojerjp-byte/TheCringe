import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'dist');
const outDir = path.join(__dirname, '..', '_ref', 'shots');
fs.mkdirSync(outDir, { recursive: true });

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 8088;

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.ttf': 'font/ttf', '.png': 'image/png',
  '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.map': 'application/json',
};

const server = http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/') url = '/index.html';
  let file = path.join(root, url);
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    file = path.join(root, 'index.html'); // SPA fallback
  }
  const ext = path.extname(file);
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[ext] || 'application/octet-stream' });
    res.end(data);
  });
});

const shots = [
  ['onboarding', 'onboarding'],
  ['home', 'home'],
  ['connect', 'connect'],
  ['exportGuide', 'export-guide'],
  ['upload', 'upload'],
  ['analyzing', 'analyzing'],
  ['results', 'results-locked'],
  ['results&unlocked=1', 'results-unlocked'],
  ['report', 'report'],
  ['timeline', 'timeline'],
  ['paywall', 'paywall'],
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await new Promise((r) => server.listen(PORT, r));
console.log('server up on', PORT);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--hide-scrollbars', '--force-color-profile=srgb'],
});

for (const [q, name] of shots) {
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 1640, deviceScaleFactor: 2 });
  await page.goto(`http://localhost:${PORT}/?screen=${q}`, { waitUntil: 'networkidle0', timeout: 30000 });
  // give fonts + animations a moment; analyzing auto-advances so shoot early
  await sleep(name === 'analyzing' ? 1100 : 1600);
  await page.screenshot({ path: path.join(outDir, `${name}.png`) });
  console.log('shot', name);
  await page.close();
}

await browser.close();
server.close();
console.log('done');
process.exit(0);

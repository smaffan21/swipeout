// Takes the product screenshots for the website (site/media/shot-*.jpg) against a locally running
// Swipeout server and a throwaway sample folder. Nothing on disk outside the temp folder is touched:
// destructive endpoints are faked and sizes are inflated in the browser only.
//
//   python server.py --no-browser      (in another terminal; SWIPEOUT_PORT to change the port)
//   node scripts/site-shots.mjs
//
// Env: SWIPEOUT_URL (default http://127.0.0.1:8765), CHROME_PATH.
import { chromium } from 'playwright-core';
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const out = path.join(root, 'site', 'media');
const base = process.env.SWIPEOUT_URL || 'http://127.0.0.1:8765';
const GIB = 1024 ** 3, MIB = 1024 ** 2;
const SHOWN = 'C:\\Users\\you\\Downloads';

// Outside AppData, so the app doesn't show its AppData caution on the cards.
const sample = path.join(os.homedir(), 'swipeout-site-sample', 'Downloads');
rmSync(path.dirname(sample), { recursive: true, force: true });
mkdirSync(path.join(sample, 'Beach trip 2024'), { recursive: true });
const photo = (f) => path.join(root, 'site', 'assets', f);
const jpg = (src, dest) => execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', photo(src), dest]);
jpg('family-beach-camping-sue-salisbury-maui-hawaii.webp', path.join(sample, 'Beach trip 2024', 'IMG_0912.jpg'));
jpg('untitled.webp', path.join(sample, 'Beach trip 2024', 'IMG_0913.jpg'));
jpg('group-people-sunset-beach.webp', path.join(sample, 'Beach trip 2024', 'IMG_0920.jpg'));
jpg('a-family-in-a-beach-chalet-10291198964.webp', path.join(sample, 'IMG_2041.jpg'));
writeFileSync(path.join(sample, 'Win11_24H2_English_x64.iso'), Buffer.alloc(4096));
writeFileSync(path.join(sample, 'notes.txt'), 'Things to sort before the trip\n- passport\n- chargers\n');
mkdirSync(path.join(sample, 'old-game-mods'), { recursive: true });
writeFileSync(path.join(sample, 'old-game-mods', 'textures_hd.pak'), Buffer.alloc(2048));

const SIZES = { 'Beach trip 2024': 6.8 * GIB, 'Win11_24H2_English_x64.iso': 6.2 * GIB, 'old-game-mods': 1.9 * GIB, 'IMG_2041.jpg': 6.4 * MIB, 'notes.txt': 2048 };

function findChrome() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const dir = path.join(os.homedir(), 'AppData', 'Local', 'ms-playwright');
  const hit = readdirSync(dir).filter((n) => /^chromium-\d+/.test(n))
    .sort((a, b) => Number(b.match(/\d+/)[0]) - Number(a.match(/\d+/)[0]))
    .map((n) => path.join(dir, n, 'chrome-win64', 'chrome.exe')).find(existsSync);
  if (!hit) throw new Error('Chromium not found under ms-playwright. Set CHROME_PATH.');
  return hit;
}

const esc = (s) => s.replace(/\\/g, '\\\\');
const HOME = os.homedir(), HOME_SHOWN = 'C:\\Users\\you';
const swap = (text, pairs) => pairs.reduce((t, [a, b]) => t.split(a).join(b), text);
const rewrite = (text) => swap(text, [[esc(sample), esc(SHOWN)], [esc(HOME), esc(HOME_SHOWN)]]);
const unrewrite = (text, raw) => swap(text, raw ? [[SHOWN, sample], [HOME_SHOWN, HOME]] : [[esc(SHOWN), esc(sample)], [esc(HOME_SHOWN), esc(HOME)]]);

const browser = await chromium.launch({ executablePath: findChrome(), headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
let fakeScan = false;
await page.route('**/api/**', async (route) => {
  const req = route.request();
  const p = new URL(req.url()).pathname;
  if (req.method() === 'POST' && ['/api/trash', '/api/empty-bin', '/api/open', '/api/reveal'].includes(p)) return route.fulfill({ json: { ok: true } });
  if (p === '/api/scan' && fakeScan) return route.fulfill({ json: { ok: true } });
  if (p === '/api/scan/status' && fakeScan) {
    return route.fulfill({ json: { bytes: 41.7 * GIB, files: 182344, elapsed: 6.4, current: 'C:\\Users\\you\\Videos\\Recordings\\2024-08-11 18-02-41.mkv', done: false } });
  }
  const u = new URL(req.url());
  for (const [k, v] of [...u.searchParams]) u.searchParams.set(k, unrewrite(v, true));
  const body = req.postData();
  const res = await route.fetch({ url: u.toString(), postData: body ? unrewrite(body, false) : undefined });
  if (!(res.headers()['content-type'] || '').includes('json')) return route.fulfill({ response: res });
  let text = await res.text();
  if (p === '/api/info') {
    const data = JSON.parse(text);
    data.bin = { size: 21.4 * GIB, items: 1284 };
    text = JSON.stringify(data);
  }
  if (p === '/api/scan/status') {
    const data = JSON.parse(text);
    const r = data.result;
    if (r?.children) {
      for (const it of r.children) if (SIZES[it.name] != null) it.size = it.logical = Math.round(SIZES[it.name]);
      r.children.sort((a, b) => b.size - a.size);
      r.total = r.children.reduce((s, c) => s + c.size, 0);
    }
    text = JSON.stringify(data);
  }
  return route.fulfill({ response: res, body: rewrite(text), headers: { ...res.headers(), 'content-length': undefined } });
});

mkdirSync(out, { recursive: true });
const shot = (name) => page.screenshot({ path: path.join(out, name), type: 'jpeg', quality: 82 });

await page.goto(base);
await page.waitForSelector('#spots .spot');
await page.waitForTimeout(800);
await shot('shot-start.jpg');

fakeScan = true;
await page.fill('#pathInput', 'C:\\Users\\you');
await page.press('#pathInput', 'Enter');
await page.waitForSelector('#scanning:not(.hidden)');
await page.waitForTimeout(900);
await shot('shot-scan.jpg');
fakeScan = false;

await page.goto(base);
await page.waitForSelector('#spots .spot');
await page.fill('#pathInput', sample);
await page.press('#pathInput', 'Enter');
await page.waitForSelector('#work:not(.hidden)', { timeout: 60000 });
await page.waitForFunction(() => [...document.querySelectorAll('#deck .card img')].some((i) => i.complete && i.naturalWidth > 0), null, { timeout: 15000 })
  .catch(async () => { console.log('no preview image; deck:', await page.locator('#deck').innerHTML().catch(() => '')); });
await page.waitForTimeout(600);
await shot('shot-work.jpg');

await browser.close();
console.log('Saved site/media/shot-start.jpg, shot-scan.jpg, shot-work.jpg');

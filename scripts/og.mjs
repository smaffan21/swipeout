// Renders scripts/og.html to site/media/social-preview-2.png (1200x630).
// Optional args: node scripts/og.mjs [in.html] [out.png]
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';

const [src = 'scripts/og.html', out = 'site/media/social-preview-2.png'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(resolve(src)).href);
await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.decode())]));
await page.screenshot({ path: out });
await browser.close();

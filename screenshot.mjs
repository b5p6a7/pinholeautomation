// Full-page screenshot: node screenshot.mjs <url> [label]
// Saves to ./temporary screenshots/screenshot-N[-label].png (never overwrites).
import puppeteer from 'puppeteer';
import { mkdir, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3];
const outDir = resolve(import.meta.dirname, 'temporary screenshots');

await mkdir(outDir, { recursive: true });
const used = (await readdir(outDir))
  .map((f) => f.match(/^screenshot-(\d+)/)?.[1])
  .filter(Boolean)
  .map(Number);
const n = used.length ? Math.max(...used) + 1 : 1;
const outFile = join(outDir, `screenshot-${n}${label ? `-${label}` : ''}.png`);

const browser = await puppeteer.launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
  // Let fonts settle and trigger scroll-based animations before capturing.
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 100));
    }
    window.scrollTo(0, 0);
  });
  await new Promise((r) => setTimeout(r, 500));
  await page.screenshot({ path: outFile, fullPage: true });
  console.log(outFile);
} finally {
  await browser.close();
}

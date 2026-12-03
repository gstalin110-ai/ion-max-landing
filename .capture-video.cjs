/* Captura MarketAnimation frame a frame → PNGs para ffmpeg */
const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUT = path.join(__dirname, 'frames');
const FPS = 24;
const DUR = 34;
const TOTAL = Math.floor(DUR * FPS); // 816

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({
    executablePath: EDGE,
    headless: 'new',
    args: ['--window-size=1700,1000', '--hide-scrollbars', '--force-device-scale-factor=1', '--autoplay-policy=no-user-gesture-required'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1 });
  await page.goto('http://localhost:3000/?maframe=1', { waitUntil: 'networkidle0', timeout: 60000 });
  await page.waitForFunction('window.__maReady === true', { timeout: 30000 });
  // espera a que fuentes/logo carguen
  await new Promise(r => setTimeout(r, 1500));

  for (let i = 0; i < TOTAL; i++) {
    const t = i / FPS;
    await page.evaluate((v) => window.__maSeek(v), t);
    // esperar un frame de React + recálculo CSS
    await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const file = path.join(OUT, `f_${String(i).padStart(4, '0')}.png`);
    await page.screenshot({ path: file });
    if (i % 60 === 0) console.log(`${i}/${TOTAL} (${(i / FPS).toFixed(1)}s)`);
  }
  await browser.close();
  console.log('DONE', TOTAL, 'frames');
})().catch(e => { console.error(e); process.exit(1); });

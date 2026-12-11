// render-icons.cjs
// Rendert die SVG-Symbole aus icons/ in die PNG-Groessen, die Homescreen,
// Browser und Manifest brauchen. Benoetigt Playwright (Chromium).
//   node tools/generate-icons.mjs && node tools/render-icons.cjs
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');

const ICONS = path.join(__dirname, '..', 'icons');
const TARGETS = [
  ['icon.svg', 'icon-192.png', 192],
  ['icon.svg', 'icon-512.png', 512],
  ['icon-maskable.svg', 'icon-maskable-512.png', 512],
  ['icon-maskable.svg', 'icon-maskable-192.png', 192],
  ['icon-full.svg', 'apple-touch-icon.png', 180],
  ['favicon.svg', 'favicon-32.png', 32],
];

(async () => {
  const browser = await chromium.launch();
  for (const [src, out, size] of TARGETS) {
    const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
    const svg = fs.readFileSync(path.join(ICONS, src), 'utf8')
      .replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
    await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
    await page.screenshot({ path: path.join(ICONS, out), omitBackground: true, clip: { x: 0, y: 0, width: size, height: size } });
    await page.close();
    console.log(`${out} (${size}px)`);
  }
  await browser.close();
})();

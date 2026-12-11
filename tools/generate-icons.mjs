// generate-icons.mjs
// Erzeugt das App-Symbol als SVG (Vektor, scharf in jeder Groesse):
// ein geloester Wuerfel, dessen obere Schicht gerade den letzten Zug (U')
// beendet - genau der Moment, mit dem auch der Ladebildschirm endet.
//
//   node tools/generate-icons.mjs        -> icons/*.svg
//   node tools/render-icons.cjs          -> icons/*.png (braucht Playwright)

import { writeFileSync, mkdirSync } from 'node:fs';
import { COLORS, BODY, VIEW, FACE_NORMALS } from './cube-geometry.mjs';

const deg = (d) => (d * Math.PI) / 180;

function rotY(p, a) {
  const [x, y, z] = p; const c = Math.cos(a), s = Math.sin(a);
  return [x * c + z * s, y, -x * s + z * c];
}
function rotX(p, a) {
  const [x, y, z] = p; const c = Math.cos(a), s = Math.sin(a);
  return [x, y * c - z * s, y * s + z * c];
}
// Kamera: erst rotateY, dann rotateX (wie CSS "rotateX() rotateY()")
const view = (p) => rotX(rotY(p, deg(VIEW.rotY)), deg(VIEW.rotX));

const FACE_AXES = {
  // Mittelpunkt-Richtung und zwei Kantenrichtungen der Flaeche
  U: { n: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
  D: { n: [0, 1, 0], u: [1, 0, 0], v: [0, 0, -1] },
  F: { n: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
  B: { n: [0, 0, -1], u: [-1, 0, 0], v: [0, 1, 0] },
  R: { n: [1, 0, 0], u: [0, 0, -1], v: [0, 1, 0] },
  L: { n: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
};

const add = (a, b) => a.map((v, i) => v + b[i]);
const mul = (a, k) => a.map((v) => v * k);

/**
 * Baut die sichtbaren Polygone (Koerper + Aufkleber) des Wuerfels.
 * @param {number} topTwist Drehung der oberen Schicht in Grad (um die y-Achse)
 */
export function cubePolygons({ topTwist = 0, gap = 0.035, sticker = 0.8 } = {}) {
  const cubies = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
    if (x === 0 && y === 0 && z === 0) continue;
    cubies.push([x, y, z]);
  }
  const half = 0.5 - gap / 2;
  const layerOf = (c) => (c[1] === -1 ? 'top' : 'rest');
  const transform = (c, p) => (layerOf(c) === 'top' ? rotY(p, deg(topTwist)) : p);

  const groups = { rest: [], top: [] };
  for (const c of cubies) {
    const center = view(transform(c, c));
    const faces = [];
    for (const [name, ax] of Object.entries(FACE_AXES)) {
      const n = view(transform(c, ax.n).map((v, i) => v - transform(c, [0, 0, 0])[i]));
      if (n[2] <= 1e-6) continue; // Rueckseite
      const fc = add(c, mul(ax.n, half));
      const corners = (scale) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) =>
        view(transform(c, add(add(fc, mul(ax.u, a * half * scale)), mul(ax.v, b * half * scale)))));
      const outer = c[FACE_NORMALS[name].findIndex((v) => v !== 0)] === FACE_NORMALS[name].find((v) => v !== 0);
      faces.push({ body: corners(1), sticker: outer ? corners(sticker) : null, color: COLORS[name] });
    }
    groups[layerOf(c)].push({ depth: center[2], faces });
  }
  // Untere Schichten zuerst, dann die (von oben gesehen) vordere obere Schicht.
  const sortGroup = (arr) => arr.sort((a, b) => a.depth - b.depth);
  return [...sortGroup(groups.rest), ...sortGroup(groups.top)];
}

const fmt = (n) => Number(n.toFixed(3));
function pathOf(points, cx, cy, s) {
  return points.map(([x, y], i) => `${i ? 'L' : 'M'}${fmt(cx + x * s)} ${fmt(cy + y * s)}`).join('') + 'Z';
}

/**
 * Komplettes SVG.
 * @param {object} o
 * @param {number} o.size      Kantenlaenge (viewBox)
 * @param {number} o.cubeScale Groesse einer Wuerfelkante relativ zur Grafik
 * @param {'rounded'|'full'|'none'} o.background
 */
export function iconSvg({ size = 512, cubeScale = 0.165, background = 'rounded', topTwist = -14 } = {}) {
  const s = size * cubeScale;
  const cx = size / 2;
  const cy = size * 0.52;
  const cubies = cubePolygons({ topTwist });
  const parts = [];
  const sw = fmt(s * 0.07); // Rundung der Aufkleber-Ecken
  for (const cubie of cubies) {
    for (const f of cubie.faces) {
      parts.push(`<path d="${pathOf(f.body, cx, cy, s)}" fill="${BODY}" stroke="${BODY}" stroke-width="${fmt(s * 0.02)}" stroke-linejoin="round"/>`);
      if (f.sticker) parts.push(`<path d="${pathOf(f.sticker, cx, cy, s)}" fill="${f.color}" stroke="${f.color}" stroke-width="${sw}" stroke-linejoin="round"/>`);
    }
  }
  const r = size * 0.22;
  const bg = background === 'none' ? '' : `
  <defs>
    <radialGradient id="bg" cx="50%" cy="38%" r="75%">
      <stop offset="0" stop-color="#2a3142"/>
      <stop offset="1" stop-color="#0d0f14"/>
    </radialGradient>
    <radialGradient id="shadow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#000" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#000" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${size}" height="${size}" ${background === 'rounded' ? `rx="${fmt(r)}"` : ''} fill="url(#bg)"/>
  <ellipse cx="${fmt(cx)}" cy="${fmt(cy + s * 1.95)}" rx="${fmt(s * 2.1)}" ry="${fmt(s * 0.42)}" fill="url(#shadow)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${bg}
  <g>${parts.join('')}</g>
</svg>
`;
}

// Nur beim direkten Aufruf Dateien schreiben
if (import.meta.url === `file://${process.argv[1]}`) {
  const out = new URL('../icons/', import.meta.url);
  mkdirSync(out, { recursive: true });
  // Standard-Symbol mit abgerundetem Hintergrund (Browser-Tab, Desktop)
  writeFileSync(new URL('icon.svg', out), iconSvg({ background: 'rounded' }));
  // Vollflaechig (iOS rundet selbst ab)
  writeFileSync(new URL('icon-full.svg', out), iconSvg({ background: 'full' }));
  // Maskable (Android): Wuerfel kleiner, damit er in der sicheren Zone liegt
  writeFileSync(new URL('icon-maskable.svg', out), iconSvg({ background: 'full', cubeScale: 0.14 }));
  // Favicon: etwas groesserer Wuerfel fuer bessere Lesbarkeit bei 16-32 px
  writeFileSync(new URL('favicon.svg', out), iconSvg({ background: 'rounded', cubeScale: 0.215 }));
  console.log('SVG icons written to icons/');
}

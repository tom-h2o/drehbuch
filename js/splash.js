// splash.js
// Ladebildschirm: Der Wuerfel (wie im App-Symbol) startet verdreht und wird
// mit den letzten vier Zuegen geloest. Bewusst ohne cubing.js gebaut, damit
// er sofort erscheint, noch bevor das 3D-Modul vom CDN geladen ist.
//
// Kleine CSS-3D-Engine: 26 Steine mit Position und Drehmatrix; ein Zug dreht
// alle Steine einer Schicht um die passende Achse.
// Koordinaten wie in CSS: x nach rechts, y nach unten, z zum Betrachter.
// Haltung wie in der App: Gelb oben, Gruen vorne, Orange rechts.

const SEEN_KEY = 'cfop-splash-seen';

// Letzte Zuege bis zum geloesten Wuerfel. Der letzte Zug (U') ist genau die
// Bewegung, die das App-Symbol zeigt.
const SOLUTION = ['R\'', 'F', 'R', 'U\''];

const MOVE_MS = 380;
const PAUSE_MS = 70;
const START_DELAY_MS = 320;
const SOLVED_HOLD_MS = 480;
const FADE_MS = 380;

const COLORS = {
  U: '#ffd500', D: '#ffffff', F: '#00a651', B: '#0057b8', R: '#ff6d00', L: '#d7263d',
};

// Zug -> Achse, Schicht und Drehrichtung (Vorzeichen des Winkels fuer 90 Grad)
const MOVES = {
  R: { axis: 0, layer: 1, sign: 1 },
  L: { axis: 0, layer: -1, sign: -1 },
  U: { axis: 1, layer: -1, sign: -1 },
  D: { axis: 1, layer: 1, sign: 1 },
  F: { axis: 2, layer: 1, sign: 1 },
  B: { axis: 2, layer: -1, sign: -1 },
};

// Flaechen eines Steins: Richtung (fuer die Farbe) und CSS-Transform
const FACES = [
  { name: 'F', dir: [0, 0, 1], css: '' },
  { name: 'B', dir: [0, 0, -1], css: 'rotateY(180deg)' },
  { name: 'R', dir: [1, 0, 0], css: 'rotateY(90deg)' },
  { name: 'L', dir: [-1, 0, 0], css: 'rotateY(-90deg)' },
  { name: 'U', dir: [0, -1, 0], css: 'rotateX(90deg)' },
  { name: 'D', dir: [0, 1, 0], css: 'rotateX(-90deg)' },
];

function rotationMatrix(axis, angleDeg) {
  const a = (angleDeg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  if (axis === 0) return [[1, 0, 0], [0, c, -s], [0, s, c]];
  if (axis === 1) return [[c, 0, s], [0, 1, 0], [-s, 0, c]];
  return [[c, -s, 0], [s, c, 0], [0, 0, 1]];
}

function mulMat(a, b) {
  return a.map((row) => [0, 1, 2].map((j) => row[0] * b[0][j] + row[1] * b[1][j] + row[2] * b[2][j]));
}

function mulVec(m, v) {
  return m.map((row) => row[0] * v[0] + row[1] * v[1] + row[2] * v[2]);
}

const round = (m) => m.map((row) => (Array.isArray(row) ? row.map(Math.round) : Math.round(row)));

function parseMove(token) {
  const base = MOVES[token[0]];
  const amount = token.endsWith('2') ? 2 : token.endsWith('\'') ? -1 : 1;
  return { ...base, angle: base.sign * 90 * amount };
}

function invertMove(token) {
  if (token.endsWith('2')) return token;
  return token.endsWith('\'') ? token[0] : `${token}'`;
}

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

class SplashCube {
  constructor(container) {
    this.container = container;
    // Kantenlaenge eines Steins = ein Drittel der Buehne (siehe --cubie in style.css)
    this.size = container.clientWidth / 3 || 48;
    this.cubies = [];
    for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) {
      if (x === 0 && y === 0 && z === 0) continue;
      this.cubies.push(this.createCubie([x, y, z]));
    }
  }

  createCubie(home) {
    const el = document.createElement('div');
    el.className = 'splash-cubie';
    FACES.forEach((face) => {
      const f = document.createElement('div');
      f.className = 'splash-face';
      f.style.transform = `${face.css} translateZ(${this.size / 2}px)`;
      const axis = face.dir.findIndex((v) => v !== 0);
      if (home[axis] === face.dir[axis]) {
        const sticker = document.createElement('div');
        sticker.className = 'splash-sticker';
        sticker.style.background = COLORS[face.name];
        f.appendChild(sticker);
      }
      el.appendChild(f);
    });
    this.container.appendChild(el);
    const cubie = { el, pos: home.slice(), rot: [[1, 0, 0], [0, 1, 0], [0, 0, 1]] };
    this.render(cubie);
    return cubie;
  }

  render(cubie, extra = null) {
    let rot = cubie.rot;
    let pos = cubie.pos;
    if (extra) {
      rot = mulMat(extra, rot);
      pos = mulVec(extra, pos);
    }
    const s = this.size;
    const t = pos.map((v) => v * s);
    // CSS matrix3d erwartet die Werte spaltenweise
    cubie.el.style.transform = `matrix3d(${rot[0][0]},${rot[1][0]},${rot[2][0]},0,${rot[0][1]},${rot[1][1]},${rot[2][1]},0,${rot[0][2]},${rot[1][2]},${rot[2][2]},0,${t[0]},${t[1]},${t[2]},1)`;
  }

  layer(move) {
    return this.cubies.filter((c) => c.pos[move.axis] === move.layer);
  }

  /** Zug sofort ausfuehren (ohne Animation). */
  apply(token) {
    const move = parseMove(token);
    const m = rotationMatrix(move.axis, move.angle);
    this.layer(move).forEach((c) => {
      c.rot = round(mulMat(m, c.rot));
      c.pos = round(mulVec(m, c.pos));
      this.render(c);
    });
  }

  /** Zug animiert ausfuehren. */
  animate(token, duration) {
    const move = parseMove(token);
    const cubies = this.layer(move);
    return new Promise((resolve) => {
      const start = performance.now();
      const frame = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const m = rotationMatrix(move.axis, move.angle * easeInOut(t));
        cubies.forEach((c) => this.render(c, m));
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          this.apply(token);
          resolve();
        }
      };
      requestAnimationFrame(frame);
    });
  }
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function finish(splash) {
  if (splash.dataset.state === 'done') return;
  splash.dataset.state = 'done';
  splash.classList.add('splash-hide');
  setTimeout(() => splash.remove(), FADE_MS + 50);
}

async function run() {
  const splash = document.getElementById('splash');
  if (!splash) return;
  if (document.documentElement.classList.contains('no-splash')) {
    splash.remove();
    return;
  }
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    /* privater Modus: Splash erscheint dann bei jedem Laden */
  }

  // Antippen/Klicken oder eine Taste ueberspringt den Ladebildschirm.
  const skip = () => finish(splash);
  splash.addEventListener('click', skip);
  window.addEventListener('keydown', skip, { once: true });

  const cube = new SplashCube(document.getElementById('splash-cube'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    await wait(700);
    finish(splash);
    return;
  }

  // Verdrehter Start: Umkehrung der Loesung, ohne Animation
  [...SOLUTION].reverse().map(invertMove).forEach((t) => cube.apply(t));

  await wait(START_DELAY_MS);
  for (const token of SOLUTION) {
    if (splash.dataset.state === 'done') return;
    await cube.animate(token, MOVE_MS);
    await wait(PAUSE_MS);
  }
  splash.classList.add('splash-solved');
  await wait(SOLVED_HOLD_MS);
  finish(splash);
}

run();

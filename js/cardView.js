// cardView.js
// Rendert Karten fuer Faelle (Anfaenger/Cross/F2L/OLL/PLL). Jede Karte zeigt
// einen 3D-<twisty-player> (bei OLL/PLL zusaetzlich die Draufsicht auf die
// letzte Schicht), Steuerung zum Abspielen und Schritt-fuer-Schritt-Gehen,
// die Loesung mit hervorgehobenem aktuellem Zug sowie Lernstand und Lernset.

import { isViewerReady, showViewerUnavailable } from './viewerStatus.js';
import { getSettings, onSettingsChange } from './settings.js';
import { maskNameFor, maskString } from './masks.js';
import { loadProgress, getCaseStatus, loadLearningSet, toggleLearningSet } from './progress.js';

// cubing.js zeigt standardmaessig Weiss oben / Gelb unten. CFOP wird mit dem
// weissen Kreuz unten und Gelb oben geloest, daher wird der Wuerfel vor dem
// Setup mit z2 gedreht (Gruen bleibt vorne). Alle Zuege sind relativ zur
// aktuellen Haltung, die angezeigte Notation bleibt dadurch unveraendert.
const HOLD_ORIENTATION = 'z2';

// Gruppen, deren Faelle ins Quiz/Lernset koennen und einen Lernstand haben.
const QUIZZABLE_GROUPS = new Set(['BEGINNER', 'F2L', 'OLL', 'PLL']);
// Bei Anfaenger-Faellen ist das Setup nur Mittel zum Zweck und verwirrt eher.
const HIDE_SETUP_GROUPS = new Set(['BEGINNER', 'NOTATION']);

const STATUS_LABELS = {
  new: '',
  learning: 'in Übung',
  mastered: '✓ gelernt',
};

function setupAlgFor(caseData) {
  return `${HOLD_ORIENTATION} ${caseData.setup || ''}`.trim();
}

/** Wendet Tempo und Fokus-Maske auf einen Player an. */
function applyDisplaySettings(player, settings = getSettings()) {
  if (player.dataset.animated === 'true') {
    player.setAttribute('tempo-scale', String(settings.tempo));
  }
  player.setAttribute('experimental-stickering-mask-orbits', maskString(player.dataset.mask, settings.focus));
}

// Einstellungen live auf alle vorhandenen Player anwenden.
onSettingsChange((settings) => {
  document.querySelectorAll('twisty-player').forEach((player) => applyDisplaySettings(player, settings));
});

/**
 * Baut ein <twisty-player>-Element fuer einen Fall.
 * experimental-setup-alg positioniert den Wuerfel im "Fall"-Zustand,
 * alg ist die Loesung, die per Play-Button abgespielt werden kann.
 */
function createTwistyPlayer(caseData, { small = false } = {}) {
  const player = document.createElement('twisty-player');
  player.setAttribute('puzzle', '3x3x3');
  player.setAttribute('visualization', '3D');
  player.setAttribute('background', 'none');
  player.setAttribute('control-panel', 'none');
  player.setAttribute('experimental-setup-alg', setupAlgFor(caseData));
  player.setAttribute('alg', caseData.alg || '');
  if (caseData.group === 'CROSS' || caseData.mask === 'cross') {
    // Das Kreuz liegt unten und ist aus der Standard-Kamera nicht sichtbar:
    // zusaetzliche Rueckansicht von unten einblenden.
    player.setAttribute('back-view', 'top-right');
  }
  player.dataset.animated = 'true';
  player.dataset.mask = maskNameFor(caseData) || '';
  player.setAttribute('aria-label', `3D-Würfel: ${caseData.name}`);
  player.classList.add('twisty-player', small ? 'twisty-small' : 'twisty-normal');
  applyDisplaySettings(player);
  return player;
}

/**
 * Draufsicht auf die letzte Schicht (wie auf Algorithmus-Listen), nur fuer
 * OLL/PLL. Zeigt immer den Ausgangszustand des Falls.
 */
function createTopView(caseData) {
  if (caseData.group !== 'OLL' && caseData.group !== 'PLL') return null;
  const view = document.createElement('twisty-player');
  view.setAttribute('puzzle', '3x3x3');
  view.setAttribute('visualization', 'experimental-2D-LL');
  view.setAttribute('background', 'none');
  view.setAttribute('control-panel', 'none');
  view.setAttribute('experimental-setup-alg', setupAlgFor(caseData));
  // Bei OLL zaehlt nur Gelb; PLL braucht die Seitenfarben in voller Farbe.
  view.dataset.mask = caseData.group === 'OLL' ? 'oll' : '';
  view.setAttribute('aria-label', `Draufsicht letzte Schicht: ${caseData.name}`);
  view.className = 'll-view';
  applyDisplaySettings(view);
  return view;
}

/**
 * Wuerfel-Ansicht eines Falls: 3D-Player plus ggf. Draufsicht.
 * @returns {{ wrap: HTMLElement, player: HTMLElement }}
 */
function createCaseViewer(caseData, options = {}) {
  const wrap = document.createElement('div');
  wrap.className = 'twisty-wrap';
  const player = createTwistyPlayer(caseData, options);
  wrap.appendChild(player);
  const top = createTopView(caseData);
  if (top) {
    wrap.classList.add('has-ll-view');
    wrap.appendChild(top);
  }
  return { wrap, player };
}

function guarded(player, action) {
  return () => {
    if (!isViewerReady(player)) {
      showViewerUnavailable();
      return;
    }
    action();
  };
}

function makeButton(className, text, ariaLabel) {
  const btn = document.createElement('button');
  btn.className = className;
  btn.type = 'button';
  btn.textContent = text;
  if (ariaLabel) btn.setAttribute('aria-label', ariaLabel);
  return btn;
}

function createPlayButton(player, label = '▶ Abspielen') {
  const btn = makeButton('play-btn', label, 'Lösung von vorne abspielen');
  btn.addEventListener('click', guarded(player, () => {
    player.jumpToStart();
    player.play();
  }));
  return btn;
}

function createResetButton(player) {
  const btn = makeButton('reset-btn icon-btn', '⟲', 'Zurücksetzen');
  btn.title = 'Zurücksetzen';
  btn.addEventListener('click', guarded(player, () => {
    player.pause();
    player.jumpToStart();
  }));
  return btn;
}

/** Einen einzelnen Zug vor (+1) oder zurueck (-1) abspielen. */
function stepMove(player, direction) {
  const animation = player.controller && player.controller.animationController;
  if (!animation) return;
  player.pause();
  animation.play({ direction, untilBoundary: 'move', autoSkipToOtherEndIfStartingAtBoundary: false });
}

function createStepButtons(player) {
  const back = makeButton('reset-btn icon-btn step-btn', '◂', 'Einen Zug zurück');
  back.title = 'Einen Zug zurück';
  back.addEventListener('click', guarded(player, () => stepMove(player, -1)));
  const forward = makeButton('reset-btn icon-btn step-btn', '▸', 'Einen Zug vor');
  forward.title = 'Einen Zug vor';
  forward.addEventListener('click', guarded(player, () => stepMove(player, 1)));
  return [back, forward];
}

/** Steuerleiste: Abspielen, Zug zurueck/vor, Zuruecksetzen. */
function createControls(player, { playLabel, steps = true } = {}) {
  const controls = document.createElement('div');
  controls.className = 'card-controls';
  controls.appendChild(createPlayButton(player, playLabel));
  if (steps) controls.append(...createStepButtons(player));
  controls.appendChild(createResetButton(player));
  return controls;
}

/**
 * Baut eine Zeile "<Label>: <code>alg</code>" ohne innerHTML, damit
 * Notations-Strings nie als HTML interpretiert werden.
 */
function createNotationLine(label, alg) {
  const line = document.createElement('p');
  const labelEl = document.createElement('span');
  labelEl.className = 'notation-label';
  labelEl.textContent = `${label}:`;
  const code = document.createElement('code');
  code.textContent = alg;
  line.append(labelEl, ' ', code);
  return line;
}

/**
 * Wie createNotationLine, aber sobald cubing.js geladen ist, wird die Loesung
 * als <twisty-alg-viewer> angezeigt: der aktuelle Zug wird beim Abspielen
 * hervorgehoben, ein Klick auf einen Zug springt dorthin.
 */
function createAlgLine(label, alg, player) {
  const line = createNotationLine(label, alg);
  line.classList.add('alg-line');
  const code = line.querySelector('code');
  customElements.whenDefined('twisty-alg-viewer').then(() => {
    const viewer = document.createElement('twisty-alg-viewer');
    viewer.className = 'alg-viewer';
    viewer.twistyPlayer = player;
    code.replaceWith(viewer);
  });
  return line;
}

function createStatusBadge() {
  const badge = document.createElement('span');
  badge.className = 'case-status';
  badge.hidden = true;
  return badge;
}

function createLearningSetToggle(caseId) {
  const btn = makeButton('learnset-btn', '☆');
  btn.dataset.learnsetFor = caseId;
  btn.addEventListener('click', () => {
    toggleLearningSet(caseId);
    refreshLearningSetButtons();
  });
  return btn;
}

function updateLearningSetButton(btn, inSet) {
  btn.textContent = inSet ? '★' : '☆';
  btn.setAttribute('aria-pressed', String(inSet));
  const label = inSet ? 'Aus dem Lernset entfernen' : 'Zum Lernset hinzufügen';
  btn.setAttribute('aria-label', label);
  btn.title = label;
}

/** Aktualisiert alle Lernset-Sterne (z. B. nach einer Aenderung). */
export function refreshLearningSetButtons(root = document) {
  const set = loadLearningSet();
  root.querySelectorAll('[data-learnset-for]').forEach((btn) => {
    updateLearningSetButton(btn, set.has(btn.dataset.learnsetFor));
  });
}

/** Aktualisiert die Lernstand-Badges (z. B. nach Quiz-Runden). */
export function refreshCardStatus(root = document) {
  const progress = loadProgress();
  root.querySelectorAll('.case-card[data-case-id] .case-status').forEach((badge) => {
    const card = badge.closest('.case-card');
    const status = getCaseStatus(card.dataset.caseId, progress);
    badge.textContent = STATUS_LABELS[status];
    badge.dataset.status = status;
    badge.hidden = status === 'new';
  });
  refreshLearningSetButtons(root);
}

/**
 * Erzeugt eine einzelne Karte fuer einen Fall.
 */
export function createCard(caseData) {
  const isNotation = caseData.group === 'NOTATION';
  const quizzable = QUIZZABLE_GROUPS.has(caseData.group);
  const card = document.createElement('article');
  card.className = isNotation ? 'case-card notation-card' : 'case-card';
  card.dataset.caseId = caseData.id;

  const head = document.createElement('div');
  head.className = 'case-head';
  const title = document.createElement('h3');
  title.className = 'case-name';
  title.textContent = caseData.name;
  head.appendChild(title);
  if (quizzable) {
    const meta = document.createElement('div');
    meta.className = 'case-meta';
    meta.append(createStatusBadge(), createLearningSetToggle(caseData.id));
    head.appendChild(meta);
  }
  card.appendChild(head);

  if (caseData.tip) {
    const tip = document.createElement('p');
    tip.className = 'case-tip';
    tip.textContent = caseData.tip;
    card.appendChild(tip);
  }

  const { wrap, player } = createCaseViewer(caseData, { small: isNotation });
  card.appendChild(wrap);

  card.appendChild(createControls(player, {
    playLabel: isNotation ? '▶ Zeigen' : undefined,
    steps: !isNotation,
  }));

  const notation = document.createElement('div');
  notation.className = 'case-notation';
  if (caseData.setup && !HIDE_SETUP_GROUPS.has(caseData.group)) {
    notation.appendChild(createNotationLine('Setup', caseData.setup));
  }
  if (!isNotation) {
    notation.appendChild(createAlgLine('Lösung', caseData.alg, player));
  }
  if (notation.childElementCount > 0) card.appendChild(notation);

  return card;
}

/**
 * Rendert eine Liste von Faellen als Karten-Grid in den gegebenen Container.
 * @param {HTMLElement} container
 * @param {Array} cases
 */
export function renderCards(container, cases) {
  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  cases.forEach((caseData) => {
    fragment.appendChild(createCard(caseData));
  });
  container.appendChild(fragment);
  refreshCardStatus(container);
}

/**
 * Rendert Faelle nach Kategorien gruppiert (Ueberschrift, Erklaerung, Grid).
 * @param {HTMLElement} container
 * @param {Array} cases Faelle mit Feld `category`
 * @param {Array<{id:string,title:string,text:string}>} categories
 */
export function renderGroupedCards(container, cases, categories) {
  container.innerHTML = '';
  const fragment = document.createDocumentFragment();
  categories.forEach((category) => {
    const members = cases.filter((c) => c.category === category.id);
    if (members.length === 0) return;
    const section = document.createElement('section');
    section.className = 'case-group';
    const heading = document.createElement('h3');
    heading.textContent = `${category.title} (${members.length})`;
    const text = document.createElement('p');
    text.textContent = category.text;
    const grid = document.createElement('div');
    grid.className = 'card-grid';
    members.forEach((caseData) => grid.appendChild(createCard(caseData)));
    section.append(heading, text, grid);
    fragment.appendChild(section);
  });
  container.appendChild(fragment);
  refreshCardStatus(container);
}

export {
  createTwistyPlayer,
  createCaseViewer,
  createControls,
  createPlayButton,
  createResetButton,
  createNotationLine,
  createAlgLine,
};

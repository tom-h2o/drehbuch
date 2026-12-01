// app.js
// Einstiegspunkt: Tab-Navigation, Laden der Datenmodule und Initialisierung
// von Karten-Ansicht, Anfaengermethode, Nachschlagen und Quiz-Modus.

import { BEGINNER_STEPS } from './data/beginner.js';
import { CROSS_TIPS } from './data/cross.js';
import { F2L_CASES, F2L_CATEGORIES } from './data/f2l.js';
import { OLL_CASES } from './data/oll.js';
import { PLL_CASES } from './data/pll.js';
import { ALG_LIBRARY, EXTRA_TAGS } from './data/library.js';
import { renderCards, renderGroupedCards, refreshCardStatus } from './cardView.js';
import { renderBeginner } from './beginnerView.js';
import { buildLookupEntries, renderLookup } from './lookupView.js';
import { initQuiz } from './quiz.js';
import { watchViewerLoad } from './viewerStatus.js';
import { getSettings, updateSettings, TEMPO_OPTIONS } from './settings.js';

const DEFAULT_TAB = 'beginner';

// Jeder Tab wird erst beim ersten Oeffnen gerendert (spart 3D-Player).
const TAB_RENDERERS = {
  beginner: () => renderBeginner(document.getElementById('beginner-content'), BEGINNER_STEPS),
  cross: () => renderCards(document.getElementById('grid-cross'), CROSS_TIPS),
  f2l: () => renderGroupedCards(document.getElementById('grid-f2l'), F2L_CASES, F2L_CATEGORIES),
  oll: () => renderCards(document.getElementById('grid-oll'), OLL_CASES),
  pll: () => renderCards(document.getElementById('grid-pll'), PLL_CASES),
  lookup: () => renderLookup(
    document.getElementById('lookup-content'),
    buildLookupEntries({
      library: ALG_LIBRARY,
      beginnerSteps: BEGINNER_STEPS,
      f2l: F2L_CASES,
      oll: OLL_CASES,
      pll: PLL_CASES,
      extraTags: EXTRA_TAGS,
    }),
  ),
};

const renderedTabs = new Set();

function tabFromHash() {
  const name = window.location.hash.replace(/^#/, '');
  return document.querySelector(`.tab-btn[data-tab="${CSS.escape(name)}"]`) ? name : null;
}

/** Blendet die Verlaeufe am Rand ein, wenn links/rechts weitere Tabs liegen. */
function updateTabFades() {
  const bar = document.getElementById('tabs-bar');
  const nav = document.getElementById('tabs');
  if (!bar || !nav) return;
  const maxScroll = nav.scrollWidth - nav.clientWidth;
  bar.classList.toggle('fade-left', nav.scrollLeft > 2);
  bar.classList.toggle('fade-right', nav.scrollLeft < maxScroll - 2);
}

/** Scrollt die Tab-Leiste so, dass der aktive Tab mittig sichtbar ist. */
function scrollTabIntoView(btn, smooth) {
  const nav = document.getElementById('tabs');
  if (!nav || nav.scrollWidth <= nav.clientWidth) return;
  const left = btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2;
  nav.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
}

/**
 * Nach einem Tab-Wechsel an den Anfang des neuen Tabs springen, statt mitten
 * auf der Seite zu landen (die Tab-Leiste bleibt dabei oben sichtbar).
 */
function scrollToPanelStart() {
  const bar = document.getElementById('tabs-bar');
  if (bar && window.scrollY > bar.offsetTop) {
    window.scrollTo({ top: bar.offsetTop });
  }
}

function activateTab(target, { updateHash = true, userInitiated = true } = {}) {
  document.querySelectorAll('.tab-btn').forEach((b) => {
    const isActive = b.dataset.tab === target;
    b.classList.toggle('active', isActive);
    b.setAttribute('aria-selected', String(isActive));
    b.tabIndex = isActive ? 0 : -1;
    if (isActive) scrollTabIntoView(b, userInitiated);
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `panel-${target}`);
  });

  const panel = document.getElementById(`panel-${target}`);
  if (!renderedTabs.has(target) && TAB_RENDERERS[target]) {
    TAB_RENDERERS[target]();
    renderedTabs.add(target);
  } else if (panel) {
    // Lernstand/Lernset koennen sich im Quiz oder auf anderen Tabs geaendert haben.
    refreshCardStatus(panel);
  }

  if (updateHash && window.location.hash !== `#${target}`) {
    history.replaceState(null, '', `#${target}`);
  }

  if (userInitiated) scrollToPanelStart();

  // Force recalculation/resize on active tab panels
  window.dispatchEvent(new Event('resize'));
}

function initTabs() {
  const tabButtons = [...document.querySelectorAll('.tab-btn')];

  tabButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
    // Pfeiltasten-Navigation wie bei einer ARIA-Tablist
    btn.addEventListener('keydown', (event) => {
      let next = null;
      if (event.key === 'ArrowRight') next = tabButtons[(index + 1) % tabButtons.length];
      if (event.key === 'ArrowLeft') next = tabButtons[(index - 1 + tabButtons.length) % tabButtons.length];
      if (event.key === 'Home') next = tabButtons[0];
      if (event.key === 'End') next = tabButtons[tabButtons.length - 1];
      if (next) {
        event.preventDefault();
        next.focus();
        activateTab(next.dataset.tab);
      }
    });
  });

  window.addEventListener('hashchange', () => {
    const tab = tabFromHash();
    if (tab) activateTab(tab, { updateHash: false, userInitiated: false });
  });

  const nav = document.getElementById('tabs');
  nav.addEventListener('scroll', updateTabFades, { passive: true });
  window.addEventListener('resize', updateTabFades);

  activateTab(tabFromHash() || DEFAULT_TAB, { updateHash: false, userInitiated: false });
  updateTabFades();
}

function initSettingsToggle() {
  const header = document.getElementById('app-header');
  const toggle = document.getElementById('settings-toggle');
  toggle.addEventListener('click', () => {
    const open = !header.classList.contains('settings-open');
    header.classList.toggle('settings-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
}

function initSettings() {
  const tempo = document.getElementById('setting-tempo');
  const focus = document.getElementById('setting-focus');
  const settings = getSettings();
  TEMPO_OPTIONS.forEach((value) => {
    const option = document.createElement('option');
    option.value = String(value);
    option.textContent = `${String(value).replace('.', ',')}×`;
    tempo.appendChild(option);
  });
  tempo.value = String(settings.tempo);
  focus.checked = settings.focus;
  tempo.addEventListener('change', () => updateSettings({ tempo: Number(tempo.value) }));
  focus.addEventListener('change', () => updateSettings({ focus: focus.checked }));
}

function init() {
  watchViewerLoad();
  initSettings();
  initSettingsToggle();
  initTabs();
  initQuiz();
}

document.addEventListener('DOMContentLoaded', init);

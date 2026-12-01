// quiz.js
// Quiz-Modus: Phase waehlbar, zeigt zufaellig (gewichtet nach Fortschritt)
// einen Scramble-Zustand eines Falls. User deckt die Loesung auf und bewertet
// sich selbst richtig/falsch. Fortschritt wird via progress.js persistiert.

import { BEGINNER_STEPS } from './data/beginner.js';
import { F2L_CASES } from './data/f2l.js';
import { OLL_CASES } from './data/oll.js';
import { PLL_CASES } from './data/pll.js';
import { EXTRA_TAGS } from './data/library.js';
import { pickWeighted, recordResult, getGroupStats, loadLearningSet } from './progress.js';
import { createCaseViewer, createControls, createAlgLine } from './cardView.js';

const BEGINNER_CASES = BEGINNER_STEPS.flatMap((step) => step.cases).filter((c) => c.group === 'BEGINNER');
const TWO_LOOK_CASES = [...OLL_CASES, ...PLL_CASES].filter((c) => (EXTRA_TAGS[c.id] || []).includes('2-Look'));
const ALL_QUIZ_CASES = [...BEGINNER_CASES, ...F2L_CASES, ...OLL_CASES, ...PLL_CASES];

// Jede Phase liefert ihre Faelle bei Bedarf (das Lernset kann sich aendern).
const PHASES = {
  f2l: { label: 'F2L', cases: () => F2L_CASES },
  oll: { label: 'OLL', cases: () => OLL_CASES },
  pll: { label: 'PLL', cases: () => PLL_CASES },
  twolook: { label: '2-Look', cases: () => TWO_LOOK_CASES },
  beginner: { label: 'Anfänger', cases: () => BEGINNER_CASES },
  learnset: {
    label: 'Mein Lernset',
    cases: () => {
      const set = loadLearningSet();
      return ALL_QUIZ_CASES.filter((c) => set.has(c.id));
    },
    empty: 'Dein Lernset ist leer. Markiere Fälle mit ☆ auf den Karten (F2L, OLL, PLL, Anfänger), um sie hier gezielt zu üben.',
  },
};

function phaseCases(phaseKey) {
  return (PHASES[phaseKey] || PHASES.f2l).cases();
}

const ADVANCE_DELAY_MS = 900;

let currentCase = null;
let els = null;
let advanceTimer = null;

function cancelPendingAdvance() {
  if (advanceTimer !== null) {
    clearTimeout(advanceTimer);
    advanceTimer = null;
  }
}

function renderStats(phaseKey) {
  const cases = phaseCases(phaseKey);
  const stats = getGroupStats(cases);
  els.stats.textContent =
    `${stats.seenCases}/${stats.totalCases} Fälle geübt · ` +
    `${stats.totalCorrect}/${stats.totalAttempts || 0} richtig gesamt · ` +
    `${stats.mastered} gemeistert`;
}

function nextCase() {
  // Ein noch ausstehender Auto-Weiter-Timer (nach einer Bewertung) darf den
  // jetzt gezogenen Fall nicht kurz darauf wieder ersetzen.
  cancelPendingAdvance();
  const phaseKey = els.phaseSelect.value;
  const cases = phaseCases(phaseKey);
  const previousId = currentCase ? currentCase.id : null;
  currentCase = pickWeighted(cases, previousId);
  renderQuizCard(phaseKey);
  renderStats(phaseKey);
}

function renderQuizCard(phaseKey) {
  els.cardWrap.innerHTML = '';
  if (!currentCase) {
    const p = document.createElement('p');
    p.className = 'quiz-placeholder';
    p.textContent = PHASES[phaseKey]?.empty || 'Keine Fälle in dieser Phase vorhanden.';
    els.cardWrap.appendChild(p);
    return;
  }

  const card = document.createElement('div');
  card.className = 'quiz-card';

  const label = document.createElement('div');
  label.className = 'quiz-phase-label';
  label.textContent = PHASES[phaseKey]?.label || phaseKey;
  card.appendChild(label);

  const { wrap, player } = createCaseViewer(currentCase);
  card.appendChild(wrap);

  const revealArea = document.createElement('div');
  revealArea.className = 'quiz-reveal-area';

  const revealBtn = document.createElement('button');
  revealBtn.className = 'reveal-btn';
  revealBtn.type = 'button';
  revealBtn.textContent = 'Lösung aufdecken';
  revealArea.appendChild(revealBtn);

  const hiddenInfo = document.createElement('div');
  hiddenInfo.className = 'quiz-hidden-info';
  hiddenInfo.hidden = true;

  const nameEl = document.createElement('h3');
  nameEl.textContent = currentCase.name;
  hiddenInfo.appendChild(nameEl);

  if (currentCase.tip) {
    const tipEl = document.createElement('p');
    tipEl.className = 'case-tip';
    tipEl.textContent = currentCase.tip;
    hiddenInfo.appendChild(tipEl);
  }

  const algLine = createAlgLine('Lösung', currentCase.alg, player);
  algLine.classList.add('case-notation');
  hiddenInfo.appendChild(algLine);
  hiddenInfo.appendChild(createControls(player));

  const rateArea = document.createElement('div');
  rateArea.className = 'quiz-rate-area';
  const rightBtn = document.createElement('button');
  rightBtn.className = 'rate-btn rate-correct';
  rightBtn.type = 'button';
  rightBtn.textContent = '✓ Richtig';
  const wrongBtn = document.createElement('button');
  wrongBtn.className = 'rate-btn rate-wrong';
  wrongBtn.type = 'button';
  wrongBtn.textContent = '✗ Falsch';
  rateArea.appendChild(rightBtn);
  rateArea.appendChild(wrongBtn);
  hiddenInfo.appendChild(rateArea);

  revealArea.appendChild(hiddenInfo);
  card.appendChild(revealArea);

  const feedback = document.createElement('p');
  feedback.className = 'quiz-feedback';
  card.appendChild(feedback);

  revealBtn.addEventListener('click', () => {
    hiddenInfo.hidden = false;
    revealBtn.hidden = true;
  });

  function rate(correct) {
    recordResult(currentCase.id, correct);
    feedback.textContent = correct
      ? 'Gespeichert: richtig. Nächster Fall …'
      : 'Gespeichert: falsch. Dieser Fall wird ab jetzt häufiger abgefragt.';
    rightBtn.disabled = true;
    wrongBtn.disabled = true;
    renderStats(phaseKey);
    cancelPendingAdvance();
    advanceTimer = setTimeout(() => {
      advanceTimer = null;
      nextCase();
    }, ADVANCE_DELAY_MS);
  }

  rightBtn.addEventListener('click', () => rate(true));
  wrongBtn.addEventListener('click', () => rate(false));

  els.cardWrap.appendChild(card);
}

export function initQuiz() {
  els = {
    phaseSelect: document.getElementById('quiz-phase'),
    startBtn: document.getElementById('quiz-start'),
    stats: document.getElementById('quiz-stats'),
    cardWrap: document.getElementById('quiz-card-wrap'),
  };

  els.startBtn.addEventListener('click', () => {
    nextCase();
  });

  els.phaseSelect.addEventListener('change', () => {
    // Laeuft bereits eine Runde, sofort einen Fall der neuen Phase zeigen,
    // damit Karte, Bewertung und Statistik zur gewaehlten Phase passen.
    if (currentCase) {
      nextCase();
    } else {
      renderStats(els.phaseSelect.value);
    }
  });

  renderStats(els.phaseSelect.value);
}

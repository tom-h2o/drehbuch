// lookupView.js
// Nachschlagen: durchsuchbare Liste aller Algorithmen (benannte Trigger wie
// Sune/Anti-Sune, Anfaengermethode, F2L, OLL, PLL). Der 3D-Player wird erst
// beim Aufklappen eines Eintrags erzeugt.

import { createTwistyPlayer, createPlayButton, createResetButton } from './cardView.js';

const FILTERS = ['Alle', 'Trigger', 'Anfänger', '2-Look', 'F2L', 'OLL', 'PLL'];

/** Kleinbuchstaben, ohne Akzente/Umlaut-Punkte, ohne Leer- und Trennzeichen. */
export function normalizeForSearch(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[\s\-_·–—()]/g, '');
}

/**
 * Baut die Eintraege fuer das Nachschlagen aus allen Datenquellen.
 */
export function buildLookupEntries({ library, beginnerSteps, f2l, oll, pll, extraTags = {} }) {
  const entries = [];
  const add = (entry) => entries.push({ aliases: [], description: '', ...entry });

  library.forEach((e) => add({ ...e }));

  beginnerSteps.forEach((step) => {
    step.cases
      .filter((c) => c.group !== 'NOTATION')
      .forEach((c) => add({ ...c, tags: ['Anfänger'], description: `${step.title}: ${c.tip || ''}`.trim() }));
  });

  f2l.forEach((c) => add({ ...c, tags: ['F2L'] }));

  oll.forEach((c) => {
    const shape = c.name.split(' – ')[1] || '';
    add({ ...c, tags: ['OLL', ...(extraTags[c.id] || [])], aliases: shape ? [shape] : [] });
  });

  pll.forEach((c) => {
    const letter = c.name.replace(/^PLL\s*–\s*/, '');
    add({
      ...c,
      tags: ['PLL', ...(extraTags[c.id] || [])],
      aliases: [`${letter}-Perm`, `${letter} Perm`],
    });
  });

  return entries.map((e) => ({
    ...e,
    searchText: normalizeForSearch([e.name, ...e.aliases, ...e.tags, e.alg, e.description].join(' ')),
  }));
}

export function matchesEntry(entry, query, filter) {
  if (filter && filter !== 'Alle' && !entry.tags.includes(filter)) return false;
  const q = normalizeForSearch(query);
  return q === '' || entry.searchText.includes(q);
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  if (!ok) throw new Error('copy failed');
}

function createRow(entry) {
  const row = document.createElement('li');
  row.className = 'alg-row';
  row.dataset.entryId = entry.id;

  const head = document.createElement('div');
  head.className = 'alg-row-head';
  const name = document.createElement('h3');
  name.className = 'alg-name';
  name.textContent = entry.name;
  head.appendChild(name);
  const tags = document.createElement('div');
  tags.className = 'alg-tags';
  entry.tags.forEach((tag) => {
    const badge = document.createElement('span');
    badge.className = 'tag';
    badge.textContent = tag;
    tags.appendChild(badge);
  });
  head.appendChild(tags);
  row.appendChild(head);

  const code = document.createElement('code');
  code.className = 'alg-code';
  code.textContent = entry.alg;
  row.appendChild(code);

  if (entry.description) {
    const desc = document.createElement('p');
    desc.className = 'alg-desc';
    desc.textContent = entry.description;
    row.appendChild(desc);
  }

  const actions = document.createElement('div');
  actions.className = 'alg-actions';

  const showBtn = document.createElement('button');
  showBtn.type = 'button';
  showBtn.className = 'reset-btn';
  showBtn.textContent = '▸ 3D ansehen';
  showBtn.setAttribute('aria-expanded', 'false');

  const copyBtn = document.createElement('button');
  copyBtn.type = 'button';
  copyBtn.className = 'reset-btn';
  copyBtn.textContent = 'Kopieren';

  actions.append(showBtn, copyBtn);
  row.appendChild(actions);

  let detail = null;
  showBtn.addEventListener('click', () => {
    if (!detail) {
      detail = document.createElement('div');
      detail.className = 'alg-detail';
      const wrap = document.createElement('div');
      wrap.className = 'twisty-wrap';
      const player = createTwistyPlayer(entry);
      wrap.appendChild(player);
      const controls = document.createElement('div');
      controls.className = 'card-controls';
      controls.append(createPlayButton(player), createResetButton(player));
      detail.append(wrap, controls);
      row.appendChild(detail);
    } else {
      detail.hidden = !detail.hidden;
    }
    const open = !detail.hidden;
    showBtn.textContent = open ? '▾ 3D ausblenden' : '▸ 3D ansehen';
    showBtn.setAttribute('aria-expanded', String(open));
  });

  let resetTimer = null;
  copyBtn.addEventListener('click', async () => {
    try {
      await copyToClipboard(entry.alg);
      copyBtn.textContent = 'Kopiert ✓';
    } catch {
      copyBtn.textContent = 'Kopieren nicht möglich';
    }
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => { copyBtn.textContent = 'Kopieren'; }, 1500);
  });

  return row;
}

/**
 * Rendert das Nachschlagen in den Container und verdrahtet Suche + Filter.
 */
export function renderLookup(container, entries) {
  container.innerHTML = '';
  let activeFilter = 'Alle';

  const controls = document.createElement('div');
  controls.className = 'lookup-controls';

  const search = document.createElement('input');
  search.type = 'search';
  search.className = 'lookup-search';
  search.placeholder = 'Suchen: Sune, T-Perm, OLL 21, R U R\' U\' …';
  search.setAttribute('aria-label', 'Algorithmen durchsuchen');
  controls.appendChild(search);

  const chips = document.createElement('div');
  chips.className = 'filter-chips';
  chips.setAttribute('role', 'group');
  chips.setAttribute('aria-label', 'Kategorie');
  const chipButtons = FILTERS.map((label) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = label;
    chip.setAttribute('aria-pressed', String(label === activeFilter));
    chip.addEventListener('click', () => {
      activeFilter = label;
      chipButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === chip)));
      applyFilter();
    });
    chips.appendChild(chip);
    return chip;
  });
  controls.appendChild(chips);

  const count = document.createElement('p');
  count.className = 'lookup-count';
  count.setAttribute('aria-live', 'polite');
  controls.appendChild(count);
  container.appendChild(controls);

  const list = document.createElement('ul');
  list.className = 'alg-list';
  const rows = entries.map((entry) => {
    const row = createRow(entry);
    list.appendChild(row);
    return { entry, row };
  });
  container.appendChild(list);

  const empty = document.createElement('p');
  empty.className = 'quiz-placeholder';
  empty.textContent = 'Nichts gefunden. Versuche einen anderen Namen oder Zugfolge.';
  empty.hidden = true;
  container.appendChild(empty);

  function applyFilter() {
    let visible = 0;
    rows.forEach(({ entry, row }) => {
      const show = matchesEntry(entry, search.value, activeFilter);
      row.hidden = !show;
      if (show) visible += 1;
    });
    count.textContent = `${visible} von ${rows.length} Algorithmen`;
    empty.hidden = visible > 0;
  }

  search.addEventListener('input', applyFilter);
  applyFilter();
}

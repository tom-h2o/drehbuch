// beginnerView.js
// Rendert die Anfaengermethode (Schicht fuer Schicht): pro Schritt eine
// Ueberschrift, kurze Erklaerung und Beispielkarten mit 3D-Animation.

import { createCard, refreshCardStatus } from './cardView.js';

export function renderBeginner(container, steps) {
  container.innerHTML = '';
  const fragment = document.createDocumentFragment();

  // Inhaltsverzeichnis zum schnellen Springen
  const toc = document.createElement('nav');
  toc.className = 'lbl-toc';
  toc.setAttribute('aria-label', 'Schritte der Anfängermethode');
  steps.forEach((step) => {
    const link = document.createElement('a');
    link.href = `#lbl-${step.id}`;
    link.textContent = step.title.replace(/^Schritt (\d+) – /, '$1. ');
    link.addEventListener('click', (event) => {
      event.preventDefault();
      document.getElementById(`lbl-${step.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    toc.appendChild(link);
  });
  fragment.appendChild(toc);

  steps.forEach((step) => {
    const section = document.createElement('section');
    section.className = 'lbl-step';
    section.id = `lbl-${step.id}`;

    const heading = document.createElement('h3');
    heading.textContent = step.title;
    section.appendChild(heading);

    step.text.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      section.appendChild(p);
    });

    if (step.cases.length > 0) {
      const grid = document.createElement('div');
      const isNotation = step.cases.every((c) => c.group === 'NOTATION');
      grid.className = isNotation ? 'card-grid compact' : 'card-grid';
      step.cases.forEach((caseData) => grid.appendChild(createCard(caseData)));
      section.appendChild(grid);
    }

    fragment.appendChild(section);
  });

  container.appendChild(fragment);
  refreshCardStatus(container);
}

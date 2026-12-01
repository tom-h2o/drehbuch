// masks.js
// Stickering-Masken fuer cubing.js: graut Teile aus, die fuer den jeweiligen
// Schritt keine Rolle spielen.
//
// Die Masken gelten pro Teil (nicht pro Position) in cubing.js-Reihenfolge:
//   EDGES:   UF UR UB UL DF DR DB DL FR FL BR BL
//   CORNERS: UFR UBR UBL UFL DFR DFL DBL DBR
//   CENTERS: U L F R B D
// Weil der Wuerfel mit z2 gehalten wird (siehe cardView.js), sind die
// U-Teile die weissen (unten) und die D-Teile die gelben (oben).
// Zeichen: "-" normal, "D" abgedunkelt, "I" grau, "O" nur Gelb zeigen.

export const MASKS = {
  // Nur das weisse Kreuz (Kanten + Mitten)
  cross: 'EDGES:----IIIIIIII,CORNERS:IIIIIIII,CENTERS:------',
  // Erste Schicht: weisse Kanten und Ecken
  firstLayer: 'EDGES:----IIIIIIII,CORNERS:----IIII,CENTERS:------',
  // F2L: alles ausser der letzten Schicht
  f2l: 'EDGES:----IIII----,CORNERS:----IIII,CENTERS:------',
  // OLL: nur ob Gelb oben ist zaehlt
  oll: 'EDGES:DDDDOOOODDDD,CORNERS:DDDDOOOO,CENTERS:DDDDD-',
  // Gelbes Kreuz: nur die gelben Kanten
  ollEdges: 'EDGES:DDDDOOOODDDD,CORNERS:DDDDIIII,CENTERS:DDDDD-',
  // Letzte Schicht komplett, F2L abgedunkelt (PLL, Ecken positionieren)
  ll: 'EDGES:DDDD----DDDD,CORNERS:DDDD----,CENTERS:D-----',
  // Gelbe Kanten tauschen: Ecken egal
  llEdges: 'EDGES:DDDD----DDDD,CORNERS:DDDDIIII,CENTERS:D-----',
};

const FULL = 'EDGES:------------,CORNERS:--------,CENTERS:------';

const GROUP_MASKS = {
  CROSS: 'cross',
  F2L: 'f2l',
  OLL: 'oll',
  PLL: 'll',
};

/** Name der passenden Maske fuer einen Fall (oder null fuer volle Farben). */
export function maskNameFor(caseData) {
  return caseData.mask || GROUP_MASKS[caseData.group] || null;
}

/** Masken-String fuer cubing.js; ohne Fokus oder ohne Maske volle Farben. */
export function maskString(maskName, focus) {
  return focus && maskName && MASKS[maskName] ? MASKS[maskName] : FULL;
}

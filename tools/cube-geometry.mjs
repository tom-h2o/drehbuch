// cube-geometry.mjs
// Gemeinsame Wuerfel-Geometrie fuer App-Symbol (SVG) und Ladebildschirm.
// Koordinaten wie in CSS: x nach rechts, y nach unten, z zum Betrachter.
// Haltung wie in der App: Gelb oben, Gruen vorne, Orange rechts.

export const COLORS = {
  U: '#ffd500', // gelb
  D: '#ffffff', // weiss
  F: '#00a651', // gruen
  B: '#0057b8', // blau
  R: '#ff6d00', // orange
  L: '#d7263d', // rot
};

export const BODY = '#14161b';

// Blickwinkel (Grad), identisch zum Ladebildschirm (css: rotateX(-30deg) rotateY(-40deg))
export const VIEW = { rotX: -30, rotY: -40 };

export const FACE_NORMALS = {
  U: [0, -1, 0], D: [0, 1, 0], F: [0, 0, 1], B: [0, 0, -1], R: [1, 0, 0], L: [-1, 0, 0],
};

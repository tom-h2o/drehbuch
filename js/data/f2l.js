// 41 F2L-Standardfälle. setup ist die Inverse von alg (garantiert konsistente Animation).
// category/tip beschreiben die Lage von Ecke und Kante (mit cubing.js berechnet).
export const F2L_CASES = [
  {
    "id": "f2l-01",
    "name": "F2L 1",
    "category": "basic",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, mit der Ecke verbunden",
    "setup": "R U R' U'",
    "alg": "U R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-02",
    "name": "F2L 2",
    "category": "basic",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, mit der Ecke verbunden",
    "setup": "R' U' R U y",
    "alg": "y' U' R' U R",
    "group": "F2L"
  },
  {
    "id": "f2l-03",
    "name": "F2L 3",
    "category": "basic",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "F' U F",
    "alg": "F' U' F",
    "group": "F2L"
  },
  {
    "id": "f2l-04",
    "name": "F2L 4",
    "category": "basic",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R U' R'",
    "alg": "R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-05",
    "name": "F2L 5",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R U R' U2 R U' R' U",
    "alg": "U' R U R' U2 R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-06",
    "name": "F2L 6",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R' U' R U2 R' U R d'",
    "alg": "d R' U' R U2 R' U R",
    "group": "F2L"
  },
  {
    "id": "f2l-07",
    "name": "F2L 7",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R U R' U2 R U2 R' U",
    "alg": "U' R U2 R' U2 R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-08",
    "name": "F2L 8",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R' U' R U2 R' U2 R d'",
    "alg": "d R' U2 R U2 R' U R",
    "group": "F2L"
  },
  {
    "id": "f2l-09",
    "name": "F2L 9",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R' U R d' R U R' U",
    "alg": "U' R U' R' d R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-10",
    "name": "F2L 10",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben, von der Ecke getrennt",
    "setup": "R U' R' U' R U' R' U",
    "alg": "U' R U R' U R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-11",
    "name": "F2L 11",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R' U R d' R U2 R' U",
    "alg": "U' R U2 R' d R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-12",
    "name": "F2L 12",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R U R' U2 R U R' U' R U R'",
    "alg": "R U' R' U R U' R' U2 R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-13",
    "name": "F2L 13",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R' U R U R' U' R d'",
    "alg": "d R' U R U' R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-14",
    "name": "F2L 14",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R U' R' U' R U R' U",
    "alg": "U' R U' R' U R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-15",
    "name": "F2L 15",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R U R' U' R' D' R U R' D R",
    "alg": "R' D' R U' R' D R U R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-16",
    "name": "F2L 16",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R' U R d' U' R U R'",
    "alg": "R U' R' U d R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-17",
    "name": "F2L 17",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R U' R' U R U2 R'",
    "alg": "R U2 R' U' R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-18",
    "name": "F2L 18",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R' U R U' R' U2 R y",
    "alg": "y' R' U2 R U R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-19",
    "name": "F2L 19",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben, von der Ecke getrennt",
    "setup": "R U R' U' R U2 R' U'",
    "alg": "U R U2 R' U R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-20",
    "name": "F2L 20",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben, von der Ecke getrennt",
    "setup": "R' U' R U R' U2 R U y",
    "alg": "y' U' R' U2 R U' R' U R",
    "group": "F2L"
  },
  {
    "id": "f2l-21",
    "name": "F2L 21",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben, von der Ecke getrennt",
    "setup": "R U' R' U2 R U R'",
    "alg": "R U' R' U2 R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-22",
    "name": "F2L 22",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben, von der Ecke getrennt",
    "setup": "R' U R U2 R' U' R y",
    "alg": "y' R' U R U2 R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-23",
    "name": "F2L 23",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R2 U R' U R U2 R2 U2",
    "alg": "U2 R2 U2 R' U' R U' R2",
    "group": "F2L"
  },
  {
    "id": "f2l-24",
    "name": "F2L 24",
    "category": "bothTop",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante oben neben der Ecke, Farben passen nicht",
    "setup": "R' U' R U R' U' R d' R U' R'",
    "alg": "R U R' d R' U R U' R' U R",
    "group": "F2L"
  },
  {
    "id": "f2l-25",
    "name": "F2L 25",
    "category": "cornerSlotEdgeTop",
    "tip": "Ecke im Slot, richtig · Kante oben",
    "setup": "R U' R' F R' F' R U",
    "alg": "U' R' F R F' R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-26",
    "name": "F2L 26",
    "category": "cornerSlotEdgeTop",
    "tip": "Ecke im Slot, richtig · Kante oben",
    "setup": "R U R U R' U' R' U' R' y",
    "alg": "y' R U R U R U' R' U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-27",
    "name": "F2L 27",
    "category": "cornerSlotEdgeTop",
    "tip": "Ecke im Slot, verdreht · Kante oben",
    "setup": "R U R' U' R U R'",
    "alg": "R U' R' U R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-28",
    "name": "F2L 28",
    "category": "cornerSlotEdgeTop",
    "tip": "Ecke im Slot, verdreht · Kante oben",
    "setup": "R' F R F' U R U' R'",
    "alg": "R U R' U' F R' F' R",
    "group": "F2L"
  },
  {
    "id": "f2l-29",
    "name": "F2L 29",
    "category": "cornerSlotEdgeTop",
    "tip": "Ecke im Slot, verdreht · Kante oben",
    "setup": "R' U R U' R' U R y",
    "alg": "y' R' U' R U R' U' R",
    "group": "F2L"
  },
  {
    "id": "f2l-30",
    "name": "F2L 30",
    "category": "cornerSlotEdgeTop",
    "tip": "Ecke im Slot, verdreht · Kante oben",
    "setup": "R U' R' U R U' R'",
    "alg": "R U R' U' R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-31",
    "name": "F2L 31",
    "category": "cornerTopEdgeSlot",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante im Slot, falsch herum",
    "setup": "R' U' R d' R U R'",
    "alg": "R U' R' d R' U R",
    "group": "F2L"
  },
  {
    "id": "f2l-32",
    "name": "F2L 32",
    "category": "cornerTopEdgeSlot",
    "tip": "Ecke oben, Weiß zeigt nach oben · Kante im Slot, richtig herum",
    "setup": "R U' R' U R U' R' U R U' R'",
    "alg": "R U R' U' R U R' U' R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-33",
    "name": "F2L 33",
    "category": "cornerTopEdgeSlot",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante im Slot, richtig herum",
    "setup": "R U R' U2 R U R' U",
    "alg": "U' R U' R' U2 R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-34",
    "name": "F2L 34",
    "category": "cornerTopEdgeSlot",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante im Slot, richtig herum",
    "setup": "F' U' F U2 F' U' F U'",
    "alg": "U F' U F U2 F' U F",
    "group": "F2L"
  },
  {
    "id": "f2l-35",
    "name": "F2L 35",
    "category": "cornerTopEdgeSlot",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante im Slot, falsch herum",
    "setup": "F' U F U' R U' R' U",
    "alg": "U' R U R' U F' U' F",
    "group": "F2L"
  },
  {
    "id": "f2l-36",
    "name": "F2L 36",
    "category": "cornerTopEdgeSlot",
    "tip": "Ecke oben, Weiß zeigt zur Seite · Kante im Slot, falsch herum",
    "setup": "R U' R' U F' U F",
    "alg": "F' U' F U' R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-37",
    "name": "F2L 37",
    "category": "bothSlot",
    "tip": "Ecke im Slot, richtig · Kante im Slot, falsch herum",
    "setup": "R U R' U2 R U R' U' R U R' F R' F' R",
    "alg": "R' F R F' R U' R' U R U' R' U2 R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-38",
    "name": "F2L 38",
    "category": "bothSlot",
    "tip": "Ecke im Slot, verdreht · Kante im Slot, richtig herum",
    "setup": "R U R' U2 R U' R' U R U R'",
    "alg": "R U' R' U' R U R' U2 R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-39",
    "name": "F2L 39",
    "category": "bothSlot",
    "tip": "Ecke im Slot, verdreht · Kante im Slot, richtig herum",
    "setup": "R U R' U' R U2 R' U' R U R'",
    "alg": "R U' R' U R U2 R' U R U' R'",
    "group": "F2L"
  },
  {
    "id": "f2l-40",
    "name": "F2L 40",
    "category": "bothSlot",
    "tip": "Ecke im Slot, verdreht · Kante im Slot, falsch herum",
    "setup": "R U' R' r U' r' U2 r U r'",
    "alg": "r U' r' U2 r U r' R U R'",
    "group": "F2L"
  },
  {
    "id": "f2l-41",
    "name": "F2L 41",
    "category": "bothSlot",
    "tip": "Ecke im Slot, verdreht · Kante im Slot, falsch herum",
    "setup": "r U' r' U2 r U r' R U R'",
    "alg": "R U' R' r U' r' U2 r U r'",
    "group": "F2L"
  }
];

// Reihenfolge und Erklaerung der Kategorien fuer die Anzeige im F2L-Tab.
export const F2L_CATEGORIES = [
  {
    "id": "basic",
    "title": "Grundfälle",
    "text": "Ecke und Kante liegen schon so oben, dass sie mit einem kurzen Trigger direkt eingesetzt werden. Diese vier Fälle zuerst lernen – alle anderen führen auf sie zurück."
  },
  {
    "id": "bothTop",
    "title": "Ecke und Kante oben",
    "text": "Ziel: Ecke und Kante oben zu einem Paar verbinden (Farben passen) und dann wie einen Grundfall einsetzen. Zeigt Weiß der Ecke nach oben, die Ecke zuerst so herausdrehen, dass Weiß zur Seite zeigt."
  },
  {
    "id": "cornerTopEdgeSlot",
    "title": "Ecke oben, Kante im Slot",
    "text": "Die Kante steckt schon im Slot. Sitzt sie richtig herum, die Ecke passend darüber bringen und einsetzen; sitzt sie falsch herum, die Kante zusammen mit der Ecke herausholen und neu verbinden."
  },
  {
    "id": "cornerSlotEdgeTop",
    "title": "Ecke im Slot, Kante oben",
    "text": "Die Ecke steckt unten im Slot. Sie mit einem kurzen Zug herausholen und dabei direkt mit der Kante verbinden."
  },
  {
    "id": "bothSlot",
    "title": "Ecke und Kante im Slot",
    "text": "Beide Teile stecken im Slot, aber falsch. Das Paar herausholen, oben neu verbinden und wieder einsetzen."
  }
];

// Benannte Algorithmen fuer das Nachschlagen (Trigger, Sune, Niklas, 2-Look ...).
// setup ist die Inverse von alg, erzeugt und gegen cubing.js geprueft.
export const ALG_LIBRARY = [
  {
    "id": "lib-sexy",
    "name": "Sexy Move",
    "aliases": [
      "Rechts-Trigger"
    ],
    "tags": [
      "Trigger",
      "Anfänger"
    ],
    "alg": "R U R' U'",
    "description": "Der wichtigste Trigger überhaupt: Ecken der ersten Schicht, Teil vieler OLL/PLL.",
    "setup": "U R U' R'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-reverse-sexy",
    "name": "Reverse Sexy Move",
    "aliases": [
      "Inverse Sexy"
    ],
    "tags": [
      "Trigger"
    ],
    "alg": "U R U' R'",
    "description": "Umkehrung des Sexy Move.",
    "setup": "R U R' U'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-left-sexy",
    "name": "Left Sexy Move",
    "aliases": [
      "Links-Trigger"
    ],
    "tags": [
      "Trigger"
    ],
    "alg": "L' U' L U",
    "description": "Spiegelung des Sexy Move für die linke Hand.",
    "setup": "U' L' U L",
    "group": "LIBRARY"
  },
  {
    "id": "lib-sledgehammer",
    "name": "Sledgehammer",
    "aliases": [
      "Sledge"
    ],
    "tags": [
      "Trigger"
    ],
    "alg": "R' F R F'",
    "description": "Klassischer Trigger, u. a. in OLL 33/37 und beim Einsetzen von F2L-Paaren.",
    "setup": "F R' F' R",
    "group": "LIBRARY"
  },
  {
    "id": "lib-hedgeslammer",
    "name": "Hedgeslammer",
    "aliases": [
      "Hedge"
    ],
    "tags": [
      "Trigger"
    ],
    "alg": "F R' F' R",
    "description": "Umkehrung des Sledgehammer.",
    "setup": "R' F R F'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-sune",
    "name": "Sune",
    "aliases": [
      "OLL 27"
    ],
    "tags": [
      "Trigger",
      "OLL"
    ],
    "alg": "R U R' U R U2 R'",
    "description": "Gelbes Kreuz ist fertig, genau eine Ecke zeigt Gelb nach oben („Fisch\"). Baustein vieler anderer Algorithmen.",
    "setup": "R U2 R' U' R U' R'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-anti-sune",
    "name": "Anti-Sune",
    "aliases": [
      "Antisune",
      "OLL 26"
    ],
    "tags": [
      "Trigger",
      "OLL"
    ],
    "alg": "R U2 R' U' R U' R'",
    "description": "Gegenstück zur Sune: ebenfalls eine gelbe Ecke oben, die anderen drei Ecken sind in die Gegenrichtung gedreht.",
    "setup": "R U R' U R U2 R'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-left-sune",
    "name": "Left Sune",
    "aliases": [
      "Linke Sune"
    ],
    "tags": [
      "Trigger",
      "OLL"
    ],
    "alg": "L' U' L U' L' U2 L",
    "description": "Sune mit der linken Hand – löst den Anti-Sune-Fall von der anderen Seite.",
    "setup": "L' U2 L U L' U L",
    "group": "LIBRARY"
  },
  {
    "id": "lib-double-sune",
    "name": "Double Sune",
    "aliases": [
      "OLL 21",
      "H"
    ],
    "tags": [
      "OLL"
    ],
    "alg": "R U R' U R U' R' U R U2 R'",
    "description": "OLL 21 (H): gelbes Kreuz, keine Ecke zeigt Gelb nach oben, jeweils zwei gelbe Aufkleber liegen auf gegenüberliegenden Seiten.",
    "setup": "R U2 R' U' R U R' U' R U' R'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-fat-sune",
    "name": "Fat Sune",
    "aliases": [
      "Wide Sune",
      "OLL 7"
    ],
    "tags": [
      "OLL"
    ],
    "alg": "r U R' U R U2 r'",
    "description": "Sune mit r statt R – löst OLL 7 (kleiner Blitz).",
    "setup": "r U2 R' U' R U' r'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-niklas",
    "name": "Niklas",
    "aliases": [],
    "tags": [
      "Trigger",
      "Anfänger"
    ],
    "alg": "R U' L' U R' U' L",
    "description": "Vertauscht drei Ecken der letzten Schicht (Ecken-Dreiertausch).",
    "setup": "L' U R U' L U R'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-anti-niklas",
    "name": "Anti-Niklas",
    "aliases": [],
    "tags": [
      "Trigger"
    ],
    "alg": "L' U R U' L U R'",
    "description": "Umkehrung von Niklas – Dreiertausch in die andere Richtung.",
    "setup": "R U' L' U R' U' L",
    "group": "LIBRARY"
  },
  {
    "id": "lib-oll-edge-line",
    "name": "2-Look OLL: Linie",
    "aliases": [
      "Gelbes Kreuz Linie",
      "OLL 45"
    ],
    "tags": [
      "2-Look",
      "Anfänger"
    ],
    "alg": "F R U R' U' F'",
    "description": "Kanten orientieren: Linie waagerecht halten.",
    "setup": "F U R U' R' F'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-oll-edge-l",
    "name": "2-Look OLL: L",
    "aliases": [
      "Gelbes Kreuz L",
      "Haken",
      "OLL 44"
    ],
    "tags": [
      "2-Look"
    ],
    "alg": "f R U R' U' f'",
    "description": "Kanten orientieren: L vorne rechts halten (wie in der Animation) – ein Algorithmus statt zwei.",
    "setup": "f U R U' R' f'",
    "group": "LIBRARY"
  },
  {
    "id": "lib-oll-edge-dot",
    "name": "2-Look OLL: Punkt",
    "aliases": [
      "Gelbes Kreuz Punkt"
    ],
    "tags": [
      "2-Look"
    ],
    "alg": "F R U R' U' F' f R U R' U' f'",
    "description": "Kanten orientieren, wenn keine gelbe Kante oben ist.",
    "setup": "f U R U' R' f' F U R U' R' F'",
    "group": "LIBRARY"
  }
];

// Zusaetzliche Tags fuer bestehende OLL/PLL-Faelle (nach id).
export const EXTRA_TAGS = {
  "oll-21": [
    "2-Look"
  ],
  "oll-22": [
    "2-Look"
  ],
  "oll-23": [
    "2-Look"
  ],
  "oll-24": [
    "2-Look"
  ],
  "oll-25": [
    "2-Look"
  ],
  "oll-26": [
    "2-Look"
  ],
  "oll-27": [
    "2-Look"
  ],
  "pll-t": [
    "2-Look"
  ],
  "pll-y": [
    "2-Look"
  ],
  "pll-ua": [
    "2-Look"
  ],
  "pll-ub": [
    "2-Look"
  ],
  "pll-h": [
    "2-Look"
  ],
  "pll-z": [
    "2-Look"
  ]
};

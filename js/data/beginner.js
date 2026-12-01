// Anfaengermethode (Schicht fuer Schicht). setup ist die Inverse von alg,
// erzeugt und gegen cubing.js geprueft.
export const BEGINNER_STEPS = [
  {
    "id": "notation",
    "title": "Notation – die Sprache der Algorithmen",
    "text": [
      "Jeder Buchstabe steht für eine Seite: R (rechts), L (links), U (oben), D (unten), F (vorne), B (hinten). Ohne Zusatz wird diese Seite um 90° im Uhrzeigersinn gedreht – so, als würdest du direkt auf diese Seite schauen.",
      "Ein Strich (R') bedeutet gegen den Uhrzeigersinn, eine 2 (R2) eine halbe Drehung. Kleinbuchstaben (r, f) drehen zwei Schichten zusammen, M dreht die mittlere Schicht wie L, und x, y, z drehen den ganzen Würfel.",
      "Halte den Würfel in diesem Trainer immer so: Gelb oben, Weiß unten, Grün vorne. Klicke auf „Abspielen\", um jeden Zug zu sehen. Bei längeren Algorithmen gehst du mit ◂ und ▸ Zug für Zug, der aktuelle Zug ist in der Lösung markiert, und ⟲ setzt zurück. Das Tempo stellst du oben rechts ein."
    ],
    "cases": [
      {
        "id": "notation-1",
        "name": "R",
        "tip": "Rechte Seite im Uhrzeigersinn – die Vorderseite der rechten Schicht wandert nach oben.",
        "setup": "",
        "alg": "R",
        "group": "NOTATION"
      },
      {
        "id": "notation-2",
        "name": "R'",
        "tip": "Rechte Seite gegen den Uhrzeigersinn – nach unten.",
        "setup": "",
        "alg": "R'",
        "group": "NOTATION"
      },
      {
        "id": "notation-3",
        "name": "R2",
        "tip": "Rechte Seite halbe Drehung (Richtung egal).",
        "setup": "",
        "alg": "R2",
        "group": "NOTATION"
      },
      {
        "id": "notation-4",
        "name": "L",
        "tip": "Linke Seite im Uhrzeigersinn (von links gesehen) – vorne wandert nach unten.",
        "setup": "",
        "alg": "L",
        "group": "NOTATION"
      },
      {
        "id": "notation-5",
        "name": "U",
        "tip": "Obere Seite im Uhrzeigersinn – vorne wandert nach links.",
        "setup": "",
        "alg": "U",
        "group": "NOTATION"
      },
      {
        "id": "notation-6",
        "name": "U'",
        "tip": "Obere Seite gegen den Uhrzeigersinn – vorne wandert nach rechts.",
        "setup": "",
        "alg": "U'",
        "group": "NOTATION"
      },
      {
        "id": "notation-7",
        "name": "F",
        "tip": "Vorderseite im Uhrzeigersinn.",
        "setup": "",
        "alg": "F",
        "group": "NOTATION"
      },
      {
        "id": "notation-8",
        "name": "D",
        "tip": "Untere Seite im Uhrzeigersinn (von unten gesehen) – vorne wandert nach rechts.",
        "setup": "",
        "alg": "D",
        "group": "NOTATION"
      },
      {
        "id": "notation-9",
        "name": "B",
        "tip": "Rückseite im Uhrzeigersinn (von hinten gesehen).",
        "setup": "",
        "alg": "B",
        "group": "NOTATION"
      },
      {
        "id": "notation-10",
        "name": "M",
        "tip": "Mittlere Schicht zwischen L und R, dreht in dieselbe Richtung wie L.",
        "setup": "",
        "alg": "M",
        "group": "NOTATION"
      },
      {
        "id": "notation-11",
        "name": "r",
        "tip": "Rechte zwei Schichten zusammen (R + mittlere Schicht).",
        "setup": "",
        "alg": "r",
        "group": "NOTATION"
      },
      {
        "id": "notation-12",
        "name": "y",
        "tip": "Ganzen Würfel wie U drehen – nur die Haltung ändert sich.",
        "setup": "",
        "alg": "y",
        "group": "NOTATION"
      }
    ]
  },
  {
    "id": "cross",
    "title": "Schritt 1 – Gänseblümchen und weißes Kreuz",
    "text": [
      "Bringe zuerst die vier weißen Kanten nach oben rund um die gelbe Mitte, mit Weiß nach oben – das ist das „Gänseblümchen\". Dabei darfst du alles andere ignorieren.",
      "Dann für jede weiße Kante: Drehe die obere Schicht (U), bis die zweite Farbe der Kante über ihrer passenden Mitte steht, und drehe diese Seite zweimal (z. B. F2). Die Kante landet unten im weißen Kreuz."
    ],
    "cases": [
      {
        "id": "lbl-cross-1",
        "name": "Vom Gänseblümchen zum Kreuz",
        "tip": "Alle vier weißen Kanten liegen oben. Kante für Kante: U drehen bis die Farbe passt, dann Doppelzug nach unten.",
        "setup": "L2 U' B2 R2 U' F2 U'",
        "alg": "U F2 U R2 B2 U L2",
        "group": "BEGINNER",
        "mask": "cross"
      },
      {
        "id": "lbl-cross-2",
        "name": "Eine Kante einsetzen",
        "tip": "Die Kante liegt oben, Weiß zeigt nach oben. U' stellt sie über die grüne Mitte, F2 bringt sie nach unten.",
        "setup": "F2 U",
        "alg": "U' F2",
        "group": "BEGINNER",
        "mask": "cross"
      }
    ]
  },
  {
    "id": "corners",
    "title": "Schritt 2 – Weiße Ecken (erste Schicht)",
    "text": [
      "Suche oben eine Ecke mit Weiß. Drehe U, bis die Ecke über ihrem Platz steht (zwischen ihren beiden Seitenfarben), und halte diesen Platz vorne rechts.",
      "Wiederhole jetzt R U R' U' („Sexy Move\"), bis die Ecke richtig sitzt – je nach Ausrichtung 1-, 3- oder 5-mal. Steckt eine weiße Ecke unten falsch, hole sie mit einmal R U R' U' nach oben."
    ],
    "cases": [
      {
        "id": "lbl-corners-1",
        "name": "Weiß zeigt nach rechts – 1×",
        "tip": "Einmal R U R' U'.",
        "setup": "U R U' R'",
        "alg": "R U R' U'",
        "group": "BEGINNER",
        "mask": "firstLayer"
      },
      {
        "id": "lbl-corners-2",
        "name": "Weiß zeigt nach oben – 3×",
        "tip": "Dreimal R U R' U'.",
        "setup": "U R U' R' U R U' R' U R U' R'",
        "alg": "R U R' U' R U R' U' R U R' U'",
        "group": "BEGINNER",
        "mask": "firstLayer"
      },
      {
        "id": "lbl-corners-3",
        "name": "Weiß zeigt nach vorne – 5×",
        "tip": "Fünfmal R U R' U'.",
        "setup": "U R U' R' U R U' R' U R U' R' U R U' R' U R U' R'",
        "alg": "R U R' U' R U R' U' R U R' U' R U R' U' R U R' U'",
        "group": "BEGINNER",
        "mask": "firstLayer"
      }
    ]
  },
  {
    "id": "middle",
    "title": "Schritt 3 – Mittlere Schicht",
    "text": [
      "Weiß bleibt unten. Suche oben eine Kante ohne Gelb und drehe U, bis ihre vordere Farbe zur vorderen Mitte passt.",
      "Gehört die Kante nach rechts, nimm den rechten Algorithmus, sonst den linken. Steckt eine Kante falsch in der mittleren Schicht, setze irgendeine obere Kante mit demselben Algorithmus dort ein – dann kommt sie heraus."
    ],
    "cases": [
      {
        "id": "lbl-middle-1",
        "name": "Kante nach rechts einsetzen",
        "tip": "Vorne Grün passt, oben Orange gehört nach rechts.",
        "setup": "F' U' F U R U R' U'",
        "alg": "U R U' R' U' F' U F",
        "group": "BEGINNER",
        "mask": "f2l"
      },
      {
        "id": "lbl-middle-2",
        "name": "Kante nach links einsetzen",
        "tip": "Vorne Grün passt, oben Rot gehört nach links.",
        "setup": "F U F' U' L' U' L U",
        "alg": "U' L' U L U F U' F'",
        "group": "BEGINNER",
        "mask": "f2l"
      }
    ]
  },
  {
    "id": "ycross",
    "title": "Schritt 4 – Gelbes Kreuz",
    "text": [
      "Schau nur auf die gelben Kanten oben (die Ecken sind egal). Es gibt drei Fälle: Punkt, L (Haken) oder Linie. Der Algorithmus ist immer F R U R' U' F'.",
      "Linie: waagerecht halten, einmal ausführen. L: so halten, dass es hinten links liegt, zweimal ausführen. Punkt: einmal ausführen, dann weiter wie beim L."
    ],
    "cases": [
      {
        "id": "lbl-ycross-1",
        "name": "Linie → Kreuz",
        "tip": "Linie waagerecht (links–rechts) halten.",
        "setup": "F U R U' R' F'",
        "alg": "F R U R' U' F'",
        "group": "BEGINNER",
        "mask": "ollEdges"
      },
      {
        "id": "lbl-ycross-2",
        "name": "L → Linie → Kreuz",
        "tip": "Das L liegt hinten links.",
        "setup": "F U R U' R' F' F U R U' R' F'",
        "alg": "F R U R' U' F' F R U R' U' F'",
        "group": "BEGINNER",
        "mask": "ollEdges"
      },
      {
        "id": "lbl-ycross-3",
        "name": "Punkt → L → Linie → Kreuz",
        "tip": "Nach dem ersten Durchgang U2, damit das L hinten links liegt.",
        "setup": "F U R U' R' F' F U R U' R' F' U2 F U R U' R' F'",
        "alg": "F R U R' U' F' U2 F R U R' U' F' F R U R' U' F'",
        "group": "BEGINNER",
        "mask": "ollEdges"
      }
    ]
  },
  {
    "id": "yedges",
    "title": "Schritt 5 – Gelbe Kanten tauschen",
    "text": [
      "Drehe U, bis mindestens zwei Kanten zu ihren Seitenmitten passen. Liegen die zwei passenden Kanten nebeneinander, halte sie hinten und rechts und führe den Algorithmus (Sune + U) aus.",
      "Liegen sie gegenüber, führe den Algorithmus einmal von irgendeiner Seite aus – danach hast du den Nebeneinander-Fall."
    ],
    "cases": [
      {
        "id": "lbl-yedges-1",
        "name": "Zwei Kanten tauschen",
        "tip": "Hinten und rechts passen schon, vorne und links sind vertauscht.",
        "setup": "U' R U2 R' U' R U' R'",
        "alg": "R U R' U R U2 R' U",
        "group": "BEGINNER",
        "mask": "llEdges"
      }
    ]
  },
  {
    "id": "ycorners-pos",
    "title": "Schritt 6 – Gelbe Ecken an die richtige Stelle",
    "text": [
      "Eine Ecke sitzt an der richtigen Stelle, wenn ihre drei Farben zu den drei Seiten passen – egal wie sie gedreht ist.",
      "Halte eine richtige Ecke vorne rechts und führe den Algorithmus aus (eventuell zweimal). Ist keine Ecke richtig, führe ihn einmal von irgendwo aus."
    ],
    "cases": [
      {
        "id": "lbl-ycorners-pos-1",
        "name": "Drei Ecken zyklisch tauschen",
        "tip": "Die richtige Ecke ist vorne rechts.",
        "setup": "L' U R U' L U R' U'",
        "alg": "U R U' L' U R' U' L",
        "group": "BEGINNER",
        "mask": "ll"
      }
    ]
  },
  {
    "id": "ycorners-twist",
    "title": "Schritt 7 – Gelbe Ecken drehen",
    "text": [
      "Halte Gelb oben und eine falsch gedrehte Ecke vorne rechts. Wiederhole R' D' R D, bis bei dieser Ecke Gelb oben ist (2- oder 4-mal).",
      "Drehe dann nur die obere Schicht (U), um die nächste falsche Ecke nach vorne rechts zu bringen – nie den ganzen Würfel! Die unteren Schichten sehen zwischendurch verdreht aus, das ist normal. Zum Schluss U drehen, bis alles passt."
    ],
    "cases": [
      {
        "id": "lbl-ycorners-twist-1",
        "name": "Zwei Ecken drehen",
        "tip": "Vorne rechts: 2× R' D' R D, dann U, dann 4× R' D' R D, dann U'.",
        "setup": "U D' R' D R D' R' D R D' R' D R D' R' D R U' D' R' D R D' R' D R",
        "alg": "R' D' R D R' D' R D U R' D' R D R' D' R D R' D' R D R' D' R D U'",
        "group": "BEGINNER",
        "mask": "oll"
      }
    ]
  },
  {
    "id": "next",
    "title": "Wie geht es weiter?",
    "text": [
      "Gelöst! Der nächste Schritt Richtung CFOP: 2-Look OLL (3 Kanten-Fälle + 7 Ecken-Fälle) und 2-Look PLL (2 Ecken-Fälle + 4 Kanten-Fälle). Im Tab „Algorithmen\" findest du sie unter dem Filter „2-Look\".",
      "Danach lernst du F2L intuitiv (Ecke und Kante gleichzeitig einsetzen) und erweiterst nach und nach auf alle 57 OLL- und 21 PLL-Fälle."
    ],
    "cases": []
  }
];

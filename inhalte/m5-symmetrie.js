/* Mathe 5 – Symmetrie. Datenformat: README.md */
'use strict';
(() => {
const gitter = (x, y, punkte, linien) => ({ graph: { x: [0, x], y: [0, y], punkte, linien } });
// Figur aus Linienzügen (Buchstaben N, S, H …) als Eckenliste
const zug = (ecken, mehr) => { const n = [...'ABCDEFGHIKLMOPQ'].slice(0, ecken.length); return { punkte: Object.fromEntries(n.map((k, i) => [k, ecken[i]])), linien: n.slice(1).map((k, i) => n[i] + k), hoch: 3.2, breit: 5, ...mehr }; };

WARMUP.thema('m5-symmetrie', { unterthemen: [
  { id: 'achse', name: 'Achsensymmetrie', saetze: [
    [
      { a: R`Wann ist eine Figur achsensymmetrisch?`, l: 'wenn beim Falten an einer Linie beide Hälften genau aufeinander passen', min: .5 },
      { a: R`Wie viele Symmetrieachsen hat dieses Rechteck?`, l: 'zwei', w: 'Die Diagonalen sind keine Symmetrieachsen.', min: 1, bild: { punkte: { A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3] }, flaeche: 'ABCD' } },
      { a: R`Wie viele Symmetrieachsen hat ein Quadrat?`, l: 'vier', w: 'zwei durch die Seitenmitten, zwei durch die Ecken', min: .5 },
      { a: R`Mia sagt: „Die Diagonale ist eine Symmetrieachse des Rechtecks.“ Mia meint kein Quadrat. Hat Mia recht?`, l: 'Nein, beim Falten passen die Ecken nicht aufeinander.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche der Buchstaben A, F, M und N sind achsensymmetrisch?`, l: 'A und M', w: 'Die Achse ist senkrecht.', min: 1 },
      { a: R`Wie heißt die Linie, an der man eine achsensymmetrische Figur falten kann?`, l: 'Symmetrieachse (Spiegelachse)', min: .5 },
      { a: R`Wie viele Symmetrieachsen hat ein Kreis?`, l: 'unendlich viele', w: 'jede Gerade durch den Mittelpunkt', min: .5 },
      { a: R`**Nenne** etwas aus der Natur, das fast achsensymmetrisch ist.`, l: 'z. B. Schmetterling, Blatt, Gesicht', min: .5 },
    ],
    [
      { a: R`Ist die gestrichelte Linie eine Symmetrieachse des Parallelogramms?`, l: 'Nein, beim Falten passen die Hälften nicht aufeinander.', min: 1, bild: { punkte: { A: [0, 0], B: [4, 0], C: [5.5, 2.5], D: [1.5, 2.5], S: [2.75, -.6], T: [2.75, 3.1] }, flaeche: 'ABCD', verdeckt: ['ST'] } },
      { a: R`Ein Dreieck hat drei gleich lange Seiten. Wie viele Symmetrieachsen hat es?`, l: 'drei', min: .5 },
      { a: R`Welches Zeichen hat genau zwei Symmetrieachsen?`, wahl: ['der Buchstabe H', 'der Buchstabe T', 'der Buchstabe Z'], l: 'A: der Buchstabe H', w: 'T hat eine, Z hat keine.', min: 1 },
      { a: R`Eine Hälfte einer symmetrischen Figur ist $6 cm^2$ groß. Wie groß ist die ganze Figur?`, l: R`$12 cm^2$`, p: '2*6', min: .5 },
    ],
  ] },
  { id: 'spiegeln', name: 'Achsenspiegelung', saetze: [
    [
      { a: R`Ein Punkt $P$ hat von der Spiegelachse den Abstand $3 cm$. Welchen Abstand hat der Bildpunkt $P'$ von der Achse?`, l: R`auch $3 cm$`, p: '3', min: .5 },
      { a: R`Die senkrechte Linie ist die Spiegelachse. **Gib** den Bildpunkt $A'$ von $A$ **an**.`, l: R`$A'(6|3)$`, w: R`$A$ liegt $2$ Kästchen links von der Achse.`, p: 'V(4+2,3)', min: 1, bild: gitter(8, 5, { A: [2, 3] }, [[[4, 0], [4, 5]]]) },
      { a: R`Wie liegt die Strecke $\overline{PP'}$ zur Spiegelachse?`, l: 'orthogonal, die Achse halbiert sie', min: .5 },
      { a: R`Ein Punkt liegt genau auf der Spiegelachse. Wo liegt sein Bildpunkt?`, l: 'an derselben Stelle', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Strecke ist $5 cm$ lang und wird gespiegelt. Wie lang ist die Bildstrecke?`, l: R`$5 cm$`, w: 'Längen bleiben gleich.', p: '5', min: .5 },
      { a: R`$P$ und sein Bildpunkt $P'$ sind $8 cm$ voneinander entfernt. Wie weit ist $P$ von der Spiegelachse entfernt?`, l: R`$4 cm$`, w: R`$8:2$`, p: '8/2', min: 1 },
      { a: R`Was bleibt beim Spiegeln einer Figur gleich?`, wahl: ['nur die Farbe', 'Seitenlängen und Winkel', 'die Lage der Figur'], l: 'B: Seitenlängen und Winkel', min: .5 },
      { a: R`Mit welchem Werkzeug spiegelt man einen Punkt genau an einer Achse?`, l: 'mit dem Geodreieck', w: 'Mittellinie auf die Achse, Abstand auf der anderen Seite abtragen', min: .5 },
    ],
    [
      { a: R`Die waagerechte Linie ist die Spiegelachse. **Gib** den Bildpunkt $P'$ von $P$ **an**.`, l: R`$P'(5|1)$`, w: R`$P$ liegt $2$ Kästchen über der Achse.`, p: 'V(5,3-2)', min: 1, bild: gitter(8, 6, { P: [5, 5] }, [[[0, 3], [8, 3]]]) },
      { a: R`Du hebst vor dem Spiegel die rechte Hand. Auf welcher Seite siehst du die Hand im Spiegel, links oder rechts von dir?`, l: 'rechts', w: 'Der Bildpunkt liegt genau gegenüber.', min: 1, afb: 2 },
      { a: R`Ein Dreieck wird an einer Achse gespiegelt. Wie viele Eckpunkte musst du spiegeln?`, l: 'drei', w: 'Danach verbindet man die Bildpunkte.', min: .5 },
      { a: R`Wie nennt man den Bildpunkt von $B$?`, l: R`$B'$ (gelesen: B Strich)`, min: .5 },
    ],
  ] },
  { id: 'punktsymmetrie', name: 'Punktsymmetrie', saetze: [
    [
      { a: R`Wann ist eine Figur punktsymmetrisch?`, l: 'wenn sie nach einer halben Drehung genauso aussieht', min: .5 },
      { a: R`Ist diese Figur punktsymmetrisch, achsensymmetrisch oder beides?`, l: 'nur punktsymmetrisch', min: 1, bild: zug([[0, 0], [0, 3], [2.4, 0], [2.4, 3]]) },
      { a: R`Um wie viel Grad dreht man bei der Punktsymmetrie?`, l: R`um $180°$`, w: 'halbe Drehung', min: .5 },
      { a: R`Wo liegt das Symmetriezentrum eines Rechtecks?`, l: 'im Schnittpunkt der Diagonalen', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche der Buchstaben S, E, Z und T sind punktsymmetrisch?`, l: 'S und Z', min: 1 },
      { a: R`Ist ein Quadrat punktsymmetrisch?`, l: 'Ja, nach einer halben Drehung sieht es gleich aus.', min: .5 },
      { a: R`Wie heißt der Punkt, um den man eine punktsymmetrische Figur dreht?`, l: 'Symmetriezentrum (Symmetriepunkt)', min: .5 },
      { a: R`Ist ein Dreieck mit drei gleich langen Seiten punktsymmetrisch?`, l: 'Nein, nach einer halben Drehung steht es auf dem Kopf.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ist das Parallelogramm punktsymmetrisch?`, l: R`Ja, zum Schnittpunkt $M$ der Diagonalen.`, min: .5, bild: { punkte: { A: [0, 0], B: [4, 0], C: [5.5, 2.5], D: [1.5, 2.5], M: [2.75, 1.25], N: [2.74, 1.05] }, flaeche: 'ABCD', verdeckt: ['AC', 'BD'], dots: 'M', namen: { N: '$M$' } } },
      { a: R`Welche der Ziffern $0$, $3$ und $8$ sind punktsymmetrisch?`, l: R`$0$ und $8$`, min: .5 },
      { a: R`Welche Figur ist achsensymmetrisch und auch punktsymmetrisch?`, wahl: ['der Buchstabe A', 'der Buchstabe N', 'der Buchstabe H'], l: 'C: der Buchstabe H', min: 1 },
      { a: R`Eine Spielkarte sieht nach einer halben Drehung gleich aus. Welche Symmetrie hat sie?`, l: 'Punktsymmetrie', min: .5 },
    ],
  ] },
  { id: 'punktspiegelung', name: 'Punktspiegelung', saetze: [
    [
      { a: R`Ein Punkt $P$ wird an $Z$ gespiegelt. Wo liegt $P'$?`, l: R`auf der Geraden $PZ$, auf der anderen Seite, gleich weit von $Z$ entfernt`, min: 1 },
      { a: R`$A$ wird an $Z$ gespiegelt. **Gib** den Bildpunkt $A'$ **an**.`, l: R`$A'(6|4)$`, w: R`von $A$ nach $Z$: $2$ nach rechts, $1$ nach oben, noch einmal`, p: 'V(4+2,3+1)', min: 1, bild: gitter(8, 5, { A: [2, 2], Z: [4, 3] }) },
      { a: R`$P$ ist $4 cm$ von $Z$ entfernt und wird an $Z$ gespiegelt. Wie weit ist $P$ von $P'$ entfernt?`, l: R`$8 cm$`, w: R`$2\cdot 4$`, p: '2*4', min: .5 },
      { a: R`Welcher Punkt ändert bei einer Punktspiegelung seine Lage nicht?`, l: R`nur das Zentrum $Z$`, min: .5 },
    ],
    [
      { a: R`Um wie viel Grad wird eine Figur bei einer Punktspiegelung gedreht?`, l: R`um $180°$`, min: .5 },
      { a: R`$B(1|4)$ wird an $Z(3|4)$ gespiegelt. **Gib** $B'$ **an**.`, l: R`$B'(5|4)$`, w: R`$2$ nach rechts und noch einmal $2$ nach rechts`, p: 'V(2*3-1,2*4-4)', min: 1 },
      { a: R`Wie liegt eine Strecke zu ihrer Bildstrecke bei einer Punktspiegelung?`, l: 'parallel und gleich lang', min: 1 },
      { a: R`Eine Figur wird zweimal am selben Punkt $Z$ gespiegelt. Wo liegt sie dann?`, l: 'wieder an der alten Stelle', w: R`$180°+180°=360°$`, min: 1, afb: 2 },
    ],
    [
      { a: R`$P$ und $P'$ gehören zu einer Punktspiegelung. **Gib** das Zentrum $Z$ **an**.`, l: R`$Z(4|3)$`, w: R`$Z$ ist die Mitte der Strecke $\overline{PP'}$.`, p: 'V((1+7)/2,(2+4)/2)', min: 1.5, afb: 2, bild: gitter(8, 5, { P: [1, 2], "P'": [7, 4] }, [[[1, 2], [7, 4]]]) },
      { a: R`Ändert sich die Größe einer Figur bei einer Punktspiegelung?`, l: 'Nein, Längen und Winkel bleiben gleich.', min: .5 },
      { a: R`Achsenspiegelung oder Punktspiegelung: Bei welcher wird die Figur nur gedreht und nicht umgeklappt?`, l: 'bei der Punktspiegelung', min: 1 },
    ],
  ] },
] });
})();

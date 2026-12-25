/* Mathe 5 – Körper. Datenformat: README.md */
'use strict';
(() => {
// Quader im Schrägbild: Breite b, Höhe h, Tiefe t (gezeichnet), Texte unten, rechts schräg, vorn
const quader = (b, h, t, texte = {}, mehr = {}) => ({
  punkte: { A: [0, 0], B: [b, 0], C: [b + t, t], D: [t, t], E: [0, h], F: [b, h], G: [b + t, h + t], H: [t, h + t] },
  linien: ['AB', 'BC', 'CG', 'BF', 'AE', 'EF', 'FG', 'GH', 'HE'], verdeckt: ['AD', 'DC', 'DH'], texte, breit: 6.5, hoch: 4, ...mehr,
});
// Netz aus Quadraten: Liste der Felder [Spalte, Zeile], Zahlen im Feld (optional)
const netz = (felder, zahlen = {}) => {
  const namen = [...'ABCDEFGHIKLMNOPQRSTUVWXYZ'], punkte = {}, ort = {}, linien = new Set(), kreise = [], beschriftet = {};
  const name = (x, y) => { const k = `${x},${y}`; if (!ort[k]) { ort[k] = namen.shift(); punkte[ort[k]] = [x, y]; } return ort[k]; };
  for (const [x, y] of felder) { const e = [name(x, y), name(x + 1, y), name(x + 1, y + 1), name(x, y + 1)]; e.forEach((k, i) => linien.add([k, e[(i + 1) % 4]].sort().join(''))); }
  for (const [z, i] of Object.entries(zahlen)) { punkte[z] = [felder[i][0] + .5, felder[i][1] + .5]; kreise.push([z, .3]); beschriftet[z] = z; }
  return { punkte, linien: [...linien], kreise, namen: beschriftet, breit: 6, hoch: 4.2 };
};
const KREUZ = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [1, 2]];

WARMUP.thema('m5-koerper', { unterthemen: [
  { id: 'quader', name: 'Quader und Würfel', saetze: [
    [
      { a: R`Wie viele Ecken, Kanten und Flächen hat ein Quader?`, l: R`$8$ Ecken, $12$ Kanten, $6$ Flächen`, min: .5 },
      { a: R`Welche Form haben die Flächen eines Würfels?`, l: 'Es sind sechs gleich große Quadrate.', min: .5 },
      { a: R`Ein Würfel hat die Kantenlänge $5 cm$. Wie lang sind alle Kanten zusammen?`, l: R`$60 cm$`, w: R`$12\cdot 5$`, p: '12*5', min: 1 },
      { a: R`Ist jeder Würfel auch ein Quader? **Begründe**.`, l: 'Ja, denn seine sechs Flächen sind Rechtecke (Quadrate).', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viele Kanten des Quaders sind so lang wie die Kante mit $6 cm$ (sie selbst zählt mit)?`, l: 'vier', w: 'Je vier Kanten sind parallel und gleich lang.', min: 1, bild: quader(4, 2, 1.1, { AB: '$6 cm$' }) },
      { a: R`Wie viele Flächen treffen sich an einer Ecke des Würfels?`, l: 'drei', min: .5 },
      { a: R`Welcher Körper hat keine Ecken und keine Kanten?`, wahl: ['Kugel', 'Zylinder', 'Pyramide'], l: 'A: Kugel', min: .5 },
      { a: R`Alle Kanten eines Würfels sind zusammen $36 cm$ lang. Wie lang ist eine Kante?`, l: R`$3 cm$`, w: R`$36:12$`, p: '36/12', min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Körper hat zwei Kreise als Grundfläche und Deckfläche?`, l: 'der Zylinder', min: .5 },
      { a: R`Wie liegen gegenüberliegende Flächen eines Quaders zueinander?`, l: 'parallel, und sie sind gleich groß', min: .5 },
      { a: R`Aus Draht baust du einen Quader: $4 cm$ lang, $3 cm$ breit, $2 cm$ hoch. Wie viel Draht brauchst du?`, l: R`$36 cm$`, w: R`$4\cdot (4+3+2)$`, p: '4*(4+3+2)', min: 1.5, afb: 2 },
      { a: R`Welche Form hat ein Schuhkarton?`, l: 'Quader', min: .5 },
    ],
  ] },
  { id: 'netze', name: 'Netze und Schrägbilder', saetze: [
    [
      { a: R`Was ist das Netz eines Körpers?`, l: 'alle Flächen, aufgeklappt in einer Ebene', min: .5 },
      { a: R`Ist das ein Würfelnetz?`, l: 'Ja, man kann es zu einem Würfel falten.', min: 1, bild: netz(KREUZ) },
      { a: R`Aus wie vielen Quadraten besteht ein Würfelnetz?`, l: 'aus sechs', min: .5 },
      { a: R`Sechs Quadrate liegen in einer langen Reihe. Ist das ein Würfelnetz?`, l: 'Nein, beim Falten liegen Flächen übereinander.', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Netz wird zu einem Würfel gefaltet. Welche Fläche liegt gegenüber von Fläche $1$?`, l: R`Fläche $3$`, w: 'Dazwischen liegt immer eine Fläche.', min: 1, afb: 2, bild: netz(KREUZ, { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5 }) },
      { a: R`Wie zeichnet man im Schrägbild die Kanten, die man nicht sieht?`, l: 'gestrichelt', min: .5 },
      { a: R`Welche Kanten zeichnet man im Schrägbild schräg und kürzer?`, l: 'die Kanten, die nach hinten gehen', min: .5 },
      { a: R`Aus welchen Figuren besteht das Netz eines Quaders?`, l: 'aus sechs Rechtecken, je zwei sind gleich', min: .5 },
    ],
    [
      { a: R`Eine Kante nach hinten ist $4 cm$ lang. Im Schrägbild zeichnet man sie halb so lang. Wie lang wird sie?`, l: R`$2 cm$`, p: '4/2', min: .5 },
      { a: R`Ist das ein Würfelnetz?`, l: 'Nein, es sind nur fünf Quadrate.', w: 'Eine Fläche fehlt, der Würfel bleibt offen.', min: 1, bild: netz([[0, 1], [1, 1], [2, 1], [1, 0], [1, 2]]) },
      { a: R`In welchem Winkel zeichnet man im Schrägbild meist die Kanten nach hinten?`, l: R`$45°$`, w: 'schräg durch die Kästchen', min: .5 },
      { a: R`Wie viele Kanten eines Würfels sieht man im Schrägbild nicht?`, l: 'drei', w: 'Sie sind gestrichelt.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'oberflaeche', name: 'Oberflächeninhalt', saetze: [
    [
      { a: R`Was ist der Oberflächeninhalt eines Körpers?`, l: 'die Summe der Flächeninhalte aller Flächen', min: .5 },
      { a: R`Ein Würfel hat die Kantenlänge $2 cm$. **Berechne** den Oberflächeninhalt.`, l: R`$24 cm^2$`, w: R`$6\cdot 4$`, p: '6*2**2', min: 1 },
      { a: R`Eine Fläche eines Würfels ist $9 cm^2$ groß. **Berechne** den Oberflächeninhalt.`, l: R`$54 cm^2$`, w: R`$6\cdot 9$`, p: '6*9', min: .5 },
      { a: R`Der Oberflächeninhalt eines Würfels ist $600 cm^2$. Wie groß ist eine Fläche?`, l: R`$100 cm^2$`, w: R`$600:6$`, p: '600/6', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** den Oberflächeninhalt des Quaders.`, l: R`$52 cm^2$`, w: R`$2\cdot (12+8+6)$`, p: '2*(4*3+4*2+3*2)', min: 1.5, bild: quader(4, 2, 1.1, { AB: '$4 cm$', BC: '$3 cm$', AE: '$2 cm$' }) },
      { a: R`Wie viele verschieden große Flächen hat ein Quader höchstens?`, l: 'drei', w: 'Je zwei Flächen sind gleich groß.', min: .5 },
      { a: R`Du beklebst ein Paket mit Papier. Brauchst du dafür das Volumen oder den Oberflächeninhalt?`, l: 'den Oberflächeninhalt', min: .5 },
      { a: R`Jan rechnet für einen Würfel mit der Kante $3 cm$: $4\cdot 9=36 cm^2$. **Korrigiere**.`, l: R`$6\cdot 9=54 cm^2$, ein Würfel hat sechs Flächen.`, p: '6*3**2', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Quader hat drei verschiedene Flächen: $10 cm^2$, $6 cm^2$ und $4 cm^2$. **Berechne** den Oberflächeninhalt.`, l: R`$40 cm^2$`, w: R`$2\cdot (10+6+4)$`, p: '2*(10+6+4)', min: 1 },
      { a: R`Welche Einheit passt zu einem Oberflächeninhalt?`, wahl: [R`$cm$`, R`$cm^3$`, R`$cm^2$`], l: R`C: $cm^2$`, min: .5 },
      { a: R`Ein Würfel hat die Kantenlänge $10 cm$. **Berechne** den Oberflächeninhalt.`, l: R`$600 cm^2$`, w: R`$6\cdot 100$`, p: '6*10**2', min: .5 },
      { a: R`Zwei gleiche Würfel werden aneinandergeklebt. Wie viele Quadrate sieht man außen, wenn man von allen Seiten schaut?`, l: R`$10$ Quadrate`, w: R`$2\cdot 6-2$`, p: '2*6-2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'volumen', name: 'Volumen', saetze: [
    [
      { a: R`Wie berechnet man das Volumen eines Quaders?`, l: 'Länge mal Breite mal Höhe', min: .5 },
      { a: R`**Berechne** das Volumen.`, l: R`$30 cm^3$`, w: R`$5\cdot 3\cdot 2$`, p: '5*3*2', min: 1, bild: quader(4, 1.6, 1.2, { AB: '$5 cm$', BC: '$3 cm$', AE: '$2 cm$' }) },
      { a: R`Ein Würfel hat die Kantenlänge $3 cm$. **Berechne** das Volumen.`, l: R`$27 cm^3$`, w: R`$3\cdot 3\cdot 3$`, p: '3**3', min: .5 },
      { a: R`Ein Quader ist $4 cm$ lang und $2 cm$ breit. Sein Volumen ist $40 cm^3$. Wie hoch ist er?`, l: R`$5 cm$`, w: R`$40:8$`, p: '40/(4*2)', min: 1, afb: 2 },
    ],
    [
      { a: R`Was gibt das Volumen eines Körpers an?`, l: 'wie viel Raum er einnimmt', min: .5 },
      { a: R`In einer Schicht liegen $12$ Zentimeterwürfel. Es gibt $4$ Schichten. Wie groß ist das Volumen?`, l: R`$48 cm^3$`, w: R`$4\cdot 12$`, p: '4*12', min: .5 },
      { a: R`Eine Kiste ist $10 cm$ lang, $6 cm$ breit und $5 cm$ hoch. **Berechne** das Volumen.`, l: R`$300 cm^3$`, w: R`$10\cdot 5\cdot 6$`, p: '10*6*5', min: .5 },
      { a: R`Die Höhe eines Quaders wird verdoppelt. Wie ändert sich das Volumen?`, l: 'Es wird doppelt so groß.', min: 1, afb: 2 },
    ],
    [
      { a: R`Aus wie vielen kleinen Würfeln besteht ein großer Würfel mit $2$ kleinen Würfeln an jeder Kante?`, l: R`$8$ kleine Würfel`, w: R`$2\cdot 2\cdot 2$`, p: '2**3', min: 1 },
      { a: R`Ein Würfel hat das Volumen $64 cm^3$. Welche Kantenlänge hat er?`, wahl: [R`$8 cm$`, R`$4 cm$`, R`$16 cm$`], l: R`B: $4 cm$`, w: R`$4\cdot 4\cdot 4=64$`, p: 'max(loese(x**3-64,x))', min: 1 },
      { a: R`Ein Quader hat die Grundfläche $20 cm^2$ und die Höhe $7 cm$. **Berechne** das Volumen.`, l: R`$140 cm^3$`, p: '20*7', min: .5 },
      { a: R`Fynn rechnet für einen Quader mit $2 cm$, $3 cm$ und $4 cm$: $2+3+4=9$. **Korrigiere** das Volumen.`, l: R`$2\cdot 3\cdot 4=24$, also $24 cm^3$`, p: '2*3*4', min: 1, afb: 2 },
    ],
  ] },
  { id: 'einheiten', name: 'Volumeneinheiten und Liter', saetze: [
    [
      { a: R`Wie viele Kubikzentimeter ($cm^3$) sind $1 dm^3$?`, l: R`$1000 cm^3$`, w: R`$10\cdot 10\cdot 10$`, p: '10**3', min: .5 },
      { a: R`**Ergänze:** Ein Liter ist genauso viel wie ein Kubik…`, l: R`…dezimeter: $1 l=1 dm^3$`, min: .5 },
      { a: R`**Wandle** $4 dm^3$ in $cm^3$ **um**.`, l: R`$4000 cm^3$`, p: '4*1000', min: .5 },
      { a: R`Ein Aquarium ist $5 dm$ lang, $3 dm$ breit und $4 dm$ hoch. Wie viele Liter passen hinein?`, l: R`$60 l$`, w: R`$5\cdot 3\cdot 4=60$, und $1 dm^3=1 l$`, p: '5*3*4', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viele Milliliter sind ein Liter?`, l: R`$1000 ml$`, min: .5 },
      { a: R`**Wandle** $3000 ml$ in Liter **um**.`, l: R`$3 l$`, p: '3000/1000', min: .5 },
      { a: R`Wie viel passt etwa in ein Trinkglas?`, wahl: [R`$200 ml$`, R`$200 l$`, R`$200 cm$`], l: R`A: $200 ml$`, min: .5 },
      { a: R`Eine Flasche enthält $1 l$ Saft. Wie viele Gläser mit $200 ml$ kann man damit füllen?`, l: R`$5$ Gläser`, w: R`$1000:200$`, p: '1000/200', min: 1, afb: 2 },
    ],
    [
      { a: R`Mit welcher Zahl rechnet man von einer Volumeneinheit zur nächstkleineren um?`, l: R`mit $1000$`, w: R`z. B. $1 cm^3=1000 mm^3$`, min: .5 },
      { a: R`Wie viele Liter passen in $1 m^3$?`, l: R`$1000 l$`, w: R`$1 m^3=1000 dm^3$`, p: '10**3', min: .5 },
      { a: R`**Wandle** $7000 cm^3$ in $dm^3$ **um**.`, l: R`$7 dm^3$`, p: '7000/1000', min: .5 },
      { a: R`Mara schreibt: $2 dm^3=200 cm^3$. **Korrigiere**.`, l: R`$2 dm^3=2000 cm^3$`, w: R`$1 dm^3=1000 cm^3$`, p: '2*1000', min: 1, afb: 2 },
    ],
  ] },
] });
})();

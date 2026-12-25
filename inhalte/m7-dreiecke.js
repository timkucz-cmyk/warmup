/* Mathe 7 – Dreiecke und Kongruenz. Datenformat: README.md */
'use strict';
(() => {
const abstand = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const E = { A: [0, 0], B: [6, 0], C: [2, 4] };                 // spitzwinkliges Musterdreieck
const drei = (mehr, punkte = {}) => ({ punkte: { ...E, ...punkte }, flaeche: 'ABC', ecken: 'ABC', ...mehr });
// Umkreismittelpunkt U(3|1), Radius Wurzel 10
const U = [3, 1];
const [a, b, c] = [abstand(E.B, E.C), abstand(E.A, E.C), abstand(E.A, E.B)];
// Inkreismittelpunkt I, Radius = y-Wert
const I = [(b * E.B[0] + c * E.C[0]) / (a + b + c), c * E.C[1] / (a + b + c)];
const HA = [3, 3];                                             // Fußpunkt der Höhe von A auf BC

WARMUP.thema('m7-dreiecke', { unterthemen: [
  { id: 'arten', name: 'Dreiecksarten', saetze: [
    [
      { a: R`Ein Dreieck hat die Winkel $30°$, $110°$ und $40°$. Ist es spitz-, recht- oder stumpfwinklig?`, l: R`stumpfwinklig, denn $110°>90°$`, min: .5 },
      { a: R`Wie heißt ein Dreieck mit drei gleich langen Seiten?`, l: 'gleichseitig', min: .5 },
      { a: R`Ein gleichschenkliges Dreieck hat die Basis $4 cm$ und den Umfang $18 cm$. Wie lang ist ein Schenkel?`, l: R`$7 cm$`, w: R`$(18 cm-4 cm):2$`, p: '(18-4)/2', min: 1 },
      { a: R`Ist jedes gleichseitige Dreieck auch gleichschenklig? **Begründe** kurz.`, l: 'Ja, es hat sogar drei gleich lange Seiten.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** die Dreiecksart nach den Seiten und nach den Winkeln.`, l: 'gleichschenklig und rechtwinklig', min: 1,
        bild: { punkte: { C: [0, 0], A: [3, 0], B: [0, 3] }, flaeche: 'CAB', ecken: 'ABC', rechts: ['ACB'], texte: { CA: '$3 cm$', CB: '$3 cm$' } } },
      { a: R`Wie viele Symmetrieachsen hat ein gleichseitiges Dreieck?`, l: R`$3$`, min: .5 },
      { a: R`Ein Dreieck hat die Winkel $50°$ und $60°$. Ist es spitz-, recht- oder stumpfwinklig?`, l: R`spitzwinklig`, w: R`dritter Winkel $70°$`, min: 1 },
      { a: R`Welche Seite liegt im Dreieck $ABC$ gegenüber von $B$?`, l: R`die Seite $b$`, min: .5 },
    ],
    [
      { a: R`Welches Dreieck gibt es **nicht**?`, wahl: ['stumpfwinklig und gleichschenklig', 'rechtwinklig und gleichseitig', 'spitzwinklig und gleichschenklig'], l: 'B: rechtwinklig und gleichseitig', w: R`gleichseitig: alle Winkel $60°$`, min: 1 },
      { a: R`Ein Dreieck hat die Seiten $5 cm$, $8 cm$ und $5 cm$. **Nenne** die Dreiecksart nach den Seiten.`, l: 'gleichschenklig', min: .5 },
      { a: R`Welcher Winkel ist im Dreieck $ABC$ von den Seiten $a$ und $b$ eingeschlossen?`, l: R`$\gamma$`, min: .5 },
      { a: R`Gibt es ein Dreieck mit den Seiten $3 cm$, $4 cm$ und $9 cm$? **Begründe** kurz.`, l: R`Nein, $3 cm+4 cm$ ist kürzer als $9 cm$.`, p: '3+4>9', min: 1, afb: 2 },
    ],
  ] },
  { id: 'umkreis', name: 'Mittelsenkrechte und Umkreis', saetze: [
    [
      { a: R`$U$ ist der Umkreismittelpunkt, und $UA$ ist $5 cm$ lang. Wie lang ist $UC$?`, l: R`$5 cm$`, w: 'alle Ecken gleich weit entfernt', p: '5', min: .5,
        bild: drei({ kreise: [['U', Math.sqrt(10)]], dots: 'U', linien: ['UA', 'UC'], namen: { U: '$U$' }, hoch: 6.6 }, { U }) },
      { a: R`Welche drei besonderen Linien schneiden sich im Umkreismittelpunkt?`, l: 'die Mittelsenkrechten', min: .5 },
      { a: R`Ein Punkt $P$ liegt auf der Mittelsenkrechten von $AB$. Was gilt für $PA$ und $PB$?`, l: R`Sie sind gleich lang: $PA=PB$`, min: .5 },
      { a: R`Drei Orte sollen gleich weit von einem Funkmast entfernt sein. Wo steht der Mast?`, l: 'im Umkreismittelpunkt des Dreiecks aus den drei Orten', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie liegt die Mittelsenkrechte zur Strecke $AB$? **Nenne** zwei Eigenschaften.`, l: R`Sie geht durch die Mitte von $AB$ und ist senkrecht zu $AB$.`, min: .5 },
      { a: R`$P$ liegt auf der Mittelsenkrechten von $AB$, und $PA$ ist $6,5 cm$ lang. Wie lang ist $PB$?`, l: R`$6,5 cm$`, p: '6.5', min: .5 },
      { a: R`Wie viele Mittelsenkrechten musst du mindestens zeichnen, um den Umkreismittelpunkt zu finden?`, l: R`$2$, die dritte geht durch denselben Punkt.`, min: .5 },
      { a: R`Wo liegt der Umkreismittelpunkt bei einem rechtwinkligen Dreieck?`, wahl: ['in der Mitte der längsten Seite', 'im Dreieck', 'beim rechten Winkel'], l: 'A: in der Mitte der längsten Seite', w: 'Satz des Thales', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'inkreis', name: 'Winkelhalbierende und Inkreis', saetze: [
    [
      { a: R`$I$ ist der Inkreismittelpunkt. Welche besonderen Linien sind gestrichelt?`, l: 'die Winkelhalbierenden', min: .5,
        bild: drei({ kreise: [['I', I[1]]], dots: 'I', verdeckt: ['IA', 'IB', 'IC'] }, { I }) },
      { a: R`$\alpha$ ist $64°$ groß. Wie groß sind die Teilwinkel, wenn die Winkelhalbierende gezeichnet ist?`, l: R`je $32°$`, p: '64/2', min: .5 },
      { a: R`**Ergänze:** Jeder Punkt der Winkelhalbierenden hat von beiden Schenkeln …`, l: '… denselben Abstand.', min: .5 },
      { a: R`In einem dreieckigen Garten soll ein möglichst großes rundes Beet liegen. Wo ist sein Mittelpunkt?`, l: 'im Schnittpunkt der Winkelhalbierenden (Inkreis)', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Inkreismittelpunkt ist von der Seite $a$ genau $2 cm$ entfernt. Wie weit ist er von $b$ entfernt?`, l: R`$2 cm$`, w: 'Radius des Inkreises', p: '2', min: .5 },
      { a: R`Eine Winkelhalbierende teilt $\beta$ in zwei Winkel von je $27°$. Wie groß ist $\beta$?`, l: R`$\beta=54°$`, p: '2*27', min: .5 },
      { a: R`Berührt der Inkreis die Ecken oder die Seiten des Dreiecks?`, l: 'die Seiten', min: .5 },
      { a: R`Ein Dreieck hat $\alpha=80°$ und $\beta=60°$. Unter welchem Winkel trifft die Winkelhalbierende von $\gamma$ auf die Seite $a$ bei $C$?`, l: R`$20°$`, w: R`$\gamma=40°$, davon die Hälfte`, p: '(180-80-60)/2', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'hoehen', name: 'Höhen und Seitenhalbierende', saetze: [
    [
      { a: R`Welche besondere Linie ist rot eingezeichnet?`, l: R`die Höhe auf die Seite $a$ ($h_a$)`, w: R`von $A$ aus senkrecht auf $BC$`, min: .5,
        bild: drei({ rot: ['AH'], rechts: ['AHB'] }, { H: HA }) },
      { a: R`Wie heißt der Schnittpunkt der Seitenhalbierenden?`, l: 'Schwerpunkt', min: .5 },
      { a: R`Die Seite $c$ ist $9 cm$ lang. In welche Teilstrecken zerlegt sie die Seitenhalbierende von $C$ aus?`, l: R`je $4,5 cm$`, p: '9/2', min: .5 },
      { a: R`Wo schneiden sich die Höhen eines rechtwinkligen Dreiecks?`, l: 'in der Ecke mit dem rechten Winkel', w: 'Zwei Seiten sind selbst Höhen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche besondere Linie ist rot eingezeichnet? $M$ ist die Mitte von $AB$.`, l: R`die Seitenhalbierende von $c$ ($s_c$)`, min: .5,
        bild: drei({ rot: ['CM'], dots: 'M', namen: { M: '$M$' } }, { M: [3, 0] }) },
      { a: R`**Ergänze:** Eine Höhe geht durch eine Ecke und ist … zur gegenüberliegenden Seite.`, l: 'senkrecht', min: .5 },
      { a: R`In welchem Verhältnis teilt der Schwerpunkt jede Seitenhalbierende?`, l: R`$2:1$, das längere Stück liegt an der Ecke.`, min: .5 },
      { a: R`Eine Seitenhalbierende ist $12 cm$ lang. Wie weit ist der Schwerpunkt von der Ecke entfernt?`, l: R`$8 cm$`, w: R`$\frac{2}{3}$ von $12 cm$`, p: '12*2/3', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Linie muss **nicht** durch eine Ecke gehen?`, wahl: ['Höhe', 'Seitenhalbierende', 'Mittelsenkrechte'], l: 'C: Mittelsenkrechte', min: 1 },
      { a: R`Bei welcher Dreiecksart liegen zwei Höhen außerhalb des Dreiecks?`, l: 'beim stumpfwinkligen Dreieck', min: .5 },
      { a: R`Auf welcher Linie kann man ein Dreieck aus Pappe balancieren: auf einer Höhe oder einer Seitenhalbierenden?`, l: 'auf einer Seitenhalbierenden, sie geht durch den Schwerpunkt', min: 1 },
      { a: R`In welchem Dreieck sind Höhen, Seitenhalbierende und Winkelhalbierende dieselben Linien?`, l: 'im gleichseitigen Dreieck', min: 1, afb: 2 },
    ],
  ] },
  { id: 'kongruenz', name: 'Kongruenzsätze', saetze: [
    [
      { a: R`Was bedeutet „kongruent“?`, l: 'deckungsgleich: gleiche Form und gleiche Größe', min: .5 },
      { a: R`**Nenne** die vier Kongruenzsätze in Kurzform.`, l: 'SSS, SWS, WSW, SsW', min: 1 },
      { a: R`Gegeben sind $a=5 cm$, $b=7 cm$ und $\gamma=40°$. Welcher Kongruenzsatz passt?`, l: 'SWS', w: R`$\gamma$ liegt zwischen $a$ und $b$.`, min: .5 },
      { a: R`Sind zwei Dreiecke mit den Winkeln $50°$, $60°$ und $70°$ immer kongruent? **Begründe** kurz.`, l: 'Nein, sie können verschieden groß sein.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Kongruenzsatz passt zu den gegebenen Stücken?`, l: 'WSW', w: R`$c$ liegt zwischen $\alpha$ und $\beta$.`, min: .5,
        bild: (() => { const g = Math.PI / 180, l = 6 * Math.sin(40 * g) / Math.sin(100 * g); return { punkte: { A: [0, 0], B: [6, 0], C: [l * Math.cos(60 * g), l * Math.sin(60 * g)] }, flaeche: 'ABC', ecken: 'ABC', winkel: { BAC: '$60°$', CBA: '$40°$' }, texte: { AB: '$6 cm$' } }; })() },
      { a: R`Gegeben sind $a=4 cm$, $b=5 cm$ und $c=6 cm$. Welcher Kongruenzsatz passt?`, l: 'SSS', min: .5 },
      { a: R`Zwei Dreiecke sind kongruent. Eines hat den Umfang $17 cm$. **Gib** den Umfang des anderen **an**.`, l: R`$17 cm$`, p: '17', min: .5 },
      { a: R`Gegeben sind $b=6 cm$, $c=8 cm$ und $\gamma=70°$. Welcher Kongruenzsatz passt? **Begründe** kurz.`, l: R`SsW, denn $\gamma$ liegt der längeren Seite $c$ gegenüber.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Angaben legen ein Dreieck **nicht** eindeutig fest?`, wahl: ['drei Seiten', 'drei Winkel', 'zwei Seiten und der eingeschlossene Winkel'], l: 'B: drei Winkel', min: 1 },
      { a: R`Wofür steht das große S im Kongruenzsatz SsW?`, l: 'für die längere der beiden Seiten', w: 'Ihr liegt der Winkel gegenüber.', min: .5 },
      { a: R`Gegeben sind $c=7 cm$, $\alpha=30°$ und $\beta=80°$. Welcher Kongruenzsatz passt?`, l: 'WSW', min: .5 },
      { a: R`Mit $a=2 cm$, $b=3 cm$ und $c=6 cm$ will Oskar ein Dreieck zeichnen. Was passiert?`, l: R`Es gibt kein Dreieck, denn $2+3<6$.`, p: "'2+3<6'", min: 1, afb: 2 },
    ],
    [
      { a: R`Gegeben sind $b=5 cm$, $c=4 cm$ und $\alpha=65°$. Welcher Kongruenzsatz passt?`, l: 'SWS', w: R`$\alpha$ liegt zwischen $b$ und $c$.`, min: .5 },
      { a: R`Was zeichnest du zuerst, wenn $c$, $\alpha$ und $\beta$ gegeben sind?`, l: R`die Seite $c$, dann an ihren Enden die Winkel`, min: .5 },
      { a: R`Die Dreiecke $ABC$ und $DEF$ sind kongruent (gleiche Reihenfolge der Ecken). Welche Seite ist so lang wie $BC$?`, l: R`$EF$`, min: 1 },
      { a: R`Zwei rechtwinklige Dreiecke haben beide die Seitenlängen $3 cm$ und $4 cm$ am rechten Winkel. Sind sie kongruent?`, l: 'Ja, nach SWS mit dem rechten Winkel dazwischen.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

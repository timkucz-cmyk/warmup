/* Mathe 6 – Basal: je Satz vier Themen aus Klasse 5. Datenformat: README.md */
'use strict';
(() => {
const rechteck = (b, h, texte) => ({ punkte: { A: [0, 0], B: [b, 0], C: [b, h], D: [0, h] }, flaeche: 'ABCD', texte, hoch: 3.6 });
WARMUP.thema('m6-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Kopfrechnen', a: R`**Berechne** $7\cdot 8$.`, l: R`$56$`, p: '7*8', min: .5 },
      { t: 'Runden', a: R`**Runde** $3482$ auf Hunderter.`, l: R`$\approx 3500$`, w: R`Zehner $8$, also aufrunden`, p: 'runde(3482,-2)', min: .5 },
      { t: 'Flächen', a: R`**Berechne** den Flächeninhalt des Rechtecks.`, l: R`$28 cm^2$`, w: R`$7\cdot 4$`, p: '7*4', min: .5, bild: rechteck(7, 4, { AB: '$7 cm$', BC: '$4 cm$' }) },
      { t: 'Einheiten', a: R`**Wandle** $5 m$ in Zentimeter **um**.`, l: R`$500 cm$`, w: R`$1 m=100 cm$`, p: '5*100', min: .5 },
    ],
    [
      { t: 'Rechenregeln', a: R`**Berechne** $6+4\cdot 5$.`, l: R`$26$`, w: 'Punkt vor Strich', p: '6+4*5', min: .5 },
      { t: 'Koordinaten', a: R`**Gib** die Koordinaten von $P$ **an**.`, l: R`$P(5|3)$`, w: 'erst nach rechts, dann nach oben', p: 'V(5,3)', min: .5, bild: { graph: { x: [0, 7], y: [0, 5], punkte: { P: [5, 3] } } } },
      { t: 'Körper', a: R`Wie viele Ecken hat ein Würfel?`, l: R`$8$ Ecken`, p: '8', min: .5 },
      { t: 'Zeit', a: R`Wie viele Minuten sind $2$ Stunden und $10$ Minuten?`, l: R`$130 min$`, w: R`$2\cdot 60+10$`, p: '2*60+10', min: .5 },
    ],
    [
      { t: 'Subtrahieren', a: R`**Berechne** $403-58$.`, l: R`$345$`, w: R`$403-60+2$`, p: '403-58', min: 1 },
      { t: 'Umfang', a: R`Ein Quadrat hat die Seitenlänge $6 cm$. **Berechne** den Umfang.`, l: R`$24 cm$`, w: R`$4\cdot 6$`, p: '4*6', min: .5 },
      { t: 'Geraden', a: R`Zwei Geraden in einer Ebene schneiden sich nie. Wie liegen sie zueinander?`, l: 'parallel', min: .5 },
      { t: 'Diagramme', a: R`Wie viele Kinder kommen **nicht** mit dem Rad?`, l: R`$10$ Kinder`, w: R`$6+4$`, p: '6+4', min: 1, bild: { saeulen: { werte: { Rad: 12, Bus: 6, 'zu Fuß': 4 }, schritt: 2, ny: 'Anzahl der Kinder' } } },
    ],
    [
      { t: 'Dividieren', a: R`**Berechne** $96:4$.`, l: R`$24$`, w: R`$80:4+16:4$`, p: '96/4', min: .5 },
      { t: 'Stellenwert', a: R`Welche Ziffer steht in $72\,305$ an der Tausenderstelle?`, l: R`$2$`, p: '2', min: .5 },
      { t: 'Symmetrie', a: R`Wie viele Symmetrieachsen hat ein Quadrat?`, l: R`$4$`, w: 'zwei Diagonalen, zwei Mittellinien', min: .5, bild: rechteck(4, 4, {}) },
      { t: 'Volumen', a: R`Ein Quader ist $4 cm$ lang, $3 cm$ breit und $5 cm$ hoch. **Berechne** das Volumen.`, l: R`$60 cm^3$`, w: R`$4\cdot 3\cdot 5$`, p: '4*3*5', min: 1 },
    ],
    [
      { t: 'Überschlag', a: R`Welches Ergebnis passt zu $39\cdot 21$?`, wahl: [R`$819$`, R`$8190$`, R`$81$`], l: R`A: $819$`, w: R`$40\cdot 20=800$`, p: '39*21', min: 1 },
      { t: 'Rechenregeln', a: R`**Berechne** $(12-5)\cdot 3$.`, l: R`$21$`, w: 'zuerst die Klammer', p: '(12-5)*3', min: .5 },
      { t: 'Flächeneinheiten', a: R`Wie viele Quadratzentimeter sind $1 dm^2$?`, l: R`$100 cm^2$`, w: R`$10\cdot 10$`, p: '10*10', min: .5 },
      { t: 'Vielecke', a: R`Wie heißt ein Viereck mit vier rechten Winkeln und vier gleich langen Seiten?`, l: 'Quadrat', min: .5 },
    ],
    [
      { t: 'Kopfrechnen', a: R`**Berechne** $25\cdot 12$.`, l: R`$300$`, w: R`$25\cdot 4\cdot 3$`, p: '25*12', min: 1 },
      { t: 'Zahlengerade', a: R`**Lies** die Zahl $A$ **ab**.`, l: R`$140$`, w: R`Ein Schritt ist $20$.`, p: '140', min: 1, bild: { strahl: { von: 0, bis: 200, schritt: 100, teil: 5, marken: { A: 140 } } } },
      { t: 'Massen', a: R`**Wandle** $4 kg$ in Gramm **um**.`, l: R`$4000 g$`, p: '4*1000', min: .5 },
      { t: 'Umfang', a: R`Ein Rechteck ist $9 cm$ lang und $2 cm$ breit. Milo rechnet als Umfang $9+2=11$. **Korrigiere**.`, l: R`$22 cm$`, w: R`$2\cdot(9+2)$`, p: '2*(9+2)', min: 1, afb: 2 },
    ],
    [
      { t: 'Addieren', a: R`**Berechne** geschickt: $37+48+63$`, l: R`$148$`, w: R`$37+63=100$`, p: '37+48+63', min: .5 },
      { t: 'Maßstab', a: R`Eine Karte hat den Maßstab $1:1000$. Wie viele Meter sind $3 cm$ auf der Karte?`, l: R`$30 m$`, w: R`$3000 cm=30 m$`, p: '3*1000/100', min: 1 },
      { t: 'Körper', a: R`Welcher Körper hat dieses Netz?`, l: 'Würfel', w: 'sechs gleich große Quadrate', min: .5,
        bild: { punkte: { A: [1, 0], B: [2, 0], C: [2, 1], D: [4, 1], E: [4, 2], F: [2, 2], G: [2, 3], H: [1, 3], I: [1, 2], J: [0, 2], K: [0, 1], L: [1, 1], M: [3, 1], N: [3, 2] }, flaeche: 'ABCDEFGHIJKL', linien: ['LC', 'CF', 'FI', 'IL', 'MN'] } },
      { t: 'Zeit', a: R`Der Unterricht beginnt um $7{:}50$ Uhr und dauert $45 min$. Wann endet er?`, l: R`um $8{:}35$ Uhr`, w: R`$10 min$ bis $8$ Uhr, dann $35 min$`, min: 1 },
    ],
    [
      { t: 'Dividieren', a: R`**Berechne** $50:7$ mit Rest.`, l: R`$7$ Rest $1$`, w: R`$7\cdot 7=49$`, p: '(50//7,50%7)', min: .5 },
      { t: 'Flächen', a: R`Ein Rechteck hat den Flächeninhalt $40 cm^2$ und ist $8 cm$ lang. Wie breit ist es?`, l: R`$5 cm$`, w: R`$40:8$`, p: '40/8', min: 1 },
      { t: 'Geraden', a: R`Welche Lage haben die Geraden $g$ und $h$ zueinander?`, l: 'orthogonal (senkrecht)', min: .5,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [2.5, -1.5], D: [2.5, 2.5], S: [2.5, 0] }, linien: ['AB', 'CD'], rechts: [['B', 'S', 'D']], namen: { B: '$g$', D: '$h$' }, drehen: 15, hoch: 4.2 } },
      { t: 'Volumen', a: R`Wie viele Milliliter sind $2 l$?`, l: R`$2000 ml$`, p: "'2000 ml'", min: .5 },
    ],
    [
      { t: 'Große Zahlen', a: R`**Schreibe** als Zahl: drei Millionen fünfzigtausend`, l: R`$3\,050\,000$`, p: "'3\\\\,050\\\\,000'", min: 1 },
      { t: 'Rechenregeln', a: R`**Berechne** $30-18:6$.`, l: R`$27$`, w: R`$30-3$`, p: '30-18/6', min: .5 },
      { t: 'Symmetrie', a: R`Eine Figur sieht nach einer halben Drehung ($180°$) wieder gleich aus. Wie heißt diese Symmetrie?`, l: 'Punktsymmetrie', min: .5 },
      { t: 'Flächen', a: R`**Berechne** den Flächeninhalt der Figur.`, l: R`$14 cm^2$`, w: R`$5\cdot 2+2\cdot 2$`, p: '5*2+2*(4-2)', min: 1.5,
        bild: { punkte: { A: [0, 0], B: [5, 0], C: [5, 2], D: [2, 2], E: [2, 4], F: [0, 4] }, flaeche: 'ABCDEF', texte: { AB: '$5 cm$', BC: '$2 cm$', EF: '$2 cm$', FA: '$4 cm$' } } },
    ],
    [
      { t: 'Kopfrechnen', a: R`**Berechne** $9\cdot 14$.`, l: R`$126$`, w: R`$90+36$`, p: '9*14', min: .5 },
      { t: 'Geld', a: R`$3$ Karten kosten zusammen $24 €$. Wie viel kosten $5$ Karten?`, l: R`$40 €$`, w: R`$24:3=8$, $5\cdot 8=40$`, p: '24/3*5', min: 1 },
      { t: 'Körper', a: R`Ein Würfel hat die Kantenlänge $2 cm$. **Berechne** den Oberflächeninhalt.`, l: R`$24 cm^2$`, w: R`$6\cdot 2\cdot 2$`, p: '6*2*2', min: 1 },
      { t: 'Vielecke', a: R`Wie heißt das Viereck? Gegenüberliegende Seiten sind parallel.`, l: 'Parallelogramm', min: .5, bild: { punkte: { A: [0, 0], B: [5, 0], C: [6.5, 2.6], D: [1.5, 2.6] }, flaeche: 'ABCD', hoch: 3.4 } },
    ],
    [
      { t: 'Runden', a: R`Lia rundet $4449$ auf Tausender und schreibt $5000$. **Korrigiere**.`, l: R`$\approx 4000$`, w: R`Hunderter $4$, also abrunden`, p: 'runde(4449,-3)', min: 1, afb: 2 },
      { t: 'Subtrahieren', a: R`**Ergänze**: $360+\square=1000$`, l: R`$640$`, p: '1000-360', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $2500 m$ in Kilometer **um**.`, l: R`$2,5 km$`, w: R`$2 km$ und $500 m$`, p: '2500/1000', min: .5 },
      { t: 'Achsenspiegelung', a: R`Ein Punkt ist $4 cm$ von der Spiegelachse entfernt. Wie weit ist er von seinem Bildpunkt entfernt?`, l: R`$8 cm$`, w: R`$2\cdot 4$`, p: '2*4', min: 1 },
    ],
    [
      { t: 'Multiplizieren', a: R`**Berechne** $30\cdot 400$.`, l: R`$12\,000$`, w: R`$3\cdot 4=12$, drei Nullen`, p: "'12\\\\,000'", min: .5 },
      { t: 'Volumen', a: R`Aus wie vielen kleinen Würfeln besteht ein Quader mit $3$ Schichten zu je $8$ Würfeln?`, l: R`$24$`, w: R`$3\cdot 8$`, p: '3*8', min: .5 },
      { t: 'Koordinaten', a: R`$A$, $B$ und $C$ sind Ecken eines Rechtecks. **Gib** die vierte Ecke $D$ **an**.`, l: R`$D(1|4)$`, w: R`über $A$, neben $C$`, p: 'V(1,4)', min: 1, afb: 2, bild: { graph: { x: [0, 7], y: [0, 5], linien: [[[1, 1], [6, 1], [6, 4]]], punkte: { A: [1, 1], B: [6, 1], C: [6, 4] } } } },
      { t: 'Flächeneinheiten', a: R`Welche Einheit passt zur Fläche eines Klassenzimmers?`, wahl: [R`$\text{cm}^2$`, R`$\text{km}^2$`, R`$\text{m}^2$`], l: R`C: $\text{m}^2$`, w: R`etwa $60 m^2$`, min: .5 },
    ],
  ] },
] });
})();

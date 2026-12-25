/* Mathe 5 – Flächen und Größen. Datenformat: README.md */
'use strict';
(() => {
// Rechteck a mal b, Beschriftung unten und rechts
const rechteck = (a, b, ta, tb) => ({ punkte: { A: [0, 0], B: [a, 0], C: [a, b], D: [0, b] }, flaeche: 'ABCD', texte: { AB: ta, BC: tb }, breit: 6, hoch: 3.4 });
// L-Figur: unten a, links h, oben c, rechts k
const winkel = (a, h, c, k, texte) => ({ punkte: { A: [0, 0], B: [a, 0], C: [a, k], D: [c, k], E: [c, h], F: [0, h] }, flaeche: 'ABCDEF', texte, breit: 6, hoch: 4 });

WARMUP.thema('m5-flaechen', { unterthemen: [
  { id: 'groessen', name: 'Längen, Massen, Zeit, Geld', saetze: [
    [
      { a: R`**Ergänze:** $1 km=\_\_\,\text{m}$ und $1 m=\_\_\,\text{cm}$`, l: R`$1000 m$ und $100 cm$`, p: '(1000, 100)', min: .5 },
      { a: R`**Wandle** $4 kg$ in Gramm **um**.`, l: R`$4000 g$`, p: '4*1000', min: .5 },
      { a: R`**Wandle** $3 h$ in Minuten **um**.`, l: R`$180 min$`, w: R`$3\cdot 60$`, p: '3*60', min: .5 },
      { a: R`Ein Film beginnt um 17:40 Uhr und dauert $90$ Minuten. Wann ist er zu Ende?`, l: 'um 19:10 Uhr', w: '17:40 Uhr, 18:40 Uhr, 19:10 Uhr', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Einheit passt? Ein Apfel hat die Masse $150$ …`, wahl: ['Kilogramm', 'Milligramm', 'Gramm'], l: 'C: Gramm', min: .5 },
      { a: R`**Wandle** $70 mm$ in Zentimeter **um**.`, l: R`$7 cm$`, w: R`$1 cm=10 mm$`, p: '70/10', min: .5 },
      { a: R`Du kaufst für $13,50 €$ ein und bezahlst mit $20 €$. Wie viel Geld bekommst du zurück?`, l: R`$6,50 €$`, p: '20-13.5', min: 1 },
      { a: R`**Ordne** von kurz nach lang: $2 m$, $150 cm$, $30 dm$.`, l: R`$150 cm$, $2 m$, $30 dm$`, w: R`$150 cm$, $200 cm$, $300 cm$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viele Kilogramm sind eine Tonne?`, l: R`$1000 kg$`, min: .5 },
      { a: R`**Schreibe** $2 m\, 35 cm$ in Zentimetern.`, l: R`$235 cm$`, p: '2*100+35', min: .5 },
      { a: R`Wie viele Sekunden hat eine Minute? Wie viele Stunden hat ein Tag?`, l: R`$60$ Sekunden, $24$ Stunden`, min: .5 },
      { a: R`Ein Heft kostet $80$ Cent. Wie viel kosten $5$ Hefte in Euro?`, l: R`$4 €$`, w: R`$5\cdot 80=400$ Cent`, p: '5*80/100', min: 1 },
    ],
    [
      { a: R`Wie hoch ist eine Tür ungefähr?`, wahl: [R`$2 m$`, R`$20 m$`, R`$20 cm$`], l: R`A: $2 m$`, min: .5 },
      { a: R`**Wandle** $5000 g$ in Kilogramm **um**.`, l: R`$5 kg$`, p: '5000/1000', min: .5 },
      { a: R`Wie viele Minuten sind es von 9:45 Uhr bis 10:20 Uhr?`, l: R`$35$ Minuten`, w: R`$15+20$`, p: '(10*60+20)-(9*60+45)', min: 1 },
      { a: R`Nils schreibt: $3 km=300 m$. **Korrigiere**.`, l: R`$3 km=3000 m$`, w: R`$1 km=1000 m$`, p: '3*1000', min: 1, afb: 2 },
    ],
  ] },
  { id: 'umfang', name: 'Umfang', saetze: [
    [
      { a: R`Was ist der Umfang einer Figur?`, l: 'die Länge einmal außen herum', min: .5 },
      { a: R`**Berechne** den Umfang des Rechtecks.`, l: R`$22 cm$`, w: R`$2\cdot 7+2\cdot 4$`, p: '2*7+2*4', min: 1, bild: rechteck(7, 4, '$7 cm$', '$4 cm$') },
      { a: R`Ein Quadrat hat die Seite $6 cm$. **Berechne** den Umfang.`, l: R`$24 cm$`, w: R`$4\cdot 6$`, p: '4*6', min: .5 },
      { a: R`Ein Quadrat hat den Umfang $36 cm$. Wie lang ist eine Seite?`, l: R`$9 cm$`, w: R`$36:4$`, p: '36/4', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie berechnet man den Umfang eines Rechtecks?`, l: 'alle vier Seiten addieren (2 mal Länge plus 2 mal Breite)', min: .5 },
      { a: R`Ein Rechteck ist $10 cm$ lang und $5 cm$ breit. **Berechne** den Umfang.`, l: R`$30 cm$`, w: R`$20+10$`, p: '2*10+2*5', min: .5 },
      { a: R`Ein Dreieck hat die Seiten $3 cm$, $4 cm$ und $6 cm$. **Berechne** den Umfang.`, l: R`$13 cm$`, p: '3+4+6', min: .5 },
      { a: R`Ein Beet ist $8 m$ lang und $3 m$ breit. Ida rechnet für den Zaun $8 m+3 m=11 m$. **Korrigiere**.`, l: R`Der Zaun ist $22 m$ lang.`, w: R`Es sind vier Seiten: $2\cdot 8+2\cdot 3$`, p: '2*8+2*3', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** den Umfang der Figur.`, l: R`$20 cm$`, w: R`$6+2+4+2+2+4$`, p: '6+2+(6-2)+(4-2)+2+4', min: 1.5, bild: winkel(6, 4, 2, 2, { AB: '$6 cm$', BC: '$2 cm$', EF: '$2 cm$', FA: '$4 cm$' }) },
      { a: R`Ein Rechteck hat den Umfang $20 cm$. Eine Seite ist $6 cm$ lang. Wie lang ist die andere?`, l: R`$4 cm$`, w: R`$20-12=8$, $8:2=4$`, p: '(20-2*6)/2', min: 1, afb: 2 },
      { a: R`Alle Seiten eines Quadrats werden doppelt so lang. Wie ändert sich der Umfang?`, l: 'Er wird auch doppelt so groß.', min: 1 },
    ],
  ] },
  { id: 'inhalt', name: 'Rechteck und Quadrat', saetze: [
    [
      { a: R`Wie berechnet man den Flächeninhalt eines Rechtecks?`, l: 'Länge mal Breite', min: .5 },
      { a: R`**Berechne** den Flächeninhalt.`, l: R`$40 cm^2$`, w: R`$8\cdot 5$`, p: '8*5', min: .5, bild: rechteck(8, 5, '$8 cm$', '$5 cm$') },
      { a: R`Ein Quadrat hat die Seite $7 cm$. **Berechne** den Flächeninhalt.`, l: R`$49 cm^2$`, w: R`$7\cdot 7$`, p: '7*7', min: .5 },
      { a: R`Ein Rechteck ist $30 cm^2$ groß und $6 cm$ lang. Wie breit ist es?`, l: R`$5 cm$`, w: R`$30:6$`, p: '30/6', min: 1 },
    ],
    [
      { a: R`Wie viele Kästchen hat das Rechteck?`, l: R`$24$ Kästchen`, w: R`$6\cdot 4$`, p: '6*4', min: .5, bild: { bruch: [6, 4, 24] } },
      { a: R`Umfang oder Flächeninhalt? **Ordne** zu: Zaun um den Garten, Farbe für eine Wand.`, l: 'Zaun: Umfang; Farbe: Flächeninhalt', min: 1 },
      { a: R`Ein Quadrat ist $25 cm^2$ groß. Wie lang ist eine Seite?`, l: R`$5 cm$`, w: R`$5\cdot 5=25$`, p: 'sqrt(25)', min: .5 },
      { a: R`Ein Rechteck wird doppelt so lang, die Breite bleibt gleich. Wie ändert sich der Flächeninhalt?`, l: 'Er wird doppelt so groß.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Zimmer ist $5 m$ lang und $4 m$ breit. Wie viel Teppich braucht man für den ganzen Boden?`, l: R`$20 m^2$`, p: '5*4', min: .5 },
      { a: R`Ein Rechteck hat die Seiten $3 cm$ und $9 cm$. **Berechne** Flächeninhalt und Umfang.`, l: R`$27 cm^2$ und $24 cm$`, p: '(3*9, 2*3+2*9)', min: 1 },
      { a: R`Ein Rechteck ist $2 cm$ breit und $50 mm$ lang. Yara rechnet $2\cdot 50$. **Nenne** den Fehler.`, l: R`Die Einheiten sind verschieden. Richtig: $2\cdot 5=10 cm^2$`, p: '2*50/10', min: 1, afb: 2 },
      { a: R`**Nenne** zwei verschiedene Rechtecke mit dem Flächeninhalt $12 cm^2$.`, l: R`z. B. $3 cm$ mal $4 cm$ und $2 cm$ mal $6 cm$`, min: 1 },
    ],
  ] },
  { id: 'einheiten', name: 'Flächeneinheiten', saetze: [
    [
      { a: R`Wie groß ist ein Quadrat mit der Seite $1 cm$?`, l: R`$1 cm^2$ (ein Quadratzentimeter)`, p: '1*1', min: .5 },
      { a: R`Wie viele $cm^2$ passen in $1 dm^2$?`, l: R`$100 cm^2$`, w: R`$10\cdot 10$`, p: '10*10', min: .5 },
      { a: R`**Wandle** $3 m^2$ in $dm^2$ **um**.`, l: R`$300 dm^2$`, w: R`$1 m^2=100 dm^2$`, p: '3*100', min: .5 },
      { a: R`Ole schreibt: $1 m^2=100 cm^2$. **Korrigiere**.`, l: R`$1 m^2=10000 cm^2$`, w: R`$100\cdot 100=10000$`, p: '100*100', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Einheit passt? Ein Klassenraum ist etwa $60$ … groß.`, wahl: [R`$cm^2$`, R`$m^2$`, R`$km^2$`], l: R`B: $m^2$`, min: .5 },
      { a: R`**Wandle** $500 mm^2$ in $cm^2$ **um**.`, l: R`$5 cm^2$`, w: R`$1 cm^2=100 mm^2$`, p: '500/100', min: 1 },
      { a: R`Wie viele Quadratmeter hat ein Hektar?`, l: R`$10000 m^2$`, w: R`Quadrat mit $100 m$ Seite`, min: .5 },
      { a: R`**Ordne** von klein nach groß: $1 dm^2$, $50 cm^2$, $1 m^2$.`, l: R`$50 cm^2$, $1 dm^2$, $1 m^2$`, w: R`$1 dm^2=100 cm^2$`, min: 1 },
    ],
    [
      { a: R`Mit welcher Zahl rechnet man von einer Flächeneinheit zur nächstkleineren um?`, l: R`mit $100$`, w: R`z. B. $1 dm^2=100 cm^2$`, min: .5 },
      { a: R`**Wandle** $7 cm^2$ in $mm^2$ **um**.`, l: R`$700 mm^2$`, p: '7*100', min: .5 },
      { a: R`**Wandle** $400 dm^2$ in $m^2$ **um**.`, l: R`$4 m^2$`, p: '400/100', min: .5 },
      { a: R`Ein Rechteck ist $2 m$ lang und $50 cm$ breit. **Berechne** den Flächeninhalt in $dm^2$.`, l: R`$100 dm^2$`, w: R`$20 dm\cdot 5 dm$`, p: '2*10*50/10', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'zusammen', name: 'Zusammengesetzte Figuren', saetze: [
    [
      { a: R`**Berechne** den Flächeninhalt der Figur.`, l: R`$16 cm^2$`, w: R`$6\cdot 2+2\cdot 2$`, p: '6*2+2*(4-2)', min: 1.5, bild: winkel(6, 4, 2, 2, { AB: '$6 cm$', BC: '$2 cm$', EF: '$2 cm$', FA: '$4 cm$' }) },
      { a: R`Wie kann man den Flächeninhalt einer L-Figur berechnen?`, l: 'in Rechtecke zerlegen und die Flächeninhalte addieren', w: 'oder zum Rechteck ergänzen und das fehlende Stück abziehen', min: .5 },
      { a: R`Eine Figur besteht aus zwei Quadraten mit den Seiten $3 cm$ und $4 cm$. **Berechne** den Flächeninhalt.`, l: R`$25 cm^2$`, w: R`$9+16$`, p: '3*3+4*4', min: 1 },
    ],
    [
      { a: R`Aus einem großen Rechteck wird ein kleines ausgeschnitten. Wie berechnest du den Rest?`, l: 'großer Flächeninhalt minus kleiner Flächeninhalt', min: .5 },
      { a: R`Eine Wand ist $5 m$ lang und $3 m$ hoch. Darin ist eine Tür mit $2 m^2$. Wie viel Wandfläche bleibt?`, l: R`$13 m^2$`, w: R`$15-2$`, p: '5*3-2', min: 1 },
      { a: R`Aus einem Quadrat mit der Seite $6 cm$ wird ein Quadrat mit der Seite $2 cm$ ausgeschnitten. Wie groß ist der Rest?`, l: R`$32 cm^2$`, w: R`$36-4$`, p: '6*6-2*2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Berechne** den Flächeninhalt der Figur.`, l: R`$26 cm^2$`, w: R`$7\cdot 2+3\cdot 4$`, p: '7*2+3*(6-2)', min: 1.5, bild: winkel(7, 6, 3, 2, { AB: '$7 cm$', BC: '$2 cm$', EF: '$3 cm$', FA: '$6 cm$' }) },
      { a: R`Ein Rechteck wird in zwei Teile zerschnitten und anders zusammengelegt. Ändert sich der Flächeninhalt?`, l: 'Nein, er bleibt gleich.', min: .5 },
      { a: R`Ein Rechteck wird durch eine Diagonale geteilt. Es ist $8 cm$ lang und $5 cm$ breit. Wie groß ist jedes Dreieck?`, l: R`$20 cm^2$`, w: R`die Hälfte von $40 cm^2$`, p: '8*5/2', min: 1, afb: 2 },
    ],
  ] },
] });
})();

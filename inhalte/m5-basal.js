/* Mathe 5 – Basal: je Satz vier Themen aus der Grundschule. Datenformat: README.md */
'use strict';
WARMUP.thema('m5-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Einmaleins', a: R`**Berechne** $7\cdot 8$.`, l: R`$56$`, p: '7*8', min: .5 },
      { t: 'Plus und minus', a: R`**Berechne** $65+27$.`, l: R`$92$`, p: '65+27', min: .5 },
      { t: 'Längen', a: R`Wie viele Zentimeter sind $2 m$?`, l: R`$200 cm$`, p: '2*100', min: .5 },
      { t: 'Zahlen', a: R`Welche Zahl kommt direkt nach $499$?`, l: R`$500$`, p: '499+1', min: .5 },
    ],
    [
      { t: 'Geteilt', a: R`**Berechne** $42:6$.`, l: R`$7$`, w: R`$7\cdot 6=42$`, p: '42/6', min: .5 },
      { t: 'Verdoppeln', a: R`**Verdopple** die Zahl $36$.`, l: R`$72$`, p: '2*36', min: .5 },
      { t: 'Uhrzeit', a: R`Es ist 8:15 Uhr. Wie spät ist es eine halbe Stunde später?`, l: '8:45 Uhr', w: R`eine halbe Stunde: $30$ Minuten`, min: .5 },
      { t: 'Formen', a: R`Wie heißt diese Figur?`, l: 'Rechteck', w: 'vier rechte Winkel, gegenüberliegende Seiten gleich lang', min: .5, bild: { punkte: { A: [0, 0], B: [5, 0], C: [5, 2.5], D: [0, 2.5] }, flaeche: 'ABCD' } },
    ],
    [
      { t: 'Plus und minus', a: R`**Berechne** $100-38$.`, l: R`$62$`, p: '100-38', min: .5 },
      { t: 'Geld', a: R`Ein Eis kostet $2 €$. Wie viel kosten $4$ Eis?`, l: R`$8 €$`, p: '4*2', min: .5 },
      { t: 'Stellenwert', a: R`Wie viele Zehner stecken in der Zahl $80$?`, l: R`$8$ Zehner`, p: '80/10', min: .5 },
      { t: 'Einmaleins', a: R`**Ergänze:** $9\cdot \_\_=54$`, l: R`$6$`, p: '54/9', min: .5 },
    ],
    [
      { t: 'Zahlenstrahl', a: R`Welche Zahl gehört zu $A$?`, l: R`$70$`, p: '70', min: .5, bild: { strahl: { von: 0, bis: 100, schritt: 10, zahlen: [0, 50, 100], marken: { A: 70 } } } },
      { t: 'Halbieren', a: R`**Halbiere** die Zahl $90$.`, l: R`$45$`, p: '90/2', min: .5 },
      { t: 'Massen', a: R`Wie viele Gramm sind ein Kilogramm?`, l: R`$1000 g$`, min: .5 },
      { t: 'Einmaleins', a: R`**Berechne** $6\cdot 9$.`, l: R`$54$`, p: '6*9', min: .5 },
    ],
    [
      { t: 'Zeit', a: R`Wie viele Minuten hat eine Stunde?`, l: R`$60$ Minuten`, min: .5 },
      { t: 'Plus und minus', a: R`**Berechne** $250+250$.`, l: R`$500$`, p: '250+250', min: .5 },
      { t: 'Geteilt', a: R`$24$ Kinder bilden Gruppen mit je $4$ Kindern. Wie viele Gruppen gibt es?`, l: R`$6$ Gruppen`, p: '24/4', min: .5 },
      { t: 'Vergleichen', a: R`**Setze** $<$ oder $>$ **ein**: $607$ und $670$.`, l: R`$607<670$`, min: .5 },
    ],
    [
      { t: 'Einmaleins', a: R`**Berechne** $8\cdot 30$.`, l: R`$240$`, w: R`$8\cdot 3=24$`, p: '8*30', min: .5 },
      { t: 'Körper', a: R`Welche Form hat ein Spielwürfel?`, l: 'Würfel', w: 'sechs gleich große Quadrate', min: .5 },
      { t: 'Plus und minus', a: R`**Berechne** $83-47$.`, l: R`$36$`, p: '83-47', min: .5 },
      { t: 'Diagramme', a: R`Wie viele Kinder mögen Äpfel am liebsten?`, l: R`$6$ Kinder`, p: '6', min: .5, bild: { saeulen: { werte: { Apfel: 6, Banane: 9, Kirsche: 4 }, schritt: 1, ny: 'Kinder' } } },
    ],
    [
      { t: 'Stellenwert', a: R`**Schreibe** als Zahl: $3$ Hunderter und $5$ Einer.`, l: R`$305$`, w: R`Es gibt $0$ Zehner.`, p: '3*100+5', min: .5 },
      { t: 'Geld', a: R`Du bezahlst $7 €$ mit einem $10$-Euro-Schein. Wie viel bekommst du zurück?`, l: R`$3 €$`, p: '10-7', min: .5 },
      { t: 'Rest', a: R`**Berechne** $19:4$ mit Rest.`, l: R`$4$ Rest $3$`, w: R`$4\cdot 4+3=19$`, p: '(19//4, 19%4)', min: 1 },
      { t: 'Symmetrie', a: R`Ist der Buchstabe A symmetrisch?`, l: 'Ja, man kann ihn in der Mitte falten.', min: .5 },
    ],
    [
      { t: 'Plus und minus', a: R`**Berechne** $48+36+12$.`, l: R`$96$`, w: R`zuerst $48+12=60$`, p: '48+36+12', min: 1 },
      { t: 'Längen', a: R`Wie viele Millimeter sind $3 cm$?`, l: R`$30 mm$`, p: '3*10', min: .5 },
      { t: 'Einmaleins', a: R`Welche Zahl mal $7$ ergibt $49$?`, l: R`$7$`, p: '49/7', min: .5 },
      { t: 'Muster', a: R`**Setze** die Reihe um eine Zahl **fort**: $4$, $8$, $12$, $16$, …`, l: R`$20$`, w: R`immer $+4$`, p: '16+(8-4)', min: .5 },
    ],
    [
      { t: 'Geteilt', a: R`**Berechne** $72:8$.`, l: R`$9$`, p: '72/8', min: .5 },
      { t: 'Zeit', a: R`Wie viele Tage haben zwei Wochen?`, l: R`$14$ Tage`, w: R`$2\cdot 7$`, p: '2*7', min: .5 },
      { t: 'Zahlen', a: R`**Ordne** von klein nach groß: $318$, $381$, $138$.`, l: R`$138<318<381$`, p: 'tuple(sorted([318,381,138]))', min: .5 },
      { t: 'Formen', a: R`Wie viele Ecken hat diese Figur?`, l: R`$6$ Ecken`, w: 'Sie heißt Sechseck.', p: '6', min: .5, bild: { punkte: Object.fromEntries([...'ABCDEF'].map((k, i) => [k, [2 * Math.cos(i * Math.PI / 3), 2 * Math.sin(i * Math.PI / 3)]])), flaeche: 'ABCDEF' } },
    ],
    [
      { t: 'Punkt vor Strich', a: R`**Berechne** $5+3\cdot 4$.`, l: R`$17$`, w: R`zuerst $3\cdot 4=12$`, p: '5+3*4', min: .5 },
      { t: 'Runden', a: R`**Runde** $67$ auf Zehner.`, l: R`$70$`, p: 'runde(67,-1)', min: .5 },
      { t: 'Plus und minus', a: R`**Ergänze:** $64+\_\_=100$`, l: R`$36$`, p: '100-64', min: .5 },
      { t: 'Sachaufgabe', a: R`In einem Bus sitzen $35$ Kinder. $12$ steigen aus, $5$ steigen ein. Wie viele sitzen jetzt im Bus?`, l: R`$28$ Kinder`, w: R`$35-12+5$`, p: '35-12+5', min: 1 },
    ],
    [
      { t: 'Einmaleins', a: R`**Berechne** $4\cdot 7$ und $40\cdot 7$.`, l: R`$28$ und $280$`, p: '(4*7, 40*7)', min: .5 },
      { t: 'Längen', a: R`Wie viele Meter sind ein Kilometer?`, l: R`$1000 m$`, min: .5 },
      { t: 'Schriftlich', a: R`**Berechne** schriftlich: $347+285$`, l: R`$632$`, p: '347+285', min: 1 },
      { t: 'Uhrzeit', a: R`Die Pause beginnt um 9:30 Uhr und endet um 9:50 Uhr. Wie lange dauert sie?`, l: R`$20$ Minuten`, p: '50-30', min: .5 },
    ],
    [
      { t: 'Schriftlich', a: R`**Berechne** schriftlich: $526-143$`, l: R`$383$`, w: R`Probe: $383+143=526$`, p: '526-143', min: 1 },
      { t: 'Geld', a: R`Wie viel Euro sind $350$ Cent?`, l: R`$3,50 €$`, p: '350/100', min: .5 },
      { t: 'Geteilt', a: R`**Berechne** $63:9$.`, l: R`$7$`, p: '63/9', min: .5 },
      { t: 'Verdoppeln', a: R`Ada ist $5$ Jahre alt. Ihr Bruder ist doppelt so alt. Wie alt ist er?`, l: R`$10$ Jahre`, p: '2*5', min: .5 },
    ],
  ] },
] });

/* Mathe 7 – Basal: je Satz vier Themen aus Klasse 5 und 6. Datenformat: README.md */
'use strict';
WARMUP.thema('m7-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{1}{2}+\frac{1}{3}$.`, l: R`$\frac{5}{6}$`, w: R`$\frac{3}{6}+\frac{2}{6}$`, p: 'B(1,2)+B(1,3)', min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $3,5 km$ in Meter **um**.`, l: R`$3500 m$`, p: '3.5*1000', min: .5 },
      { t: 'Flächen', a: R`**Berechne** den Flächeninhalt des Rechtecks.`, l: R`$24 cm^2$`, w: R`$6\cdot 4$`, p: '6*4', min: .5,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [6, 4], D: [0, 4] }, flaeche: 'ABCD', texte: { AB: '$6 cm$', BC: '$4 cm$' }, hoch: 3.6 } },
      { t: 'Teilbarkeit', a: R`Ist $471$ durch $3$ teilbar? **Begründe** mit der Quersumme.`, l: R`Ja, die Quersumme $12$ ist durch $3$ teilbar.`, p: '471%3==0', min: 1 },
    ],
    [
      { t: 'Dezimalzahlen', a: R`**Berechne** $4,7+2,35$.`, l: R`$7,05$`, p: '4.7+2.35', min: .5 },
      { t: 'Rechenregeln', a: R`**Berechne** $20-4\cdot 3$.`, l: R`$8$`, w: 'Punkt vor Strich', p: '20-4*3', min: .5 },
      { t: 'Brüche', a: R`Welcher Anteil der Fläche ist gefärbt? **Kürze** vollständig.`, l: R`$\frac{2}{3}$`, w: R`$\frac{8}{12}$`, p: 'B(8,12)', min: 1, bild: { bruch: [4, 3, 8] } },
      { t: 'Winkel', a: R`Wie heißt ein Winkel, der größer als $90°$ und kleiner als $180°$ ist?`, l: 'stumpfer Winkel', min: .5 },
    ],
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{3}{4}\cdot\frac{2}{5}$.`, l: R`$\frac{3}{10}$`, w: R`$\frac{6}{20}$`, p: 'B(3,4)*B(2,5)', min: 1 },
      { t: 'Körper', a: R`Ein Quader ist $5 cm$ lang, $3 cm$ breit und $2 cm$ hoch. **Berechne** das Volumen.`, l: R`$30 cm^3$`, w: R`$5\cdot 3\cdot 2$`, p: '5*3*2', min: .5 },
      { t: 'Zeit', a: R`Ein Film beginnt um $18{:}45$ Uhr und dauert $90 min$. Wann endet er?`, l: R`um $20{:}15$ Uhr`, min: 1 },
      { t: 'Zahlengerade', a: R`**Lies** die Zahl $A$ **ab**.`, l: R`$2,4$`, p: '2.4', min: .5, bild: { strahl: { von: 2, bis: 3, schritt: 1, teil: 10, marken: { A: 2.4 } } } },
    ],
    [
      { t: 'Prozente', a: R`**Schreibe** $\frac{1}{2}$ als Dezimalzahl und in Prozent.`, l: R`$0,5=50 %$`, p: 'B(1,2)', min: .5 },
      { t: 'Umfang', a: R`Ein Rechteck ist $8 cm$ lang und $5 cm$ breit. **Berechne** den Umfang.`, l: R`$26 cm$`, w: R`$2\cdot(8+5)$`, p: '2*(8+5)', min: .5 },
      { t: 'Dezimalzahlen', a: R`**Berechne** $0,6\cdot 0,4$.`, l: R`$0,24$`, p: '0.6*0.4', min: .5 },
      { t: 'Diagramme', a: R`Wie viele Kinder wurden insgesamt befragt?`, l: R`$24$ Kinder`, w: R`$10+6+8$`, p: '10+6+8', min: 1,
        bild: { saeulen: { werte: { Hund: 10, Katze: 6, Fisch: 8 }, schritt: 2, ny: 'Anzahl der Kinder' } } },
    ],
    [
      { t: 'Kopfrechnen', a: R`**Berechne** $14\cdot 6$.`, l: R`$84$`, w: R`$60+24$`, p: '14*6', min: .5 },
      { t: 'Brüche', a: R`**Berechne** $\frac{3}{5}$ von $40 €$.`, l: R`$24 €$`, w: R`$40 €:5=8 €$`, p: '40*3/5', min: 1 },
      { t: 'Koordinaten', a: R`**Gib** die Koordinaten von $P$ **an**.`, l: R`$P(4|2)$`, p: 'V(4,2)', min: .5, bild: { graph: { x: [0, 6], y: [0, 5], punkte: { P: [4, 2] } } } },
      { t: 'Runden', a: R`**Runde** $3,476$ auf Zehntel.`, l: R`$\approx 3,5$`, w: R`Hundertstel $7$, also aufrunden`, p: 'runde(3.476,1)', min: .5 },
    ],
    [
      { t: 'Dezimalzahlen', a: R`**Berechne** $7,2:0,8$.`, l: R`$9$`, w: R`$72:8$`, p: '7.2/0.8', min: .5 },
      { t: 'Winkel', a: R`**Schätze:** Ist der Winkel $\alpha$ etwa $45°$, $90°$ oder $135°$ groß?`, l: R`etwa $135°$`, min: .5,
        bild: { punkte: { S: [0, 0], A: [4, 0], B: [-2.4, 2.4] }, linien: ['SA', 'SB'], winkel: { ASB: '$\\alpha$' }, hoch: 3.4 } },
      { t: 'Brüche', a: R`Welcher Bruch ist größer: $\frac{3}{4}$ oder $\frac{5}{8}$?`, l: R`$\frac{3}{4}$, denn $\frac{3}{4}=\frac{6}{8}$`, p: 'max(B(3,4),B(5,8))', min: .5 },
      { t: 'Maßstab', a: R`Eine Karte hat den Maßstab $1:1000$. Wie lang sind $6 cm$ auf der Karte in Wirklichkeit?`, l: R`$60 m$`, w: R`$6000 cm$`, p: '6*1000/100', min: 1 },
    ],
    [
      { t: 'Teilbarkeit', a: R`**Nenne** alle Teiler von $18$.`, l: R`$1$; $2$; $3$; $6$; $9$; $18$`, p: 'tuple(n for n in range(1,19) if 18%n==0)', min: 1 },
      { t: 'Brüche', a: R`**Kürze** $\frac{18}{24}$ vollständig.`, l: R`$\frac{3}{4}$`, w: R`durch $6$`, p: "'\\\\frac{3}{4}'", min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $2,4 kg$ in Gramm **um**.`, l: R`$2400 g$`, p: '2.4*1000', min: .5 },
      { t: 'Symmetrie', a: R`Wie viele Symmetrieachsen hat das Rechteck?`, l: R`$2$`, w: 'Die Diagonalen sind keine.', min: .5,
        bild: { punkte: { A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3] }, flaeche: 'ABCD', hoch: 3.4 } },
    ],
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{2}{3}:\frac{4}{9}$.`, l: R`$\frac{3}{2}$`, w: R`$\frac{2}{3}\cdot\frac{9}{4}$`, p: 'B(2,3)/B(4,9)', min: 1 },
      { t: 'Überschlag', a: R`Welches Ergebnis passt zu $4,9\cdot 21$?`, wahl: [R`$10,29$`, R`$102,9$`, R`$1029$`], l: R`B: $102,9$`, w: R`$5\cdot 20=100$`, p: '4.9*21', min: 1 },
      { t: 'Flächen', a: R`Ein Quadrat hat den Flächeninhalt $49 cm^2$. Wie lang ist eine Seite?`, l: R`$7 cm$`, p: 'sqrt(49)', min: .5 },
      { t: 'Geraden', a: R`Zwei Geraden schneiden sich im rechten Winkel. Wie nennt man ihre Lage zueinander?`, l: 'orthogonal (senkrecht)', min: .5 },
    ],
    [
      { t: 'Prozente', a: R`**Schreibe** $0,08$ in Prozent.`, l: R`$8 %$`, p: '0.08', min: .5 },
      { t: 'Rechenregeln', a: R`**Berechne** $(15-7)\cdot 5+2$.`, l: R`$42$`, w: R`$8\cdot 5+2$`, p: '(15-7)*5+2', min: .5 },
      { t: 'Flächen', a: R`**Berechne** den Flächeninhalt der Figur.`, l: R`$22 cm^2$`, w: R`$6\cdot 3+2\cdot 2$`, p: '6*3+2*2', min: 1.5,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [6, 3], D: [2, 3], E: [2, 5], F: [0, 5] }, flaeche: 'ABCDEF', texte: { AB: '$6 cm$', BC: '$3 cm$', 'DE<': '$2 cm$', EF: '$2 cm$' }, hoch: 4 } },
      { t: 'Brüche', a: R`**Schreibe** $2\frac{1}{4}$ als unechten Bruch.`, l: R`$\frac{9}{4}$`, p: '2+B(1,4)', min: .5 },
    ],
    [
      { t: 'Dezimalzahlen', a: R`**Ordne** von klein nach groß: $0,5$; $0,45$; $0,405$`, l: R`$0,405<0,45<0,5$`, p: "'0,405<0,45<0,5'", min: .5 },
      { t: 'Gleichungen', a: R`Welche Zahl passt für $x$? $x+17=42$`, l: R`$x=25$`, w: R`$42-17$`, p: 'loese(x+17-42,x)', min: .5 },
      { t: 'Körper', a: R`Wie viele Ecken, Kanten und Flächen hat ein Quader?`, l: R`$8$ Ecken, $12$ Kanten, $6$ Flächen`, min: 1 },
      { t: 'Brüche', a: R`**Berechne** $\frac{5}{6}-\frac{1}{3}$.`, l: R`$\frac{1}{2}$`, w: R`$\frac{5}{6}-\frac{2}{6}$`, p: 'B(5,6)-B(1,3)', min: 1 },
    ],
    [
      { t: 'Einheiten', a: R`**Wandle** $3 m^2$ in $\text{dm}^2$ **um**.`, l: R`$300 dm^2$`, w: R`$1 m^2=100 dm^2$`, p: '3*100', min: .5 },
      { t: 'Kreis', a: R`Ein Kreis hat den Durchmesser $9 cm$. Wie groß ist der Radius?`, l: R`$4,5 cm$`, p: '9/2', min: .5 },
      { t: 'Brüche', a: R`Aus $\frac{1}{2}+\frac{1}{4}$ macht Nele $\frac{2}{6}$. **Korrigiere**.`, l: R`$\frac{3}{4}$`, w: 'erst auf denselben Nenner erweitern', p: 'B(1,2)+B(1,4)', min: 1, afb: 2 },
      { t: 'Primzahlen', a: R`**Nenne** alle Primzahlen zwischen $10$ und $20$.`, l: R`$11$; $13$; $17$; $19$`, p: 'tuple(n for n in range(10,20) if isprime(n))', min: 1 },
    ],
    [
      { t: 'Mittelwert', a: R`**Berechne** den Durchschnitt von $4$, $7$ und $10$.`, l: R`$7$`, w: R`$21:3$`, p: '(4+7+10)/3', min: .5 },
      { t: 'Kopfrechnen', a: R`**Berechne** $156:12$.`, l: R`$13$`, w: R`$120:12+36:12$`, p: '156/12', min: 1 },
      { t: 'Volumen', a: R`Wie viele Liter passen in einen Würfel mit der Kantenlänge $1 dm$?`, l: R`$1 l$`, w: R`$1 dm^3=1 l$`, min: .5 },
      { t: 'Brüche', a: R`Welche Zahl liegt bei $A$? **Gib** sie als Bruch **an**.`, l: R`$\frac{3}{4}$`, p: 'B(3,4)', min: .5, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 4, marken: { A: .75 } } } },
    ],
  ] },
] });

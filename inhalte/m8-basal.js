/* Mathe 8 – Basal: je Satz vier Themen aus Klasse 5 bis 7. Datenformat: README.md */
'use strict';
WARMUP.thema('m8-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Negative Zahlen', a: R`**Berechne** $-7+12$.`, l: R`$5$`, p: '-7+12', min: .5 },
      { t: 'Brüche', a: R`**Berechne** $\frac{1}{2}+\frac{1}{3}$.`, l: R`$\frac{5}{6}$`, w: R`$\frac{3}{6}+\frac{2}{6}$`, p: 'B(1,2)+B(1,3)', min: 1 },
      { t: 'Prozente', a: R`**Berechne** $25 %$ von $60 €$.`, l: R`$15 €$`, w: R`$60:4$`, p: '60*25/100', min: .5 },
      { t: 'Winkel', a: R`**Berechne** $\gamma$.`, l: R`$\gamma=60°$`, w: R`$180°-50°-70°$`, p: '180-50-70', min: 1,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [3.913, 4.663] }, flaeche: 'ABC', winkel: { BAC: '$50°$', ABC: '$70°$', ACB: '$\\gamma$' } } },
    ],
    [
      { t: 'Dezimalzahlen', a: R`**Berechne** $0,3\cdot 0,2$.`, l: R`$0,06$`, w: R`$3\cdot 2=6$, zwei Nachkommastellen`, p: '0.3*0.2', min: .5 },
      { t: 'Dreisatz', a: R`3 Brötchen kosten $1,80 €$. Wie viel kosten 5 Brötchen?`, l: R`$3 €$`, w: R`1 Brötchen: $0,60 €$`, p: '1.80/3*5', min: 1 },
      { t: 'Flächen', a: R`Ein Rechteck ist $24 cm^2$ groß und $6 cm$ lang. **Berechne** die Breite.`, l: R`$4 cm$`, w: R`$24:6$`, p: '24/6', min: .5 },
      { t: 'Rechenregeln', a: R`Ist $3+4\cdot 5=35$ richtig?`, l: R`Nein, Punkt vor Strich: $3+20=23$`, p: '3+4*5==35', min: .5 },
    ],
    [
      { t: 'Zahlengerade', a: R`**Lies** die Zahlen $A$ und $B$ **ab**.`, l: R`$A=-1,5$, $B=0,5$`, p: '(-1.5,0.5)', min: 1, bild: { strahl: { von: -2, bis: 2, schritt: 1, teil: 2, marken: { A: -1.5, B: 0.5 } } } },
      { t: 'Brüche', a: R`**Berechne** $\frac{2}{3}\cdot\frac{3}{5}$ und kürze.`, l: R`$\frac{2}{5}$`, w: R`$\frac{6}{15}$`, p: 'B(2,3)*B(3,5)', min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $3,5 km$ in Meter **um**.`, l: R`$3500 m$`, w: R`$1 km=1000 m$`, p: '3.5*1000', min: .5 },
      { t: 'Prozente', a: R`Wie viel Prozent sind 9 von 36?`, l: R`$25 %$`, w: R`$\frac{9}{36}=\frac{1}{4}$`, p: '9/36', min: 1 },
    ],
    [
      { t: 'Negative Zahlen', a: R`**Berechne** $(-6)\cdot(-4)$.`, l: R`$24$`, w: 'minus mal minus ergibt plus', p: '-6*(-4)', min: .5 },
      { t: 'Daten', a: R`**Bestimme** den Median von 4, 9, 2, 7, 5.`, l: R`$5$`, w: R`sortiert: 2, 4, 5, 7, 9`, p: 'median(4,9,2,7,5)', min: 1 },
      { t: 'Funktionen', a: R`Der Graph einer proportionalen Funktion geht durch $(2|6)$. **Gib** die Funktionsgleichung **an**.`, l: R`$y=3\cdot x$`, w: R`$q=6:2$`, p: '6/2*x', min: 1 },
      { t: 'Volumen', a: R`Ein Quader ist $5 cm$ lang, $2 cm$ breit und $3 cm$ hoch. **Berechne** das Volumen.`, l: R`$30 cm^3$`, w: R`$5\cdot 2\cdot 3$`, p: '5*2*3', min: .5 },
    ],
    [
      { t: 'Bruch und Prozent', a: R`**Schreibe** $\frac{3}{5}$ als Dezimalzahl und in Prozent.`, l: R`$0,6=60 %$`, w: R`$\frac{6}{10}$`, p: '3/5', min: .5 },
      { t: 'Winkel', a: R`Wie groß ist $\beta$?`, l: R`$\beta=140°$`, w: R`Nebenwinkel: $180°-40°$`, p: '180-40', min: .5,
        bild: { punkte: { A: [-4, 0], S: [0, 0], B: [4, 0], C: [2.681, 2.25], D: [-2.681, -2.25] }, linien: ['AB', 'DC'], winkel: { BSC: '$40°$', CSA: '$\\beta$' } } },
      { t: 'Rechenregeln', a: R`**Berechne** $20-2\cdot(3+4)$.`, l: R`$6$`, w: R`$20-14$`, p: '20-2*(3+4)', min: 1 },
      { t: 'Antiproportional', a: R`4 Personen brauchen für eine Arbeit 6 Stunden. Wie lange brauchen 3 Personen bei gleichem Tempo?`, l: R`8 Stunden`, w: R`$4\cdot 6=24$, $24:3=8$`, p: '4*6/3', min: 1 },
    ],
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{3}{4}:\frac{1}{2}$.`, l: R`$\frac{3}{2}$`, w: R`mit dem Kehrwert: $\frac{3}{4}\cdot\frac{2}{1}$`, p: 'B(3,4)/B(1,2)', min: 1 },
      { t: 'Prozente', a: R`Eine Hose kostet $80 €$ und wird um $20 %$ reduziert. **Berechne** den neuen Preis.`, l: R`$64 €$`, w: R`$80 €-16 €$`, p: '80-80*20/100', min: 1 },
      { t: 'Negative Zahlen', a: R`**Ordne** der Größe nach, beginne mit der kleinsten: $-2$; $1$; $-5$`, l: R`$-5<-2<1$`, p: "'-5<-2<1'", min: .5 },
      { t: 'Dreiecke', a: R`Wie heißt ein Dreieck mit genau zwei gleich langen Seiten?`, l: 'gleichschenklig', min: .5 },
    ],
    [
      { t: 'Einheiten', a: R`**Wandle** $1,5 h$ in Minuten **um**.`, l: R`$90 min$`, w: R`$60 min+30 min$`, p: '1.5*60', min: .5 },
      { t: 'Umfang', a: R`**Berechne** den Umfang der Figur (Angaben in cm).`, l: R`$20 cm$`, w: R`fehlende Seiten: $3 cm$ und $2 cm$`, p: '6+2+3+2+(6-3)+(2+2)', min: 1.5,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [6, 2], D: [3, 2], E: [3, 4], F: [0, 4] }, flaeche: 'ABCDEF', texte: { AB: '$6$', BC: '$2$', EF: '$3$', FA: '$4$' } } },
      { t: 'Dezimalzahlen', a: R`**Berechne** $4,2:0,6$.`, l: R`$7$`, w: R`$42:6$`, p: '4.2/0.6', min: .5 },
      { t: 'Teilbarkeit', a: R`Ist 234 durch 3 teilbar?`, l: R`Ja, die Quersumme ist $2+3+4=9$.`, p: '234%3==0', min: .5 },
    ],
    [
      { t: 'Funktionen', a: R`Der Graph gehört zu einer proportionalen Funktion. **Gib** die Gleichung **an**.`, l: R`$y=2\cdot x$`, w: R`1 nach rechts, 2 nach oben`, p: '2*x', min: 1, bild: { graph: { x: [0, 5], y: [0, 6], geraden: [[2, 0]] } } },
      { t: 'Negative Zahlen', a: R`**Berechne** $-9-(-4)$.`, l: R`$-5$`, w: R`$-9+4$`, p: '-9-(-4)', min: .5 },
      { t: 'Prozente', a: R`$10 %$ eines Betrags sind $7 €$. **Berechne** den ganzen Betrag.`, l: R`$70 €$`, w: R`$10\cdot 7 €$`, p: '7*100/10', min: .5 },
      { t: 'Daten', a: R`**Berechne** das arithmetische Mittel von 6, 8 und 13.`, l: R`$9$`, w: R`$27:3$`, p: '(6+8+13)/3', min: 1 },
    ],
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{2}{3}$ von $18 kg$.`, l: R`$12 kg$`, w: R`$18:3\cdot 2$`, p: 'B(2,3)*18', min: .5 },
      { t: 'Wahrscheinlichkeit', a: R`Ein Würfel wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für eine Zahl größer als 4?`, l: R`$\frac{2}{6}=\frac{1}{3}$`, w: 'günstig: 5 und 6', p: '(6-4)/6', min: 1 },
      { t: 'Winkel', a: R`Ein gleichschenkliges Dreieck hat die Basiswinkel $40°$. Wie groß ist der Winkel an der Spitze?`, l: R`$100°$`, w: R`$180°-2\cdot 40°$`, p: '180-2*40', min: 1 },
      { t: 'Runden', a: R`**Runde** $3,476$ auf eine Nachkommastelle.`, l: R`$3,5$`, w: 'Die 7 entscheidet: aufrunden.', p: 'runde(3.476,1)', min: .5 },
    ],
    [
      { t: 'Bruchvergleich', a: R`Welcher Bruch ist größer, $\frac{2}{3}$ oder $\frac{3}{5}$?`, l: R`$\frac{2}{3}$`, w: R`$\frac{10}{15}>\frac{9}{15}$`, p: 'max(B(2,3),B(3,5))', min: 1 },
      { t: 'Flächeneinheiten', a: R`**Wandle** $4 cm^2$ in $\text{mm}^2$ **um**.`, l: R`$400 mm^2$`, w: R`$1 cm^2=100 mm^2$`, p: '4*100', min: .5 },
      { t: 'Negative Zahlen', a: R`Nachts sind es $-6 °C$, mittags $5 °C$. Um wie viel Grad ist die Temperatur gestiegen?`, l: R`um $11$ Grad`, w: R`$5-(-6)$`, p: '5-(-6)', min: .5 },
      { t: 'Zinsen', a: R`$500 €$ werden ein Jahr lang mit $2 %$ verzinst. **Berechne** die Zinsen.`, l: R`$10 €$`, w: R`$1 %$ sind $5 €$`, p: '500*2/100', min: 1 },
    ],
    [
      { t: 'Rechenvorteile', a: R`**Berechne** geschickt: $25\cdot 17\cdot 4$`, l: R`$1700$`, w: R`$25\cdot 4=100$`, p: '25*17*4', min: .5 },
      { t: 'Proportionalität', a: R`Gehört die Tabelle zu einer proportionalen Funktion?`, l: R`Ja, der Quotient $y:x$ ist immer $4$.`, p: '8/2==12/3 and 12/3==20/5', min: 1, bild: { tabelle: [['$x$', '$2$', '$3$', '$5$'], ['$y$', '$8$', '$12$', '$20$']] } },
      { t: 'Brüche', a: R`**Berechne** $1-\frac{3}{8}$.`, l: R`$\frac{5}{8}$`, w: R`$\frac{8}{8}-\frac{3}{8}$`, p: '1-B(3,8)', min: .5 },
      { t: 'Winkel', a: R`Wie groß ist die Winkelsumme in jedem Viereck?`, l: R`$360°$`, w: R`zwei Dreiecke: $2\cdot 180°$`, p: '2*180', min: .5 },
    ],
    [
      { t: 'Potenzen', a: R`**Berechne** $2^4$.`, l: R`$16$`, w: R`$2\cdot 2\cdot 2\cdot 2$`, p: '2**4', min: .5 },
      { t: 'Prozente', a: R`Welche Rechnung ergibt eine Erhöhung von $50 €$ um $10 %$?`, wahl: [R`$50\cdot 0,1$`, R`$50+10$`, R`$50\cdot 1,1$`], l: R`C: $50\cdot 1,1$`, w: R`$55 €$`, p: '50*(1+10/100)', min: 1 },
      { t: 'Negative Zahlen', a: R`**Berechne** $-18:3+2$.`, l: R`$-4$`, w: R`$-6+2$`, p: '-18/3+2', min: 1 },
      { t: 'Maßstab', a: R`Auf einer Karte im Maßstab $1:1000$ ist ein Weg $6 cm$ lang. Wie lang ist er in Wirklichkeit?`, l: R`$60 m$`, w: R`$6000 cm$`, p: '6*1000/100', min: 1 },
    ],
  ] },
] });

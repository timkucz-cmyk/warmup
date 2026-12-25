/* Mathe 8 – Gleichungen und Ungleichungen. Datenformat: README.md */
'use strict';
(() => {
const rechteck = (b, h, texte) => ({ punkte: { A: [0, 0], B: [b, 0], C: [b, h], D: [0, h] }, flaeche: 'ABCD', texte });

WARMUP.thema('m8-gleichungen', { unterthemen: [
  { id: 'umformen', name: 'Äquivalenzumformungen', saetze: [
    [
      { a: R`Was ist eine Äquivalenzumformung?`, l: R`eine Umformung, bei der die Lösungsmenge gleich bleibt`, min: .5 },
      { a: R`**Löse** die Gleichung $4x+3=19$.`, l: R`$x=4$`, w: R`$4x=16$`, p: 'loese(4*x+3-19,x)', min: 1 },
      { a: R`**Löse** die Gleichung $\frac{x}{3}=-5$.`, l: R`$x=-15$`, w: R`$\cdot 3$ auf beiden Seiten`, p: 'loese(x/3+5,x)', min: .5 },
      { a: R`Ist $x=2$ eine Lösung von $7x-4=10$? **Prüfe** durch Einsetzen.`, l: R`Ja, $7\cdot 2-4=10$`, p: '7*2-4==10', min: .5 },
    ],
    [
      { a: R`Welcher Schritt führt von $5x-8=12$ zu $5x=20$?`, l: R`auf beiden Seiten 8 addieren`, min: .5 },
      { a: R`**Löse** die Gleichung $-3x=21$.`, l: R`$x=-7$`, w: R`$21:(-3)$`, p: 'loese(-3*x-21,x)', min: .5 },
      { a: R`Finn formt $2x+6=10$ um zu $x+6=5$. **Nenne** seinen Fehler.`, l: R`Er teilt die 6 nicht durch 2. Richtig: $x+3=5$`, p: "'x+3=5'", min: 1, afb: 2 },
      { a: R`**Löse** die Gleichung $9-x=4$.`, l: R`$x=5$`, p: 'loese(9-x-4,x)', min: .5 },
    ],
    [
      { a: R`Welche Umformung ist **keine** Äquivalenzumformung?`, wahl: [R`beide Seiten mit 0 multiplizieren`, R`auf beiden Seiten 7 subtrahieren`, R`beide Seiten durch $-2$ dividieren`], l: R`A: beide Seiten mit 0 multiplizieren`, w: R`Danach steht immer $0=0$ da.`, min: 1 },
      { a: R`**Löse** die Gleichung $6x-5=13$.`, l: R`$x=3$`, w: R`$6x=18$`, p: 'loese(6*x-5-13,x)', min: 1 },
      { a: R`**Löse** die Gleichung $0,5x=4$.`, l: R`$x=8$`, w: R`$\cdot 2$ auf beiden Seiten`, p: 'loese(0.5*x-4,x)', min: .5 },
      { a: R`**Gib** die Lösung von $8x=0$ **an**.`, l: R`$x=0$`, p: 'loese(8*x,x)', min: .5 },
    ],
  ] },
  { id: 'beidseitig', name: 'Klammern, x auf beiden Seiten', saetze: [
    [
      { a: R`**Löse** die Gleichung $5x+2=3x+10$.`, l: R`$x=4$`, w: R`$2x=8$`, p: 'loese(5*x+2-3*x-10,x)', min: 1 },
      { a: R`**Löse** die Gleichung $2(x+3)=14$.`, l: R`$x=4$`, w: R`$x+3=7$`, p: 'loese(2*(x+3)-14,x)', min: 1 },
      { a: R`Wie überprüft man die Lösung einer Gleichung?`, l: R`Lösung in beide Seiten der Ausgangsgleichung einsetzen und vergleichen`, min: .5 },
      { a: R`Wie viele Lösungen hat die Gleichung $x+2=x+5$?`, l: R`keine, denn $2\neq 5$`, w: R`$-x$ auf beiden Seiten`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Löse** die Gleichung $7x-4=4x+11$.`, l: R`$x=5$`, w: R`$3x=15$`, p: 'loese(7*x-4-4*x-11,x)', min: 1 },
      { a: R`**Vereinfache** zuerst, dann löse: $3x+2x-1=9$`, l: R`$x=2$`, w: R`$5x=10$`, p: 'loese(3*x+2*x-1-9,x)', min: 1 },
      { a: R`Hanna rechnet: $3(x-2)=9$, also $3x-2=9$. **Korrigiere** die zweite Gleichung.`, l: R`$3x-6=9$`, w: R`Lösung: $x=5$`, p: "'3x-6=9'", min: 1 },
    ],
    [
      { a: R`**Löse** die Gleichung $x+9=4x$.`, l: R`$x=3$`, w: R`$9=3x$`, p: 'loese(x+9-4*x,x)', min: 1 },
      { a: R`**Löse** die Gleichung $4(x-1)=2x+6$.`, l: R`$x=5$`, w: R`$4x-4=2x+6$, $2x=10$`, p: 'loese(4*(x-1)-2*x-6,x)', min: 1.5 },
      { a: R`Welche Zahlen lösen die Gleichung $2(x+1)=2x+2$?`, l: R`alle Zahlen, beide Seiten sind immer gleich`, min: 1, afb: 2 },
      { a: R`Ist $x=-1$ eine Lösung von $3x+5=1-x$?`, l: R`Ja, beide Seiten haben den Wert $2$.`, p: '3*(-1)+5==1-(-1)', min: .5 },
    ],
    [
      { a: R`Welcher erste Schritt ist bei $6x-3=2x+5$ sinnvoll?`, wahl: [R`beide Seiten durch 6 teilen`, R`auf beiden Seiten 5 addieren`, R`auf beiden Seiten $2x$ subtrahieren`], l: R`C: auf beiden Seiten $2x$ subtrahieren`, w: R`Danach steht $x$ nur noch links.`, min: 1 },
      { a: R`**Löse** die Gleichung $10-(x+3)=5$.`, l: R`$x=2$`, w: R`$7-x=5$`, p: 'loese(10-(x+3)-5,x)', min: 1 },
      { a: R`**Löse** die Gleichung $2x+1=-x-8$.`, l: R`$x=-3$`, w: R`$3x=-9$`, p: 'loese(2*x+1+x+8,x)', min: 1 },
    ],
  ] },
  { id: 'aufstellen', name: 'Gleichungen aufstellen', saetze: [
    [
      { a: R`**Gib** eine Gleichung **an**: Das Vierfache einer Zahl $x$, vermehrt um 7, ist 31.`, l: R`$4x+7=31$`, w: R`Lösung: $x=6$`, p: "'4x+7=31'", min: .5 },
      { a: R`Das Rechteck hat den Umfang $26 cm$. **Bestimme** $x$ (Angaben in cm).`, l: R`$x=5$`, w: R`$2x+16=26$`, p: 'loese(2*x+2*8-26,x)', min: 1.5, bild: rechteck(8, 5, { AB: '$8$', BC: '$x$' }) },
      { a: R`Die Hälfte einer Zahl ist 9. Wie heißt die Zahl?`, l: R`$18$`, w: R`$\frac{x}{2}=9$`, p: 'loese(x/2-9,x)', min: .5 },
      { a: R`Drei aufeinanderfolgende Zahlen haben die Summe 33. Wie heißt die mittlere?`, l: R`$11$`, w: R`$(x-1)+x+(x+1)=3x=33$`, p: 'loese((x-1)+x+(x+1)-33,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Taxi kostet $4 €$ Grundpreis und $2 €$ je Kilometer. Die Fahrt kostet $18 €$. **Berechne** die Strecke.`, l: R`$7 km$`, w: R`$2x+4=18$`, p: 'loese(2*x+4-18,x)', min: 1 },
      { a: R`Welche Gleichung passt? „Mila ist $x$ Jahre alt, Ole ist doppelt so alt. Zusammen sind sie 24.“`, wahl: [R`$x+2=24$`, R`$x+2x=24$`, R`$2x=24$`], l: R`B: $x+2x=24$`, w: R`Mila ist 8, Ole 16.`, p: "'x+2x=24'", min: 1 },
      { a: R`Verdoppelt man eine Zahl und subtrahiert 5, erhält man 13. Wie heißt die Zahl?`, l: R`$9$`, w: R`$2x-5=13$`, p: 'loese(2*x-5-13,x)', min: 1 },
      { a: R`Was sollte man zuerst festlegen, wenn man eine Gleichung zu einem Text aufstellt?`, l: R`wofür die Variable steht (mit Einheit)`, min: .5 },
    ],
    [
      { a: R`**Bestimme** $x$.`, l: R`$x=50°$`, w: R`$2x+80°=180°$`, p: 'loese(x+x+80-180,x)', min: 1.5, afb: 2, bild: { punkte: { A: [0, 0], B: [6, 0], C: [3, 3.575] }, flaeche: 'ABC', winkel: { BAC: '$x$', ABC: '$x$', ACB: '$80°$' } } },
      { a: R`Fünf gleiche Hefte und ein Stift für $3 €$ kosten zusammen $13 €$. **Berechne** den Preis für ein Heft.`, l: R`$2 €$`, w: R`$5x+3=13$`, p: 'loese(5*x+3-13,x)', min: 1 },
      { a: R`**Gib** eine Gleichung **an**: Addiert man 6 zu einer Zahl $x$, erhält man das Dreifache der Zahl.`, l: R`$x+6=3x$`, w: R`Lösung: $x=3$`, p: "'x+6=3x'", min: 1 },
    ],
    [
      { a: R`Ein Quadrat hat den Umfang $36 cm$. **Gib** eine Gleichung für die Seite $a$ **an** (in cm) und löse sie.`, l: R`$4a=36$, also $a=9$`, p: 'loese(4*a-36,a)', min: 1 },
      { a: R`Zu welcher Situation passt $20-3x=5$?`, wahl: [R`Von $20 €$ werden $x$ Karten zu je $3 €$ gekauft, $5 €$ bleiben.`, R`Drei Karten kosten zusammen $20 €$, $5 €$ bleiben.`, R`Eine Karte kostet $20 €$, es gibt $3 €$ Rabatt.`], l: R`A: $x$ Karten zu je $3 €$, $5 €$ bleiben`, w: R`$x=5$`, min: 1.5, afb: 2 },
      { a: R`Zwei Zahlen haben die Summe 20, eine ist um 4 größer als die andere. Wie heißt die kleinere?`, l: R`$8$`, w: R`$x+(x+4)=20$`, p: 'loese(x+(x+4)-20,x)', min: 1 },
    ],
  ] },
  { id: 'ungleichungen', name: 'Ungleichungen', saetze: [
    [
      { a: R`Wann dreht sich das Zeichen einer Ungleichung um?`, l: R`beim Multiplizieren oder Dividieren mit einer negativen Zahl`, min: .5 },
      { a: R`**Löse** die Ungleichung $2x+1<9$.`, l: R`$x<4$`, w: R`$2x<8$`, p: "'x<4'", min: 1 },
      { a: R`**Löse** die Ungleichung $-3x>12$.`, l: R`$x<-4$`, w: R`Division durch $-3$, Zeichen dreht sich um`, p: "'x<-4'", min: 1 },
      { a: R`Ist $x=5$ eine Lösung von $x+3>8$?`, l: R`Nein, denn $8$ ist nicht größer als $8$.`, p: '5+3>8', min: .5 },
    ],
    [
      { a: R`**Nenne** alle natürlichen Zahlen, die $x<4$ erfüllen.`, l: R`0, 1, 2 und 3`, p: '(0,1,2,3)', min: .5 },
      { a: R`**Löse** die Ungleichung $x-5\geq 2$.`, l: R`$x\geq 7$`, p: "'x\\\\geq7'", min: .5 },
      { a: R`Kaya rechnet: $-2x<6$, also $x<-3$. **Korrigiere**.`, l: R`$x>-3$`, w: R`Probe mit $x=0$: $0<6$ stimmt.`, p: "'x>-3'", min: 1, afb: 2 },
      { a: R`**Schreibe** als Ungleichung: $x$ ist höchstens 10.`, l: R`$x\leq 10$`, p: "'x\\\\leq10'", min: .5 },
    ],
    [
      { a: R`Welche der markierten Zahlen erfüllen $x>-1$?`, l: R`$B$ und $C$`, w: R`$A=-2$, $B=0$, $C=3$`, min: 1, bild: { strahl: { von: -4, bis: 4, schritt: 1, marken: { A: -2, B: 0, C: 3 } } } },
      { a: R`**Löse** die Ungleichung $4x-3>2x+7$.`, l: R`$x>5$`, w: R`$2x>10$`, p: "'x>5'", min: 1 },
      { a: R`Du hast $20 €$, der Eintritt kostet $8 €$, eine Fahrt $3 €$. Wie viele Fahrten sind höchstens möglich?`, l: R`4 Fahrten`, w: R`$8+3x\leq 20$`, p: '(20-8)/3', min: 1, afb: 2 },
      { a: R`Welcher Unterschied besteht zwischen $x<3$ und $x\leq 3$?`, l: R`Bei $x\leq 3$ gehört die 3 zur Lösung, bei $x<3$ nicht.`, min: .5 },
    ],
  ] },
  { id: 'formeln', name: 'Formeln umstellen', saetze: [
    [
      { a: R`**Stelle** $A=a\cdot b$ nach $b$ **um**.`, l: R`$b=\frac{A}{a}$`, p: 'A/a', min: .5 },
      { a: R`**Stelle** $u=4a$ nach $a$ **um**.`, l: R`$a=\frac{u}{4}$`, p: 'u/4', min: .5 },
      { a: R`**Stelle** $y=x+c$ nach $x$ **um**.`, l: R`$x=y-c$`, p: 'y-c', min: .5 },
      { a: R`**Stelle** $A=\frac{1}{2}\cdot g\cdot h$ nach $h$ **um**.`, l: R`$h=\frac{2A}{g}$`, w: R`$2A=g\cdot h$`, p: '2*A/g', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** eine Formel für $b$ **an**, wenn Umfang $u$ und Seite $a$ bekannt sind.`, l: R`$b=\frac{u-2a}{2}$`, w: R`$u=2a+2b$`, p: '(u-2*a)/2', min: 1.5, afb: 2, bild: rechteck(5.4, 3, { AB: '$a$', BC: '$b$' }) },
      { a: R`**Stelle** $W=\frac{p}{100}\cdot G$ nach $G$ **um**.`, l: R`$G=\frac{100W}{p}$`, p: '100*W/p', min: 1 },
      { a: R`Welche Rechnung macht das Multiplizieren mit $h$ rückgängig?`, l: R`das Dividieren durch $h$ (für $h\neq 0$)`, min: .5 },
    ],
    [
      { a: R`Welche Umstellung von $V=a\cdot b\cdot c$ nach $c$ ist richtig?`, wahl: [R`$c=V-a\cdot b$`, R`$c=\frac{a\cdot b}{V}$`, R`$c=\frac{V}{a\cdot b}$`], l: R`C: $c=\frac{V}{a\cdot b}$`, p: "'c=\\\\frac{V}{a\\\\cdotb}'", min: 1 },
      { a: R`**Stelle** $y=3x$ nach $x$ **um**.`, l: R`$x=\frac{y}{3}$`, p: 'y/3', min: .5 },
      { a: R`Lina stellt $y=2x+6$ um zu $x=\frac{y}{2}-6$. **Korrigiere**.`, l: R`$x=\frac{y-6}{2}$`, w: R`Erst $-6$, dann $:2$. Auch richtig: $x=\frac{y}{2}-3$`, p: '(y-6)/2', min: 1, afb: 2 },
      { a: R`**Stelle** $\alpha+\beta+\gamma=180°$ nach $\gamma$ **um**.`, l: R`$\gamma=180°-\alpha-\beta$`, p: '180-alpha-beta', min: .5 },
    ],
  ] },
] });
})();

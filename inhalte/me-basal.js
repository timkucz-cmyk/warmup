/* Mathe E – Basal: je Satz vier Themen aus früheren Klassen. Datenformat: README.md */
'use strict';
WARMUP.thema('me-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Brüche', a: R`**Berechnen Sie** $\frac{2}{3}+\frac{1}{4}$.`, l: R`$\frac{11}{12}$`, w: R`$\frac{8}{12}+\frac{3}{12}$`, p: 'B(2,3)+B(1,4)', min: 1 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $5x-3=2x+9$.`, l: R`$x=4$`, w: R`$3x=12$`, p: 'loese(5*x-3-2*x-9,x)', min: 1 },
      { t: 'Potenzen', a: R`**Vereinfachen Sie** $x^4\cdot x^3$.`, l: R`$x^7$`, p: 'x**4*x**3', min: .5 },
      { t: 'Prozent', a: R`**Berechnen Sie** $15 %$ von $60 €$.`, l: R`$9 €$`, w: R`$10 %$: $6 €$, $5 %$: $3 €$`, p: '60*15/100', min: .5 },
    ],
    [
      { t: 'Funktionen', a: R`**Geben Sie** die Gleichung der Geraden **an**.`, l: R`$y=2x-1$`, p: '2*x-1', min: 1,
        bild: { graph: { x: [-2, 4], y: [-2, 4], geraden: [[2, -1]] } } },
      { t: 'Terme', a: R`**Lösen Sie** die Klammer **auf**: $(x+4)^2$`, l: R`$x^2+8x+16$`, p: 'expand((x+4)**2)', min: .5 },
      { t: 'Wurzeln', a: R`**Lösen Sie** $x^2=49$.`, l: R`$x_1=-7$, $x_2=7$`, p: 'loese(x**2-49,x)', min: .5 },
      { t: 'Wahrscheinlichkeit', a: R`Eine Münze wird zweimal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für zweimal Zahl.`, l: R`$\frac{1}{4}$`, w: R`$\frac{1}{2}\cdot\frac{1}{2}$`, p: 'B(1,2)**2', min: 1 },
    ],
    [
      { t: 'Gleichungen', a: R`**Lösen Sie** $x^2-4x+3=0$.`, l: R`$x_1=1$, $x_2=3$`, w: R`$x=2\pm\sqrt{4-3}$`, p: 'loese(x**2-4*x+3,x)', min: 1.5 },
      { t: 'Geometrie', a: R`**Berechnen Sie** den Flächeninhalt eines Dreiecks mit $g=8 cm$ und $h=5 cm$.`, l: R`$20 cm^2$`, w: R`$\frac{1}{2}\cdot8\cdot5$`, p: '8*5/2', min: .5 },
      { t: 'Parabeln', a: R`**Geben Sie** den Scheitelpunkt von $f(x)=(x-3)^2+1$ **an**.`, l: R`$S(3|1)$`, p: 'V(3,1)', min: .5 },
      { t: 'Rationale Zahlen', a: R`**Berechnen Sie** $-7-(-3)\cdot2$.`, l: R`$-1$`, w: R`$-7+6$`, p: '-7-(-3)*2', min: .5 },
    ],
    [
      { t: 'Potenzen', a: R`**Schreiben Sie** $2^{-3}$ als Bruch.`, l: R`$\frac{1}{8}$`, p: '1/2**3', min: .5 },
      { t: 'LGS', a: R`**Lösen Sie** das Gleichungssystem $y=2x$, $x+y=9$.`, l: R`$x=3$, $y=6$`, w: R`$x+2x=9$`, p: '(9/3,2*9/3)', min: 1 },
      { t: 'Prozent', a: R`Von $25$ Personen kommen $8$ mit dem Rad. Wie viel Prozent sind das?`, l: R`$32 %$`, w: R`$\frac{8}{25}=\frac{32}{100}$`, p: '8/25*100', min: 1 },
      { t: 'Terme', a: R`**Klammern Sie** möglichst viel **aus**: $8x^2-12x$`, l: R`$4x\cdot(2x-3)$`, p: '8*x**2-12*x', min: .5 },
    ],
    [
      { t: 'Wahrscheinlichkeit', a: R`Zweimal Ziehen aus einer Urne. **Berechnen Sie** die Wahrscheinlichkeit für zwei blaue Kugeln.`, l: R`$\frac{1}{10}$`, w: R`$\frac{2}{5}\cdot\frac{1}{4}=\frac{2}{20}$`, p: 'B(2,5)*B(1,4)', min: 1,
        bild: { baum: [['R', '3/5', [['R', '2/4'], ['B', '2/4']]], ['B', '2/5', [['R', '3/4'], ['B', '1/4']]]] } },
      { t: 'Gleichungen', a: R`**Lösen Sie** $x\cdot(x+5)=0$.`, l: R`$x_1=-5$, $x_2=0$`, w: 'Satz vom Nullprodukt', p: 'loese(x*(x+5),x)', min: .5 },
      { t: 'Wurzeln', a: R`**Vereinfachen Sie** $\sqrt{3}\cdot\sqrt{12}$.`, l: R`$6$`, w: R`$\sqrt{36}$`, p: 'sqrt(3)*sqrt(12)', min: .5 },
      { t: 'Einheiten', a: R`**Wandeln Sie um:** $2,5 m^2$ in $dm^2$`, l: R`$250 dm^2$`, w: R`$1 m^2=100 dm^2$`, p: '2.5*100', min: .5 },
    ],
    [
      { t: 'Funktionen', a: R`**Bestimmen Sie** die Nullstelle von $f(x)=3x-12$.`, l: R`$x=4$`, w: R`$3x=12$`, p: 'loese(3*x-12,x)', min: .5 },
      { t: 'Geometrie', a: R`Eine Kathete ist $6 cm$, die Hypotenuse $10 cm$ lang. **Berechnen Sie** die andere Kathete.`, l: R`$8 cm$`, w: R`$100-36=64$`, p: 'sqrt(10**2-6**2)', min: 1 },
      { t: 'Brüche', a: R`**Berechnen Sie** $\frac{3}{5}:\frac{9}{10}$.`, l: R`$\frac{2}{3}$`, w: R`$\frac{3}{5}\cdot\frac{10}{9}$`, p: 'B(3,5)/B(9,10)', min: 1 },
      { t: 'Terme', a: R`**Fassen Sie zusammen:** $5a-(2a-3b)$`, l: R`$3a+3b$`, w: 'Das Minus dreht beide Vorzeichen um.', p: '5*a-(2*a-3*b)', min: .5 },
    ],
    [
      { t: 'Parabeln', a: R`**Geben Sie** die Gleichung der verschobenen Normalparabel in Scheitelpunktform **an**.`, l: R`$y=(x-1)^2-2$`, p: '(x-1)**2-2', min: 1,
        bild: { graph: { x: [-3, 5], y: [-3, 3], f: [(x) => (x - 1) ** 2 - 2] } } },
      { t: 'Logarithmus', a: R`**Bestimmen Sie** $\log_3(9)$.`, l: R`$2$`, w: R`$3^2=9$`, p: 'log(9,3)', min: .5 },
      { t: 'Prozent', a: R`Ein Preis von $50 €$ steigt um $20 %$. **Berechnen Sie** den neuen Preis.`, l: R`$60 €$`, w: R`$50\cdot1,2$`, p: '50*(1+20/100)', min: .5 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $\frac{x}{4}+1=6$.`, l: R`$x=20$`, w: R`$\frac{x}{4}=5$`, p: 'loese(x/4+1-6,x)', min: .5 },
    ],
    [
      { t: 'Terme', a: R`**Faktorisieren Sie** $x^2-25$.`, l: R`$(x+5)(x-5)$`, w: 'dritte binomische Formel', p: 'factor(x**2-25)', min: .5 },
      { t: 'Trigonometrie', a: R`**Geben Sie** $\sin(30°)$ **an**.`, l: R`$\frac{1}{2}$`, p: 'sin(grad(30))', min: .5 },
      { t: 'Potenzen', a: R`Enno rechnet $2^3\cdot2^4=4^7$. **Korrigieren Sie**.`, l: R`$2^3\cdot2^4=2^7$`, w: 'Die Basis bleibt gleich.', p: '2**3*2**4', min: 1, afb: 2 },
      { t: 'Funktionen', a: R`**Bestimmen Sie** die Steigung der Geraden durch $A(1|3)$ und $B(3|11)$.`, l: R`$m=4$`, w: R`$\frac{11-3}{3-1}=\frac{8}{2}$`, p: '(11-3)/(3-1)', min: 1 },
    ],
    [
      { t: 'Exponentialfunktion', a: R`Ein Bestand von $200$ verdoppelt sich jede Stunde. Wie groß ist er nach $3$ Stunden?`, l: R`$1600$`, w: R`$200\cdot2^3$`, p: '200*2**3', min: .5 },
      { t: 'Geometrie', a: R`Ein Quader ist $5 cm$ lang, $4 cm$ breit und $3 cm$ hoch. **Berechnen Sie** das Volumen.`, l: R`$60 cm^3$`, p: '5*4*3', min: .5 },
      { t: 'Gleichungen', a: R`Wie viele reelle Lösungen hat $x^2+2x+5=0$?`, l: R`keine`, w: R`$1-5<0$ unter der Wurzel`, p: "'keine'", min: 1 },
      { t: 'Brüche', a: R`**Schreiben Sie** $0,375$ als vollständig gekürzten Bruch.`, l: R`$\frac{3}{8}$`, w: R`$\frac{375}{1000}$`, p: 'B(375,1000)', min: 1 },
    ],
    [
      { t: 'Trigonometrie', a: R`**Geben Sie** $\cos(\alpha)$ als Bruch **an**.`, l: R`$\frac{4}{5}$`, w: 'Ankathete durch Hypotenuse', p: 'B(4,5)', min: 1,
        bild: { punkte: { A: [0, 0], B: [4, 0], C: [4, 3] }, flaeche: 'ABC', ecken: 'ABC', rechts: ['ABC'], winkel: { BAC: '$\\alpha$' }, texte: { AB: '$4$', BC: '$3$', CA: '$5$' } } },
      { t: 'LGS', a: R`**Lösen Sie** das Gleichungssystem $2x+y=8$, $x-y=1$.`, l: R`$x=3$, $y=2$`, w: R`addieren: $3x=9$`, p: '((8+1)/3,(8+1)/3-1)', min: 1 },
      { t: 'Wurzeln', a: R`**Vereinfachen Sie** $\sqrt{72}$.`, l: R`$6\sqrt{2}$`, w: R`$\sqrt{36\cdot2}$`, p: 'sqrt(72)', min: .5 },
      { t: 'Prozent', a: R`$30 %$ eines Betrags sind $24 €$. **Berechnen Sie** den ganzen Betrag.`, l: R`$80 €$`, w: R`$10 %$ sind $8 €$.`, p: '24/(30/100)', min: 1 },
    ],
    [
      { t: 'Potenzen', a: R`**Schreiben Sie** $0,0007$ mit einer Zehnerpotenz.`, l: R`$7\cdot10^{-4}$`, p: '0.0007', min: .5 },
      { t: 'Parabeln', a: R`**Bestimmen Sie** die $x$-Koordinate des Scheitelpunkts von $f(x)=(x+1)(x-5)$.`, l: R`$x=2$`, w: R`Mitte zwischen $-1$ und $5$`, p: '(-1+5)/2', min: 1, afb: 2 },
      { t: 'Einheiten', a: R`**Wandeln Sie** $72 km/h$ in $m/s$ **um**.`, l: R`$20 m/s$`, w: R`$72:3,6=20$`, p: '72*1000/3600', min: 1 },
      { t: 'Terme', a: R`**Multiplizieren Sie aus:** $(x-2)(x+6)$`, l: R`$x^2+4x-12$`, p: 'expand((x-2)*(x+6))', min: 1 },
    ],
    [
      { t: 'Statistik', a: R`**Bestimmen Sie** den Median der Daten $8$; $3$; $12$; $5$; $7$.`, l: R`$7$`, w: R`sortiert: $3; 5; 7; 8; 12$`, p: 'median(8,3,12,5,7)', min: .5 },
      { t: 'Geometrie', a: R`Ein Kreis hat den Radius $3 cm$. **Geben Sie** den Flächeninhalt mit $\pi$ **an**.`, l: R`$9\pi cm^2$`, w: R`$A=\pi\cdot r^2$`, p: 'pi*3**2', min: .5 },
      { t: 'Funktionen', a: R`Liegt der Punkt $P(4|3)$ auf der Geraden $y=\frac{1}{2}x+1$?`, l: R`Ja, denn $\frac{1}{2}\cdot4+1=3$.`, p: 'B(1,2)*4+1==3', min: 1 },
      { t: 'Wahrscheinlichkeit', a: R`Ein Würfel wird zweimal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für mindestens eine Sechs.`, l: R`$\frac{11}{36}$`, w: R`$1-\frac{5}{6}\cdot\frac{5}{6}$`, p: '1-B(5,6)**2', min: 1.5, afb: 2 },
    ],
  ] },
] });

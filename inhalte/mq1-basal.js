/* Mathe Q1 – Basal: je Satz vier Themen aus früheren Klassen. Datenformat: README.md */
'use strict';
WARMUP.thema('mq1-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Ableiten', a: R`**Leiten Sie ab:** $f(x)=2x^3-5x+1$`, l: R`$f'(x)=6x^2-5$`, p: 'diff(2*x**3-5*x+1,x)', min: .5 },
      { t: 'Brüche', a: R`**Berechnen Sie** $\frac{3}{4}-\frac{2}{3}$.`, l: R`$\frac{1}{12}$`, w: R`$\frac{9}{12}-\frac{8}{12}$`, p: 'B(3,4)-B(2,3)', min: 1 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $x^2-6x=0$.`, l: R`$x_1=0$, $x_2=6$`, w: R`$x\cdot(x-6)=0$`, p: 'loese(x**2-6*x,x)', min: 1 },
      { t: 'Prozent', a: R`Ein Preis steigt von $80 €$ auf $92 €$. Um wie viel Prozent?`, l: R`$15 %$`, w: R`$\frac{12}{80}=0,15$`, p: '(92-80)/80*100', min: 1 },
    ],
    [
      { t: 'Funktionen', a: R`**Geben Sie** die Gleichung der Geraden **an**.`, l: R`$y=-\frac{1}{2}x+2$`, p: '-x/2+2', min: 1,
        bild: { graph: { x: [-2, 5], y: [-1, 4], geraden: [[-.5, 2]] } } },
      { t: 'Potenzen', a: R`**Vereinfachen Sie** $\frac{x^7}{x^3}\cdot x^2$.`, l: R`$x^6$`, w: R`$x^{7-3+2}$`, p: 'x**7/x**3*x**2', min: .5 },
      { t: 'Terme', a: R`**Lösen Sie** die Klammer **auf**: $(2x-3)^2$`, l: R`$4x^2-12x+9$`, p: 'expand((2*x-3)**2)', min: 1 },
      { t: 'Wahrscheinlichkeit', a: R`Ein Würfel wird zweimal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für zwei Sechsen.`, l: R`$\frac{1}{36}$`, w: R`$\frac{1}{6}\cdot\frac{1}{6}$`, p: 'B(1,6)**2', min: .5 },
    ],
    [
      { t: 'Gleichungen', a: R`**Lösen Sie** $x^2-2x-8=0$.`, l: R`$x_1=-2$, $x_2=4$`, w: R`$x=1\pm\sqrt{1+8}$`, p: 'loese(x**2-2*x-8,x)', min: 1.5 },
      { t: 'Wurzeln', a: R`**Vereinfachen Sie** $\sqrt{50}$.`, l: R`$5\sqrt{2}$`, w: R`$\sqrt{25\cdot2}$`, p: 'sqrt(50)', min: .5 },
      { t: 'Geometrie', a: R`Ein rechtwinkliges Dreieck hat die Katheten $5 cm$ und $12 cm$. Wie lang ist die Hypotenuse?`, l: R`$13 cm$`, w: R`$25+144=169$`, p: 'sqrt(5**2+12**2)', min: 1 },
      { t: 'Ableiten', a: R`**Bestimmen Sie** die Steigung von $f(x)=x^2$ an der Stelle $x=-3$.`, l: R`$-6$`, w: R`$f'(x)=2x$`, p: 'diff(x**2,x).subs(x,-3)', min: .5 },
    ],
    [
      { t: 'Brüche', a: R`**Berechnen Sie** $\frac{5}{6}:\frac{10}{9}$.`, l: R`$\frac{3}{4}$`, w: R`$\frac{5}{6}\cdot\frac{9}{10}$`, p: 'B(5,6)/B(10,9)', min: 1 },
      { t: 'Parabeln', a: R`**Geben Sie** den Scheitelpunkt von $f(x)=(x+2)^2-5$ **an**.`, l: R`$S(-2|-5)$`, p: 'V(-2,-5)', min: .5 },
      { t: 'LGS', a: R`**Lösen Sie** das Gleichungssystem $x+y=7$, $x-y=3$.`, l: R`$x=5$, $y=2$`, w: R`addieren: $2x=10$`, p: '((7+3)/2,(7-3)/2)', min: 1 },
      { t: 'Potenzen', a: R`**Schreiben Sie** $\frac{1}{x^3}$ mit negativem Exponenten.`, l: R`$x^{-3}$`, p: '1/x**3', min: .5 },
    ],
    [
      { t: 'Wahrscheinlichkeit', a: R`**Bestimmen Sie** die Wahrscheinlichkeit für zwei rote Kugeln.`, l: R`$\frac{3}{10}$`, w: R`$\frac{3}{5}\cdot\frac{2}{4}=\frac{3}{10}$`, p: 'B(3,5)*B(2,4)', min: 1,
        bild: { baum: [['R', '3/5', [['R', '2/4'], ['B', '2/4']]], ['B', '2/5', [['R', '3/4'], ['B', '1/4']]]] } },
      { t: 'Terme', a: R`**Klammern Sie** möglichst viel **aus**: $6x^2+9x$`, l: R`$3x\cdot(2x+3)$`, p: '6*x**2+9*x', min: .5 },
      { t: 'Ableiten', a: R`**Leiten Sie ab:** $f(x)=\frac{1}{4}x^4-x^2$`, l: R`$f'(x)=x^3-2x$`, p: 'diff(x**4/4-x**2,x)', min: .5 },
      { t: 'Prozent', a: R`Eine Jacke kostet nach $20 %$ Rabatt $64 €$. **Berechnen Sie** den alten Preis.`, l: R`$80 €$`, w: R`$64:0,8=80$`, p: '64/(1-20/100)', min: 1 },
    ],
    [
      { t: 'Gleichungen', a: R`**Lösen Sie** $(x-4)\cdot(x+1)=0$.`, l: R`$x_1=-1$, $x_2=4$`, w: 'Satz vom Nullprodukt', p: 'loese((x-4)*(x+1),x)', min: .5 },
      { t: 'Funktionen', a: R`**Bestimmen Sie** die Steigung der Geraden durch $A(1|2)$ und $B(4|8)$.`, l: R`$m=2$`, w: R`$\frac{8-2}{4-1}=\frac{6}{3}$`, p: '(8-2)/(4-1)', min: 1 },
      { t: 'Trigonometrie', a: R`**Ergänzen Sie** für das rechtwinklige Dreieck: $\sin(\alpha)=$ …`, l: R`$\frac{\text{Gegenkathete}}{\text{Hypotenuse}}$`, min: .5 },
      { t: 'Logarithmus', a: R`**Bestimmen Sie** $\log_2(32)$.`, l: R`$5$`, w: R`$2^5=32$`, p: 'log(32,2)', min: .5 },
    ],
    [
      { t: 'Ableiten', a: R`Gezeigt ist der Graph von $f$. An welchen Stellen ist $f'(x)=0$?`, l: R`$x_1=0$ und $x_2=2$`, w: 'waagerechte Tangenten', p: '(0,2)', min: 1,
        bild: { graph: { x: [-2, 4], y: [-3, 3], f: [(x) => x ** 3 - 3 * x * x + 2] } } },
      { t: 'Potenzen', a: R`**Berechnen Sie** $4^{\frac{1}{2}}\cdot2^3$.`, l: R`$16$`, w: R`$2\cdot8=16$`, p: 'sqrt(4)*2**3', min: .5 },
      { t: 'Terme', a: R`**Faktorisieren Sie** $x^2-49$.`, l: R`$(x+7)(x-7)$`, w: '3. binomische Formel', p: 'factor(x**2-49)', min: .5 },
      { t: 'Geometrie', a: R`Ein Zylinder hat die Grundfläche $12 cm^2$ und die Höhe $5 cm$. **Berechnen Sie** das Volumen.`, l: R`$60 cm^3$`, w: R`$V=G\cdot h$`, p: '12*5', min: .5 },
    ],
    [
      { t: 'Brüche', a: R`**Schreiben Sie** $0,375$ als gekürzten Bruch.`, l: R`$\frac{3}{8}$`, w: R`$\frac{375}{1000}$`, p: '0.375', min: 1 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $\frac{12}{x}=3$.`, l: R`$x=4$`, w: R`$12=3x$`, p: 'loese(12/x-3,x)', min: .5 },
      { t: 'Wachstum', a: R`Ein Bestand wächst jährlich um $5 %$. **Geben Sie** den Wachstumsfaktor **an**.`, l: R`$1,05$`, p: '1+5/100', min: .5 },
      { t: 'Ableiten', a: R`**Bestimmen Sie** die Extremstelle von $f(x)=x^2-8x+3$.`, l: R`$x=4$`, w: R`$f'(x)=2x-8=0$`, p: 'loese(diff(x**2-8*x+3,x),x)', min: 1 },
    ],
    [
      { t: 'Parabeln', a: R`**Geben Sie** die Gleichung der verschobenen Normalparabel in Scheitelpunktform **an**.`, l: R`$y=(x-1)^2-2$`, w: R`Scheitelpunkt $S(1|-2)$`, p: '(x-1)**2-2', min: 1,
        bild: { graph: { x: [-2, 4], y: [-3, 3], f: [(x) => (x - 1) ** 2 - 2] } } },
      { t: 'Prozent', a: R`**Berechnen Sie** $35 %$ von $200 kg$.`, l: R`$70 kg$`, p: '200*35/100', min: .5 },
      { t: 'Wurzeln', a: R`**Berechnen Sie** $\sqrt{3}\cdot\sqrt{12}$.`, l: R`$6$`, w: R`$\sqrt{36}=6$`, p: 'sqrt(3)*sqrt(12)', min: .5 },
      { t: 'Wahrscheinlichkeit', a: R`Die Regenwahrscheinlichkeit beträgt $0,35$. **Geben Sie** die Wahrscheinlichkeit für „kein Regen“ **an**.`, l: R`$0,65$`, w: R`$1-0,35=0,65$`, p: '1-0.35', min: .5 },
    ],
    [
      { t: 'Gleichungen', a: R`**Lösen Sie** $2\cdot(x-3)=5x+9$.`, l: R`$x=-5$`, w: R`$-15=3x$`, p: 'loese(2*(x-3)-5*x-9,x)', min: 1 },
      { t: 'Tangente', a: R`$f(2)=3$ und $f'(2)=4$. **Geben Sie** die Tangente an der Stelle $x=2$ **an**.`, l: R`$y=4x-5$`, w: R`$y=4\cdot(x-2)+3$`, p: '4*(x-2)+3', min: 1 },
      { t: 'Brüche', a: R`**Berechnen Sie** $2-\frac{5}{7}$.`, l: R`$\frac{9}{7}$`, w: R`$\frac{14}{7}-\frac{5}{7}$`, p: '2-B(5,7)', min: .5 },
      { t: 'Geometrie', a: R`Ein Kreis hat den Radius $3 cm$. **Geben Sie** den Flächeninhalt mit $\pi$ **an**.`, l: R`$9\pi cm^2$`, w: R`$A=\pi\cdot r^2$`, p: 'pi*3**2', min: .5 },
    ],
    [
      { t: 'Potenzen', a: R`**Vereinfachen Sie** $(2x^3)^2$.`, l: R`$4x^6$`, p: '(2*x**3)**2', min: .5 },
      { t: 'Terme', a: R`Mats vereinfacht $5-(x-2)$ zu $3-x$. **Korrigieren Sie**.`, l: R`$5-x+2=7-x$`, w: 'Minusklammer: beide Vorzeichen ändern', p: '5-(x-2)', min: 1 },
      { t: 'Funktionen', a: R`**Berechnen Sie** die Nullstelle von $f(x)=-3x+12$.`, l: R`$x=4$`, p: 'loese(-3*x+12,x)', min: .5 },
      { t: 'Ableiten', a: R`Es ist $f'(x)>0$ für alle $x$ in einem Intervall. Was gilt dort für den Graphen von $f$?`, l: 'Er steigt streng monoton.', min: .5 },
    ],
    [
      { t: 'Geometrie', a: R`**Berechnen Sie** $x$ mit $\sin(30°)=\frac{1}{2}$.`, l: R`$x=5 cm$`, w: R`$x=10 cm\cdot\sin(30°)$`, p: '10*sin(grad(30))', min: 1,
        bild: { punkte: { A: [0, 0], C: [5.196, 0], B: [5.196, 3] }, flaeche: 'ACB', rechts: ['ACB'], winkel: { CAB: '$30°$' }, texte: { CB: '$x$', BA: '$10 cm$' } } },
      { t: 'Logarithmus', a: R`**Lösen Sie** $10^x=1000$.`, l: R`$x=3$`, p: 'log(1000,10)', min: .5 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $x^4=16$.`, l: R`$x_1=-2$, $x_2=2$`, w: 'gerader Exponent: zwei Lösungen', p: 'loese(x**4-16,x)', min: 1 },
      { t: 'Ableiten', a: R`**Leiten Sie** $f(x)=x\cdot(x^2+4)$ **ab**.`, l: R`$f'(x)=3x^2+4$`, w: R`$f(x)=x^3+4x$`, p: 'diff(expand(x*(x**2+4)),x)', min: 1 },
    ],
  ] },
] });

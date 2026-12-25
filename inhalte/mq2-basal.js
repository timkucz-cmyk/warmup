/* Mathe Q2 – Basal: je Satz vier Themen aus E, Q1 und Mittelstufe. Datenformat: README.md */
'use strict';
WARMUP.thema('mq2-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Ableiten', a: R`**Leiten Sie ab:** $f(x)=x^3+e^{2x}$`, l: R`$f'(x)=3x^2+2e^{2x}$`, p: 'diff(x**3+exp(2*x),x)', min: .5 },
      { t: 'Integral', a: R`**Berechnen Sie** $\int_0^2 3x^2 dx$.`, l: R`$8$`, w: R`$F(x)=x^3$`, p: 'integrate(3*x**2,(x,0,2))', min: 1 },
      { t: 'Vektoren', a: R`**Berechnen Sie** den Betrag von $\vek{2;-2;1}$.`, l: R`$3$`, w: R`$\sqrt{4+4+1}$`, p: 'betrag((2,-2,1))', min: .5 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $x^2+2x-15=0$.`, l: R`$x_1=-5$, $x_2=3$`, w: R`$x=-1\pm\sqrt{16}$`, p: 'loese(x**2+2*x-15,x)', min: 1.5 },
    ],
    [
      { t: 'Kurvenuntersuchung', a: R`Gezeigt ist der Graph von $f$. Hat $f''(1)$ ein positives oder ein negatives Vorzeichen?`, l: R`positiv, der Graph ist dort linksgekrümmt`, min: 1,
        bild: { graph: { x: [-3, 4], y: [-3, 3], f: [(x) => (x - 1) ** 2 / 2 - 2] } } },
      { t: 'Skalarprodukt', a: R`Sind $\vek{1;2;-1}$ und $\vek{3;-1;1}$ orthogonal?`, l: R`Ja, das Skalarprodukt ist $3-2-1=0$.`, p: 'skal((1,2,-1),(3,-1,1))==0', min: 1 },
      { t: 'Logarithmus', a: R`**Lösen Sie** $e^x=7$.`, l: R`$x=\ln(7)$`, p: 'loese(exp(x)-7,x)', min: .5 },
      { t: 'Wahrscheinlichkeit', a: R`Trefferwahrscheinlichkeit $0,8$, zwei Versuche. **Berechnen Sie** die Wahrscheinlichkeit für zwei Treffer.`, l: R`$0,64$`, w: R`$0,8^2$`, p: '0.8**2', min: .5 },
    ],
    [
      { t: 'Stammfunktion', a: R`**Geben Sie** eine Stammfunktion von $f(x)=6x^2-4x$ **an**.`, l: R`$F(x)=2x^3-2x^2$`, p: 'integrate(6*x**2-4*x,x)', min: 1 },
      { t: 'Ebenen', a: R`**Geben Sie** einen Normalenvektor von $E: 4x_1-x_3=2$ **an**.`, l: R`$\vek{4;0;-1}$`, p: 'V(4,0,-1)', min: .5 },
      { t: 'Binomialverteilung', a: R`$X$ ist binomialverteilt mit $n=80$ und $p=0,25$. **Berechnen Sie** den Erwartungswert.`, l: R`$20$`, w: R`$80\cdot0,25$`, p: '80*0.25', min: .5 },
      { t: 'Brüche', a: R`**Berechnen Sie** $\frac{7}{8}-\frac{5}{6}$.`, l: R`$\frac{1}{24}$`, w: R`$\frac{21}{24}-\frac{20}{24}$`, p: 'B(7,8)-B(5,6)', min: 1 },
    ],
    [
      { t: 'Produktregel', a: R`**Leiten Sie ab:** $f(x)=(x-1)\cdot e^x$`, l: R`$f'(x)=x\cdot e^x$`, w: R`$e^x+(x-1)\cdot e^x$`, p: 'diff((x-1)*exp(x),x)', min: 1 },
      { t: 'Geraden', a: R`Liegt $P(4|1|5)$ auf $g: \vec{x}=\vek{2;1;1}+t\cdot\vek{1;0;2}$?`, l: R`Ja, für $t=2$.`, p: '2+2*1==4 and 1+2*0==1 and 1+2*2==5', min: 1 },
      { t: 'Prozent', a: R`Ein Wert sinkt von $250$ auf $200$. Um wie viel Prozent?`, l: R`$20 %$`, w: R`$\frac{50}{250}=0,2$`, p: '(250-200)/250*100', min: 1 },
      { t: 'Potenzen', a: R`**Schreiben Sie** $\frac{1}{e^{3x}}$ ohne Bruch.`, l: R`$e^{-3x}$`, p: '1/exp(3*x)', min: .5 },
    ],
    [
      { t: 'Integral', a: R`**Bestimmen Sie** den Inhalt der gefärbten Fläche.`, l: R`$4$`, w: R`$\int_0^2 (4-2x) dx=4$`, p: 'integrate(4-2*x,(x,0,2))', min: 1,
        bild: { graph: { x: [-2, 5], y: [-1, 5], f: [(x) => 4 - 2 * x], flaeche: [0, 2] } } },
      { t: 'Binomialkoeffizient', a: R`**Berechnen Sie** $\binom{6}{2}$.`, l: R`$15$`, w: R`$\frac{6\cdot5}{2}$`, p: 'binomial(6,2)', min: .5 },
      { t: 'Terme', a: R`**Klammern Sie** $e^{-x}$ **aus**: $x\cdot e^{-x}-2e^{-x}$`, l: R`$(x-2)\cdot e^{-x}$`, p: 'x*exp(-x)-2*exp(-x)', min: .5 },
      { t: 'Vektoren', a: R`**Bestimmen Sie** den Mittelpunkt der Strecke von $A(2|0|5)$ nach $B(4|6|-1)$.`, l: R`$M(3|3|2)$`, p: 'V((2+4)/2,(0+6)/2,(5-1)/2)', min: 1 },
    ],
    [
      { t: 'Tangente', a: R`**Bestimmen Sie** die Tangente an den Graphen von $f(x)=x^2$ an der Stelle $x=1$.`, l: R`$y=2x-1$`, w: R`$f'(1)=2$, $f(1)=1$`, p: 'expand(diff(x**2,x).subs(x,1)*(x-1)+1**2)', min: 1.5 },
      { t: 'Vektorprodukt', a: R`**Berechnen Sie** $\vek{1;0;0}\times\vek{0;1;2}$.`, l: R`$\vek{0;-2;1}$`, p: 'kreuz((1,0,0),(0,1,2))', min: 1 },
      { t: 'Erwartungswert', a: R`$X$ nimmt $0$ mit Wahrscheinlichkeit $0,7$ und $10$ mit $0,3$ an. **Berechnen Sie** $E(X)$.`, l: R`$3$`, w: R`$10\cdot0,3$`, p: '0*0.7+10*0.3', min: .5 },
      { t: 'Gleichungen', a: R`**Lösen Sie** $(x^2-9)\cdot e^x=0$.`, l: R`$x_1=-3$, $x_2=3$`, w: R`$e^x$ wird nie null.`, p: 'loese(x**2-9,x)', min: 1, afb: 2 },
    ],
    [
      { t: 'Wahrscheinlichkeit', a: R`**Bestimmen Sie** $P(B)$.`, l: R`$0,5$`, w: R`$0,6\cdot0,5+0,4\cdot0,5$`, p: '0.6*0.5+0.4*0.5', min: 1,
        bild: { baum: [['$A$', '0,6', [['$B$', '0,5'], ['$C$', '0,5']]], ['$D$', '0,4', [['$B$', '0,5'], ['$C$', '0,5']]]] } },
      { t: 'Ableiten', a: R`**Bestimmen Sie** $f'(0)$ für $f(x)=e^{3x}-x$.`, l: R`$2$`, w: R`$3e^0-1$`, p: 'diff(exp(3*x)-x,x).subs(x,0)', min: 1 },
      { t: 'Trigonometrie', a: R`**Geben Sie** $\cos(60°)$ **an**.`, l: R`$\frac{1}{2}$`, p: 'cos(grad(60))', min: .5 },
      { t: 'Ebenen', a: R`Liegt $P(1|1|1)$ in $E: 2x_1+3x_2-x_3=5$?`, l: R`Nein, denn $2+3-1=4\neq5$.`, p: '2*1+3*1-1==5', min: .5 },
    ],
    [
      { t: 'Extrempunkte', a: R`An welcher Stelle hat $f(x)=x^2-10x+4$ ein Minimum?`, l: R`$x=5$`, w: R`$2x-10=0$`, p: 'loese(diff(x**2-10*x+4,x),x)', min: .5 },
      { t: 'Stochastik', a: R`Es ist $P(A\cap B)=0,2$ und $P(A)=0,5$. **Berechnen Sie** $P_A(B)$.`, l: R`$0,4$`, w: R`$\frac{0,2}{0,5}$`, p: '0.2/0.5', min: 1 },
      { t: 'Logarithmus', a: R`**Vereinfachen Sie** $\ln(e^5)-\ln(1)$.`, l: R`$5$`, w: R`$5-0$`, p: 'ln(exp(5))-ln(1)', min: .5 },
      { t: 'Vektoren', a: R`Für welches $k$ sind $\vek{2;k;1}$ und $\vek{6;-3;3}$ parallel?`, l: R`$k=-1$`, w: R`Faktor $3$`, p: '-3/(6/2)', min: 1 },
    ],
    [
      { t: 'Stammfunktion', a: R`**Geben Sie** eine Stammfunktion von $f(x)=e^{4x}$ **an**.`, l: R`$F(x)=\frac{1}{4}e^{4x}$`, p: 'integrate(exp(4*x),x)', min: .5 },
      { t: 'Funktionen', a: R`Welche Gleichung passt zum Graphen?`, wahl: [R`$y=e^x$`, R`$y=e^{-x}$`, R`$y=-e^x$`], l: R`B: $y=e^{-x}$`, w: R`fallend, durch $(0|1)$`, p: 'exp(-x)', min: .5,
        bild: { graph: { x: [-3, 5], y: [-1, 5], f: [(x) => Math.exp(-x)] } } },
      { t: 'Geraden', a: R`**Geben Sie** eine Gleichung der Geraden durch $A(1|0|2)$ und $B(4|2|2)$ **an**.`, l: R`z. B. $\vec{x}=\vek{1;0;2}+t\cdot\vek{3;2;0}$`, p: "'\\\\vek{1;0;2}+t\\\\cdot\\\\vek{3;2;0}'", min: 1 },
      { t: 'Binomialverteilung', a: R`$X$ ist binomialverteilt mit $n=3$ und $p=0,5$. **Berechnen Sie** $P(X=0)$.`, l: R`$\frac{1}{8}$`, w: R`$0,5^3$`, p: 'binomial(3,0)*0.5**3', min: 1 },
    ],
    [
      { t: 'Kettenregel', a: R`**Leiten Sie ab:** $f(x)=(3x-1)^4$`, l: R`$f'(x)=12(3x-1)^3$`, w: R`$4(3x-1)^3\cdot3$`, p: 'diff((3*x-1)**4,x)', min: 1 },
      { t: 'Skalarprodukt', a: R`**Berechnen Sie** $\vek{3;1;2}\cdot\vek{1;-4;5}$.`, l: R`$9$`, w: R`$3-4+10$`, p: 'skal((3,1,2),(1,-4,5))', min: .5 },
      { t: 'Wahrscheinlichkeit', a: R`Eine Münze wird viermal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für mindestens einmal Kopf.`, l: R`$\frac{15}{16}$`, w: R`$1-(\frac{1}{2})^4$`, p: '1-B(1,2)**4', min: 1 },
      { t: 'Gleichungen', a: R`Noah löst $x^2=5x$ durch Teilen durch $x$ und erhält nur $x=5$. **Korrigieren Sie**.`, l: R`$x_1=0$, $x_2=5$`, w: R`$x\cdot(x-5)=0$`, p: 'loese(x**2-5*x,x)', min: 1, afb: 2 },
    ],
    [
      { t: 'Wendepunkte', a: R`**Bestimmen Sie** die Wendestelle von $f(x)=x^3-9x^2$.`, l: R`$x=3$`, w: R`$f''(x)=6x-18$`, p: 'loese(diff(x**3-9*x**2,x,2),x)', min: 1 },
      { t: 'Ebenen', a: R`**Bestimmen Sie** den Schnittpunkt von $E: 2x_1+x_2+5x_3=10$ mit der $x_3$-Achse.`, l: R`$(0|0|2)$`, w: R`$5x_3=10$`, p: 'V(0,0,10/5)', min: .5 },
      { t: 'Wachstum', a: R`$f(t)=200\cdot e^{-0,1t}$ beschreibt einen Bestand. **Geben Sie** den Anfangsbestand **an**.`, l: R`$200$`, w: R`$f(0)=200\cdot e^0$`, p: '200*exp(-0.1*0)', min: .5 },
      { t: 'Statistik', a: R`Eine Zufallsgröße hat die Varianz $25$. **Geben Sie** die Standardabweichung **an**.`, l: R`$5$`, p: 'sqrt(25)', min: .5 },
    ],
    [
      { t: 'Hauptsatz', a: R`$F$ ist eine Stammfunktion von $f$ mit $F(1)=3$ und $F(4)=10$. **Berechnen Sie** $\int_1^4 f(x) dx$.`, l: R`$7$`, w: R`$F(4)-F(1)$`, p: '10-3', min: .5 },
      { t: 'Vektoren', a: R`**Berechnen Sie** den Abstand von $A(1|0|2)$ und $B(3|3|8)$.`, l: R`$7$`, w: R`$\sqrt{4+9+36}$`, p: 'betrag((3-1,3-0,8-2))', min: 1 },
      { t: 'Symmetrie', a: R`Welche Symmetrie hat der Graph von $f(x)=x^5-3x$?`, l: 'punktsymmetrisch zum Ursprung', w: 'nur ungerade Exponenten', min: .5 },
      { t: 'Binomialverteilung', a: R`$X$ ist binomialverteilt mit $n=48$ und $p=0,25$. **Berechnen Sie** $\sigma$.`, l: R`$\sigma=3$`, w: R`$\sqrt{48\cdot0,25\cdot0,75}=\sqrt{9}$`, p: 'sqrt(48*0.25*0.75)', min: 1, afb: 2 },
    ],
  ] },
] });

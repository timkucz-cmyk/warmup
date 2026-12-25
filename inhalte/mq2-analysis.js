/* Mathe Q2 – Vertiefte Analysis. Datenformat: README.md */
'use strict';
WARMUP.thema('mq2-analysis', { unterthemen: [
  { id: 'scharen', name: 'Funktionenscharen', saetze: [
    [
      { a: R`Wie behandelt man den Parameter $a$ beim Ableiten von $f_a(x)$ nach $x$?`, l: 'wie eine feste Zahl', min: .5 },
      { a: R`**Leiten Sie ab:** $f_a(x)=ax^3-a^2x$`, l: R`$f_a'(x)=3ax^2-a^2$`, p: 'diff(a*x**3-a**2*x,x)', min: 1 },
      { a: R`Für welches $a$ geht der Graph von $f_a(x)=x^2+ax$ durch $P(1|4)$?`, l: R`$a=3$`, w: R`$1+a=4$`, p: 'loese(1**2+a*1-4,a)', min: 1 },
      { a: R`**Bestimmen Sie** die Extremstelle von $f_a(x)=x^2-ax$ in Abhängigkeit von $a$.`, l: R`$x=\frac{a}{2}$`, w: R`$2x-a=0$`, p: 'solve(diff(x**2-a*x,x),x)[0]', min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt sind drei Graphen der Schar $f_a(x)=ax+1$. Welchen Punkt haben alle Graphen der Schar gemeinsam?`, l: R`$(0|1)$`, w: R`$f_a(0)=1$ für jedes $a$`, p: 'V(0,1)', min: .5,
        bild: { graph: { x: [-4, 4], y: [-2, 4], geraden: [[1, 1], [-1, 1], [.5, 1]] } } },
      { a: R`**Bestimmen Sie** die Nullstellen von $f_a(x)=x^2-a$ für $a>0$.`, l: R`$x_1=-\sqrt{a}$, $x_2=\sqrt{a}$`, p: '(-sqrt(a),sqrt(a))', min: 1 },
      { a: R`**Leiten Sie ab:** $f_t(x)=e^{tx}$`, l: R`$f_t'(x)=t\cdot e^{tx}$`, p: 'diff(exp(t*x),x)', min: .5 },
      { a: R`Für welche $a$ hat $f_a(x)=x^2+a$ keine Nullstelle?`, l: R`für $a>0$`, w: R`$x^2=-a$ ist dann nicht lösbar.`, p: "'a>0'", min: 1, afb: 2 },
    ],
    [
      { a: R`Es ist $f_a(x)=a\cdot e^x$ und $f_a(0)=3$. **Bestimmen Sie** $a$.`, l: R`$a=3$`, w: R`$e^0=1$`, p: 'loese(a*exp(0)-3,a)', min: .5 },
      { a: R`Tino leitet $f_a(x)=a^2x$ ab und erhält $f_a'(x)=2ax$. **Korrigieren Sie**.`, l: R`$f_a'(x)=a^2$`, w: R`Abgeleitet wird nach $x$.`, p: 'diff(a**2*x,x)', min: 1 },
      { a: R`**Bestimmen Sie** die möglichen Extremstellen von $f_a(x)=x^3-3a^2x$ für $a>0$.`, l: R`$x_1=-a$, $x_2=a$`, w: R`$3x^2-3a^2=0$`, p: '(-a,a)', min: 1 },
      { a: R`Durch welchen Punkt gehen alle Graphen der Schar $f_a(x)=x^2+a\cdot(x-2)$?`, l: R`$(2|4)$`, w: R`Für $x=2$ fällt $a$ weg.`, p: 'V(2,2**2)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'ortskurven', name: 'Ortskurven', saetze: [
    [
      { a: R`Was ist die Ortskurve der Tiefpunkte einer Funktionenschar?`, l: 'die Kurve, auf der alle Tiefpunkte der Schar liegen', min: .5 },
      { a: R`Die Tiefpunkte einer Schar sind $T_a(a|-a^2)$. **Geben Sie** die Ortskurve **an**.`, l: R`$y=-x^2$`, w: R`$a=x$ einsetzen`, p: '(-a**2).subs(a,x)', min: .5 },
      { a: R`Die Hochpunkte einer Schar sind $H_a(2a|a)$. **Bestimmen Sie** die Ortskurve.`, l: R`$y=\frac{x}{2}$`, w: R`$x=2a$, also $a=\frac{x}{2}$`, p: 'solve(2*a-x,a)[0]', min: 1 },
      { a: R`**Bestimmen Sie** den Tiefpunkt des Graphen von $f_a(x)=x^2-2ax$.`, l: R`$T(a|-a^2)$`, w: R`$2x-2a=0$, $f_a(a)=a^2-2a^2$`, p: 'V(a,a**2-2*a*a)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Gezeigt sind drei Parabeln einer Schar mit ihren Tiefpunkten. Auf welcher Geraden liegen die Tiefpunkte?`, l: R`$y=x$`, w: R`$(-1|-1)$, $(1|1)$, $(2|2)$`, p: 'x', min: 1,
        bild: { graph: { x: [-4, 5], y: [-2, 5], f: [(x) => (x + 1) ** 2 - 1, (x) => (x - 1) ** 2 + 1, (x) => (x - 2) ** 2 + 2], punkte: { ' ': [-1, -1], '  ': [1, 1], '   ': [2, 2] } } } },
      { a: R`Die Punkte $P_a(x(a)|y(a))$ sind bekannt. **Nennen Sie** die zwei Schritte zur Ortskurve.`, l: R`$x$-Koordinate nach $a$ auflösen, in $y$ einsetzen`, min: 1 },
      { a: R`Die Wendepunkte einer Schar sind $W_a(a|a^3+1)$. **Geben Sie** die Ortskurve **an**.`, l: R`$y=x^3+1$`, p: '(a**3+1).subs(a,x)', min: .5 },
      { a: R`Die Hochpunkte einer Schar sind $H_a(3|a)$ mit $a\in\mathbb{R}$. **Beschreiben Sie** die Ortskurve.`, l: R`die senkrechte Gerade $x=3$`, p: '3', min: 1, afb: 2 },
    ],
  ] },
  { id: 'ln', name: 'ln-Funktion', saetze: [
    [
      { a: R`**Geben Sie** die Ableitung von $f(x)=\ln(x)$ **an**.`, l: R`$f'(x)=\frac{1}{x}$`, p: 'diff(ln(x),x)', min: .5 },
      { a: R`Für welche $x$ ist $f(x)=\ln(x-3)$ definiert?`, l: R`für $x>3$`, w: R`$x-3>0$`, p: 'loese(x-3,x)', min: .5 },
      { a: R`**Bestimmen Sie** die Nullstelle von $f(x)=\ln(x)$.`, l: R`$x=1$`, w: R`$e^0=1$`, p: 'loese(ln(x),x)', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=\ln(3x)$`, l: R`$f'(x)=\frac{1}{x}$`, w: R`$\frac{1}{3x}\cdot3$`, p: 'diff(ln(3*x),x)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Leiten Sie ab:** $f(x)=\ln(x^2+1)$`, l: R`$f'(x)=\frac{2x}{x^2+1}$`, w: 'Kettenregel', p: 'diff(ln(x**2+1),x)', min: 1 },
      { a: R`**Geben Sie** eine Stammfunktion von $f(x)=\frac{1}{x}$ für $x>0$ **an**.`, l: R`$F(x)=\ln(x)$`, p: 'integrate(1/x,x)', min: .5 },
      { a: R`**Berechnen Sie** $\int_1^e \frac{1}{x} dx$.`, l: R`$1$`, w: R`$\ln(e)-\ln(1)$`, p: 'integrate(1/x,(x,1,E))', min: 1 },
      { a: R`Wie verhält sich $\ln(x)$, wenn $x>0$ gegen $0$ geht?`, l: R`$\ln(x)\to-\infty$`, p: "'-\\\\infty'", min: .5 },
    ],
    [
      { a: R`Welche Gleichung passt zum Graphen?`, wahl: [R`$f(x)=\ln(x+2)$`, R`$f(x)=\ln(x)+2$`, R`$f(x)=\ln(x-2)$`], l: R`A: $f(x)=\ln(x+2)$`, w: R`Nullstelle $-1$, denn $\ln(1)=0$`, p: 'ln(x+2)', min: 1,
        bild: { graph: { x: [-3, 6], y: [-3, 3], f: [(x) => x > -2 ? Math.log(x + 2) : NaN] } } },
      { a: R`**Leiten Sie ab:** $f(x)=x\cdot\ln(x)$`, l: R`$f'(x)=\ln(x)+1$`, w: R`$1\cdot\ln(x)+x\cdot\frac{1}{x}$`, p: 'diff(x*ln(x),x)', min: 1 },
      { a: R`**Lösen Sie** $\ln(x)=2$.`, l: R`$x=e^2$`, p: 'loese(ln(x)-2,x)', min: .5 },
      { a: R`**Bestimmen Sie** eine Stammfunktion von $f(x)=\frac{2x}{x^2+3}$.`, l: R`$F(x)=\ln(x^2+3)$`, w: 'Zähler ist die Ableitung des Nenners.', p: 'integrate(2*x/(x**2+3),x)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'uneigentlich', name: 'Uneigentliche Integrale', saetze: [
    [
      { a: R`Wie berechnet man $\int_1^\infty f(x) dx$?`, l: R`bis zur Grenze $b$ integrieren, dann $b\to\infty$`, min: .5 },
      { a: R`**Bestimmen Sie** den Grenzwert von $3-\frac{1}{b}$ für $b\to\infty$.`, l: R`$3$`, p: 'limit(3-1/b,b,oo)', min: .5 },
      { a: R`**Berechnen Sie** $\int_1^\infty \frac{1}{x^2} dx$.`, l: R`$1$`, w: R`$1-\frac{1}{b}$ geht gegen $1$.`, p: 'integrate(1/x**2,(x,1,oo))', min: 1.5 },
      { a: R`Hat $\int_1^\infty \frac{1}{x} dx$ einen endlichen Wert?`, l: R`Nein, $\ln(b)$ wächst für $b\to\infty$ unbegrenzt.`, p: 'integrate(1/x,(x,1,oo))<oo', min: 1, afb: 2 },
    ],
    [
      { a: R`Welchem Wert nähert sich $e^{-2b}$ für $b\to\infty$?`, l: R`$0$`, p: 'limit(exp(-2*b),b,oo)', min: .5 },
      { a: R`**Berechnen Sie** $\int_0^\infty e^{-x} dx$.`, l: R`$1$`, w: R`$1-e^{-b}$ geht gegen $1$.`, p: 'integrate(exp(-x),(x,0,oo))', min: 1.5 },
      { a: R`**Geben Sie** eine Stammfunktion von $f(x)=e^{-2x}$ **an**.`, l: R`$F(x)=-\frac{1}{2}e^{-2x}$`, p: 'integrate(exp(-2*x),x)', min: 1 },
      { a: R`Wahr oder falsch: Reicht eine Fläche ins Unendliche, dann ist ihr Inhalt unendlich groß.`, l: R`Falsch, z. B. ist $\int_0^\infty e^{-x} dx=1$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Die Fläche unter $f(x)=\frac{4}{x^2}$ beginnt bei $x=2$ und reicht nach rechts ins Unendliche. **Berechnen Sie** den Inhalt.`, l: R`$2$`, w: R`$F(x)=-\frac{4}{x}$, $0-(-\frac{4}{2})=2$`, p: 'integrate(4/x**2,(x,2,oo))', min: 1.5,
        bild: { graph: { x: [0, 8], y: [0, 4], f: [(x) => x > 0 ? 4 / (x * x) : NaN], flaeche: [2, 8] } } },
      { a: R`Warum ist $\int_0^1 \frac{1}{\sqrt{x}} dx$ ein uneigentliches Integral?`, l: R`$\frac{1}{\sqrt{x}}$ wächst für $x\to 0$ über alle Grenzen.`, min: .5 },
      { a: R`**Berechnen Sie** $\int_{-\infty}^0 e^x dx$.`, l: R`$1$`, w: R`$e^0-e^a$ für $a\to-\infty$`, p: 'integrate(exp(x),(x,-oo,0))', min: 1 },
      { a: R`**Berechnen Sie** $\int_0^1 \frac{1}{\sqrt{x}} dx$ mit der Stammfunktion $F(x)=2\sqrt{x}$.`, l: R`$2$`, w: R`$2-2\sqrt{a}$ für $a\to0$`, p: 'integrate(1/sqrt(x),(x,0,1))', min: 1, afb: 2 },
    ],
  ] },
  { id: 'rotation', name: 'Rotationsvolumen', n: 'eN', saetze: [
    [
      { a: R`Der Graph von $f$ rotiert über $[a;b]$ um die $x$-Achse. **Geben Sie** die Formel für das Volumen **an**.`, l: R`$V=\pi\cdot\int_a^b (f(x))^2 dx$`, min: .5 },
      { a: R`Der Graph von $f(x)=2$ rotiert über $[0;3]$ um die $x$-Achse. **Berechnen Sie** das Volumen.`, l: R`$12\pi$`, w: R`Zylinder: $\pi\cdot2^2\cdot3$`, p: 'pi*2**2*3', min: 1 },
      { a: R`Der Graph von $f(x)=\sqrt{x}$ rotiert über $[0;4]$ um die $x$-Achse. **Berechnen Sie** das Volumen.`, l: R`$8\pi$`, w: R`$\pi\cdot\int_0^4 x dx$`, p: 'pi*integrate(sqrt(x)**2,(x,0,4))', min: 1.5 },
      { a: R`Arda berechnet ein Rotationsvolumen mit $\pi\cdot(\int_a^b f(x) dx)^2$. **Korrigieren Sie**.`, l: R`erst quadrieren, dann integrieren: $\pi\cdot\int_a^b (f(x))^2 dx$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Die Fläche rotiert um die $x$-Achse. **Beschreiben Sie** den Körper mit seinen Maßen.`, l: R`Kegel mit Radius $3$ und Höhe $3$`, p: '3', min: .5,
        bild: { graph: { x: [-1, 5], y: [-1, 4], f: [(x) => x], flaeche: [0, 3], linien: [[[3, 0], [3, 3]]] } } },
      { a: R`Der Graph von $f(x)=x$ rotiert über $[0;3]$ um die $x$-Achse. **Berechnen Sie** das Volumen.`, l: R`$9\pi$`, w: R`$\pi\cdot\frac{1}{3}\cdot3^3$`, p: 'pi*integrate(x**2,(x,0,3))', min: 1 },
      { a: R`Ein Graph rotiert um die $x$-Achse. Welche Fläche hat der Querschnitt senkrecht zur Achse an der Stelle $x$?`, l: R`Kreis mit $A=\pi\cdot(f(x))^2$`, min: 1 },
      { a: R`Die Fläche zwischen $f$ und $g$ ($f\geq g\geq0$) rotiert um die $x$-Achse. **Geben Sie** das Volumen **an**.`, l: R`$V=\pi\cdot\int_a^b ((f(x))^2-(g(x))^2) dx$`, w: 'außen minus innen', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'umkehrfunktion', name: 'Umkehrfunktion', saetze: [
    [
      { a: R`Wie entsteht der Graph der Umkehrfunktion aus dem Graphen von $f$?`, l: R`durch Spiegeln an der Geraden $y=x$`, min: .5 },
      { a: R`**Bestimmen Sie** die Umkehrfunktion von $f(x)=2x+6$.`, l: R`$f^{-1}(x)=\frac{1}{2}x-3$`, w: R`$x=2y+6$ nach $y$ auflösen`, p: 'expand(solve(2*y+6-x,y)[0])', min: 1 },
      { a: R`**Geben Sie** die Umkehrfunktion von $f(x)=e^x$ **an**.`, l: R`$f^{-1}(x)=\ln(x)$`, p: 'ln(x)', min: .5 },
      { a: R`Ist $f(x)=x^2$ auf ganz $\mathbb{R}$ umkehrbar?`, l: R`Nein, denn $f(-1)=f(1)$.`, p: '(-1)**2!=1**2', min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist der Graph von $f$. **Lesen Sie** $f^{-1}(3)$ **ab**.`, l: R`$2$`, w: R`$f(2)=3$`, p: 'loese(x**3/8+2-3,x)', min: 1,
        bild: { graph: { x: [-4, 5], y: [-1, 5], f: [(x) => x ** 3 / 8 + 2] } } },
      { a: R`Es ist $f(3)=7$, $f$ ist umkehrbar. **Geben Sie** $f^{-1}(7)$ **an**.`, l: R`$3$`, p: '3', min: .5 },
      { a: R`**Bestimmen Sie** die Umkehrfunktion von $f(x)=x^2$ für $x\geq0$.`, l: R`$f^{-1}(x)=\sqrt{x}$`, p: 'sqrt(x)', min: .5 },
      { a: R`Es ist $f(2)=5$ und $f'(2)=4$. Welche Steigung hat der Graph von $f^{-1}$ an der Stelle $5$?`, l: R`$\frac{1}{4}$`, w: R`Spiegeln an $y=x$: Kehrwert der Steigung`, p: '1/4', min: 1, afb: 2 },
    ],
  ] },
  { id: 'integralfunktion', name: 'Integralfunktion', saetze: [
    [
      { a: R`**Geben Sie** die Ableitung von $I(x)=\int_a^x f(t) dt$ **an** ($f$ stetig).`, l: R`$I'(x)=f(x)$`, w: 'Hauptsatz', min: .5 },
      { a: R`**Bestimmen Sie** $I(x)=\int_1^x 2t dt$ ohne Integral.`, l: R`$I(x)=x^2-1$`, w: R`Stammfunktion $t^2$`, p: 'integrate(2*t,(t,1,x))', min: 1 },
      { a: R`Welche Nullstelle hat $I(x)=\int_3^x f(t) dt$ immer?`, l: R`$x=3$`, p: '3', min: .5 },
      { a: R`$f$ wechselt bei $x=2$ das Vorzeichen von $+$ nach $-$. Was hat $I(x)=\int_0^x f(t) dt$ dort?`, l: 'einen Hochpunkt', w: R`$I'(x)=f(x)$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist der Graph von $f$. **Bestimmen Sie** $I(2)$ für $I(x)=\int_0^x f(t) dt$.`, l: R`$2$`, w: R`Dreieck: $\frac{1}{2}\cdot2\cdot2$`, p: 'integrate(2-t,(t,0,2))', min: 1,
        bild: { graph: { x: [-2, 5], y: [-2, 4], geraden: [[-1, 2]], nx: '$t$' } } },
      { a: R`**Leiten Sie ab:** $I(x)=\int_2^x e^{t^2} dt$`, l: R`$I'(x)=e^{x^2}$`, p: 'exp(t**2).subs(t,x)', min: .5 },
      { a: R`Es ist $f(t)>0$ für alle $t$. Welches Monotonieverhalten hat $I(x)=\int_0^x f(t) dt$?`, l: 'streng monoton steigend', min: .5 },
      { a: R`Ist $F(x)=x^2+1$ eine Integralfunktion von $f(x)=2x$?`, l: R`Nein, $F$ hat keine Nullstelle.`, w: R`$\int_a^x f(t) dt$ ist bei $x=a$ null.`, p: 'len(loese(x**2+1,x))>0', min: 1, afb: 2 },
    ],
  ] },
] });

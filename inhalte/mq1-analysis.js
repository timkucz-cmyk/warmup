/* Mathe Q1 – e-Funktion und Ableitungsregeln. Datenformat: README.md */
'use strict';
WARMUP.thema('mq1-analysis', { unterthemen: [
  { id: 'efunktion', name: 'e-Funktion und ln', saetze: [
    [
      { a: R`**Geben Sie** die Ableitung von $f(x)=e^x$ **an**.`, l: R`$f'(x)=e^x$`, p: 'diff(exp(x),x)', min: .5 },
      { a: R`**Geben Sie** den Wert von $e^0$ **an**.`, l: R`$1$`, p: 'exp(0)', min: .5 },
      { a: R`**Vereinfachen Sie** $\ln(e^3)$.`, l: R`$3$`, p: 'ln(exp(3))', min: .5 },
      { a: R`**Bestimmen Sie** die Steigung des Graphen von $f(x)=e^x+2x$ im Punkt $P(0|1)$.`, l: R`$3$`, w: R`$f'(0)=e^0+2$`, p: 'diff(exp(x)+2*x,x).subs(x,0)', min: 1 },
    ],
    [
      { a: R`**Vereinfachen Sie** $e^2\cdot e^3$.`, l: R`$e^5$`, p: 'exp(2)*exp(3)', min: .5 },
      { a: R`**Vereinfachen Sie** $(e^x)^2$.`, l: R`$e^{2x}$`, p: 'exp(x)**2', min: .5 },
      { a: R`**Geben Sie** den Wert von $e^{\ln(5)}$ **an**.`, l: R`$5$`, w: R`$\ln$ und e-Funktion heben sich auf.`, p: 'exp(ln(5))', min: .5 },
      { a: R`Yusuf behauptet: $e^x+e^x=e^{2x}$. **Korrigieren Sie**.`, l: R`$e^x+e^x=2e^x$`, p: 'exp(x)+exp(x)', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Gleichung passt zum Graphen?`, wahl: [R`$f(x)=e^{x-2}$`, R`$f(x)=e^x-2$`, R`$f(x)=e^{-x}-2$`], l: R`B: $f(x)=e^x-2$`, w: R`Asymptote $y=-2$, steigend`, p: "'e^x-2'", min: 1,
        bild: { graph: { x: [-5, 3], y: [-3, 4], f: [(x) => Math.exp(x) - 2] } } },
      { a: R`Welchem Wert nähert sich $e^x$ für $x\to-\infty$?`, l: R`$0$`, p: 'limit(exp(x),x,-oo)', min: .5 },
      { a: R`Für welche $x$ ist $\ln(x)$ definiert?`, l: R`für $x>0$`, w: R`$e^y$ ist immer positiv.`, min: .5 },
      { a: R`Hat $f(x)=e^x$ Nullstellen? **Begründen Sie** in einem Satz.`, l: R`Nein, denn $e^x$ ist immer positiv.`, min: 1 },
    ],
    [
      { a: R`**Ergänzen Sie:** $\ln(a)$ ist die Zahl, mit der man …`, l: R`… $e$ potenzieren muss, um $a$ zu erhalten.`, min: .5 },
      { a: R`**Fassen Sie zusammen:** $\ln(2)+\ln(5)$`, l: R`$\ln(10)$`, w: R`$\ln(2\cdot5)$`, p: 'ln(2*5)', min: .5 },
      { a: R`**Bestimmen Sie** $\ln(\frac{1}{e})$.`, l: R`$-1$`, w: R`$\frac{1}{e}=e^{-1}$`, p: 'ln(exp(-1))', min: 1 },
      { a: R`Paul rechnet $\ln(8)-\ln(2)=\ln(6)$. **Korrigieren Sie**.`, l: R`$\ln(8:2)=\ln(4)$`, p: 'ln(8)-ln(2)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'kettenregel', name: 'Kettenregel', saetze: [
    [
      { a: R`**Geben Sie** die Ableitung von $f(x)=u(v(x))$ **an**.`, l: R`$f'(x)=u'(v(x))\cdot v'(x)$`, w: 'äußere mal innere Ableitung', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=e^{3x}$`, l: R`$f'(x)=3e^{3x}$`, p: 'diff(exp(3*x),x)', min: .5 },
      { a: R`**Nennen Sie** die innere Funktion von $f(x)=(x^2-5)^4$ und deren Ableitung.`, l: R`$v(x)=x^2-5$, $v'(x)=2x$`, p: '(x**2-5,diff(x**2-5,x))', min: 1 },
      { a: R`**Leiten Sie ab:** $f(x)=(2x+1)^3$`, l: R`$f'(x)=6(2x+1)^2$`, w: R`$3(2x+1)^2\cdot2$`, p: 'diff((2*x+1)**3,x)', min: 1 },
    ],
    [
      { a: R`**Leiten Sie ab:** $f(x)=e^{-x}$`, l: R`$f'(x)=-e^{-x}$`, p: 'diff(exp(-x),x)', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=e^{x^2}$`, l: R`$f'(x)=2x\cdot e^{x^2}$`, p: 'diff(exp(x**2),x)', min: 1 },
      { a: R`Mila leitet $f(x)=e^{2x+1}$ ab und erhält $e^{2x+1}$. **Korrigieren Sie**.`, l: R`$f'(x)=2e^{2x+1}$`, w: 'innere Ableitung fehlt', p: 'diff(exp(2*x+1),x)', min: 1, afb: 2 },
      { a: R`**Leiten Sie ab:** $f(x)=(x^2+1)^2$`, l: R`$f'(x)=4x\cdot(x^2+1)$`, w: R`$2(x^2+1)\cdot2x$`, p: 'diff((x**2+1)**2,x)', min: 1 },
    ],
    [
      { a: R`**Leiten Sie ab:** $f(x)=4e^{0,5x}$`, l: R`$f'(x)=2e^{0,5x}$`, p: 'diff(4*exp(x/2),x)', min: .5 },
      { a: R`Welche Ableitung hat $f(x)=(5-x)^2$?`, wahl: [R`$2(5-x)$`, R`$-(5-x)^2$`, R`$-2(5-x)$`], l: R`C: $-2(5-x)$`, w: R`innere Ableitung $-1$`, p: 'diff((5-x)**2,x)', min: 1 },
      { a: R`**Bestimmen Sie** $f'(0)$ für $f(x)=e^{-2x}+x$.`, l: R`$-1$`, w: R`$f'(0)=-2+1$`, p: 'diff(exp(-2*x)+x,x).subs(x,0)', min: 1 },
      { a: R`**Bestimmen Sie** eine Stammfunktion von $f(x)=e^{2x}$. **Prüfen Sie** durch Ableiten.`, l: R`$F(x)=\frac{1}{2}e^{2x}$`, p: 'integrate(exp(2*x),x)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'produktregel', name: 'Produktregel', saetze: [
    [
      { a: R`**Geben Sie** die Ableitung von $f(x)=u(x)\cdot v(x)$ **an**.`, l: R`$f'(x)=u'(x)\cdot v(x)+u(x)\cdot v'(x)$`, min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=x\cdot e^x$`, l: R`$f'(x)=(1+x)\cdot e^x$`, w: R`$1\cdot e^x+x\cdot e^x$`, p: 'diff(x*exp(x),x)', min: 1 },
      { a: R`**Klammern Sie** $e^x$ **aus**: $2x\cdot e^x-3e^x$`, l: R`$(2x-3)\cdot e^x$`, p: '2*x*exp(x)-3*exp(x)', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=x^2\cdot e^x$`, l: R`$f'(x)=(x^2+2x)\cdot e^x$`, p: 'diff(x**2*exp(x),x)', min: 1 },
    ],
    [
      { a: R`Braucht man für die Ableitung von $f(x)=5\cdot e^x$ die Produktregel?`, l: R`Nein, die Faktorregel genügt: $f'(x)=5e^x$`, min: .5 },
      { a: R`**Bestimmen Sie** $f'(0)$ für $f(x)=(x+3)\cdot e^x$.`, l: R`$4$`, w: R`$f'(x)=(x+4)\cdot e^x$`, p: 'diff((x+3)*exp(x),x).subs(x,0)', min: 1 },
      { a: R`Ole leitet $f(x)=x^3\cdot e^x$ ab: $f'(x)=3x^2\cdot e^x$. **Korrigieren Sie**.`, l: R`$f'(x)=(3x^2+x^3)\cdot e^x$`, w: R`Summand $u\cdot v'$ fehlt.`, p: 'diff(x**3*exp(x),x)', min: 1, afb: 2 },
      { a: R`**Leiten Sie ab:** $f(x)=x\cdot e^{2x}$`, l: R`$f'(x)=(1+2x)\cdot e^{2x}$`, w: R`$e^{2x}+x\cdot2e^{2x}$`, p: 'diff(x*exp(2*x),x)', min: 1.5 },
    ],
    [
      { a: R`Welche beiden Regeln braucht man, um $f(x)=x\cdot e^{-x}$ abzuleiten?`, l: 'Produktregel und Kettenregel', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=(x-2)\cdot e^{-x}$`, l: R`$f'(x)=(3-x)\cdot e^{-x}$`, w: R`$e^{-x}-(x-2)\cdot e^{-x}$`, p: 'diff((x-2)*exp(-x),x)', min: 1.5 },
      { a: R`Es ist $u(1)=2$, $u'(1)=3$, $v(1)=4$, $v'(1)=5$. **Bestimmen Sie** $f'(1)$ für $f(x)=u(x)\cdot v(x)$.`, l: R`$22$`, w: R`$3\cdot4+2\cdot5=22$`, p: '3*4+2*5', min: 1 },
      { a: R`Ist $F(x)=(x-1)\cdot e^x$ eine Stammfunktion von $f(x)=x\cdot e^x$?`, l: R`Ja, denn $F'(x)=e^x+(x-1)\cdot e^x=x\cdot e^x$.`, p: 'simplify(diff((x-1)*exp(x),x)-x*exp(x))==0', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gleichungen', name: 'e-Gleichungen', saetze: [
    [
      { a: R`**Lösen Sie** $e^x=5$.`, l: R`$x=\ln(5)$`, p: 'loese(exp(x)-5,x)', min: .5 },
      { a: R`**Lösen Sie** $e^{2x}=1$.`, l: R`$x=0$`, w: R`$2x=\ln(1)=0$`, p: 'loese(exp(2*x)-1,x)', min: .5 },
      { a: R`**Lösen Sie** $(x-3)\cdot e^x=0$.`, l: R`$x=3$`, w: R`$e^x$ wird nie null.`, p: 'loese((x-3)*exp(x),x)', min: 1 },
      { a: R`Wie viele Lösungen hat $e^x=-2$? **Begründen Sie** kurz.`, l: R`keine, denn $e^x>0$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Lösen Sie** $e^{3x}=e^{12}$.`, l: R`$x=4$`, w: R`Exponenten vergleichen: $3x=12$`, p: '12/3', min: .5 },
      { a: R`**Lösen Sie** $2e^x=8$.`, l: R`$x=\ln(4)$`, w: R`zuerst durch $2$ teilen`, p: 'loese(2*exp(x)-8,x)', min: .5 },
      { a: R`Emre löst $e^x=4$ und erhält $x=\frac{4}{e}$. **Korrigieren Sie**.`, l: R`$x=\ln(4)$`, w: R`$x$ steht im Exponenten, also logarithmieren.`, p: 'loese(exp(x)-4,x)', min: 1, afb: 2 },
      { a: R`**Lösen Sie** $e^{2x}=7$.`, l: R`$x=\frac{1}{2}\ln(7)$`, w: R`$2x=\ln(7)$`, p: 'ln(7)/2', min: 1 },
    ],
    [
      { a: R`**Lösen Sie** $\ln(x)=2$.`, l: R`$x=e^2$`, p: 'loese(ln(x)-2,x)', min: .5 },
      { a: R`**Lösen Sie** $e^{x-1}=1$.`, l: R`$x=1$`, w: R`$x-1=0$`, p: 'loese(exp(x-1)-1,x)', min: .5 },
      { a: R`**Lösen Sie** $x^2\cdot e^x-4e^x=0$.`, l: R`$x_1=-2$, $x_2=2$`, w: R`$(x^2-4)\cdot e^x=0$`, p: 'loese((x**2-4)*exp(x),x)', min: 1.5 },
      { a: R`**Lösen Sie** $e^{2x}-3e^x=0$.`, l: R`$x=\ln(3)$`, w: R`$e^x\cdot(e^x-3)=0$`, p: 'ln(3)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Gezeigt sind $f(x)=e^x$ und $y=4$. **Geben Sie** die Stelle des Schnittpunkts $S$ exakt **an**.`, l: R`$x=\ln(4)$`, w: R`$\ln(4)\approx1,4$`, p: 'loese(exp(x)-4,x)', min: .5,
        bild: { graph: { x: [-3, 3], y: [-1, 5], f: [(x) => Math.exp(x)], geraden: [[0, 4]], punkte: { S: [Math.log(4), 4] } } } },
      { a: R`**Lösen Sie** $5-e^x=2$.`, l: R`$x=\ln(3)$`, w: R`$e^x=3$`, p: 'loese(5-exp(x)-2,x)', min: 1 },
      { a: R`**Lösen Sie** $e^{-x}=\frac{1}{e}$.`, l: R`$x=1$`, w: R`$\frac{1}{e}=e^{-1}$`, p: 'loese(exp(-x)-exp(-1),x)', min: 1 },
      { a: R`Zwischen welchen beiden ganzen Zahlen liegt $\ln(10)$? ($e\approx2,7$)`, l: R`zwischen $2$ und $3$`, w: R`$e^2\approx7$, $e^3\approx20$`, p: '(floor(ln(10)),floor(ln(10))+1)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'extrema', name: 'Extrem- und Wendepunkte mit e', saetze: [
    [
      { a: R`Es ist $f'(x)=(x-2)\cdot e^x$. **Bestimmen Sie** die Extremstelle von $f$.`, l: R`$x=2$`, w: R`$e^x\neq0$`, p: 'loese((x-2)*exp(x),x)', min: .5 },
      { a: R`Es ist $f'(x)=(x-2)\cdot e^x$. Hat $f$ bei $x=2$ einen Hoch- oder einen Tiefpunkt?`, l: R`Tiefpunkt, $f'$ wechselt von $-$ nach $+$.`, min: 1 },
      { a: R`Warum bestimmt bei $f'(x)=(x+5)\cdot e^x$ allein die Klammer das Vorzeichen?`, l: R`weil $e^x$ immer positiv ist`, min: .5 },
      { a: R`Der Graph von $f(x)=x\cdot e^x$ hat bei $x=-1$ einen Tiefpunkt. **Geben Sie** seine Koordinaten **an**.`, l: R`$(-1|-e^{-1})$`, p: 'V(-1,-exp(-1))', min: 1 },
    ],
    [
      { a: R`**Nennen Sie** die notwendige Bedingung für eine Wendestelle.`, l: R`$f''(x)=0$`, min: .5 },
      { a: R`Es ist $f''(x)=(x^2-9)\cdot e^x$. **Bestimmen Sie** die Wendestellen von $f$.`, l: R`$x_1=-3$, $x_2=3$`, w: 'beides Nullstellen mit Vorzeichenwechsel', p: 'loese((x**2-9)*exp(x),x)', min: 1 },
      { a: R`Hat der Graph von $f(x)=e^x$ Extrempunkte?`, l: R`Nein, denn $f'(x)=e^x$ wird nie null.`, min: .5 },
      { a: R`Es ist $f''(x)=(x-1)^2\cdot e^x$. Hat $f$ bei $x=1$ eine Wendestelle?`, l: R`Nein, $f''$ wechselt dort das Vorzeichen nicht.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist der Graph von $f(x)=3x\cdot e^{1-x}$. **Lesen Sie** den Hochpunkt **ab**.`, l: R`$(1|3)$`, w: R`$f(1)=3\cdot e^0=3$`, p: 'V(1,3*1*exp(1-1))', min: .5,
        bild: { graph: { x: [-1, 7], y: [-2, 4], f: [(x) => 3 * x * Math.exp(1 - x)] } } },
      { a: R`**Bestimmen Sie** die Extremstelle von $f(x)=e^x-x$.`, l: R`$x=0$`, w: R`$f'(x)=e^x-1=0$`, p: 'loese(diff(exp(x)-x,x),x)', min: 1 },
      { a: R`Welchem Wert nähert sich $f(x)=x\cdot e^{-x}$ für $x\to\infty$?`, l: R`$0$`, w: R`$e^{-x}$ fällt schneller, als $x$ wächst.`, p: 'limit(x*exp(-x),x,oo)', min: .5 },
      { a: R`Es ist $f'(x)=(1-x)\cdot e^{-x}$. **Bestimmen Sie** die Wendestelle von $f$.`, l: R`$x=2$`, w: R`$f''(x)=(x-2)\cdot e^{-x}$`, p: 'loese(diff((1-x)*exp(-x),x),x)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'wachstum', name: R`Exponentielles Wachstum`, saetze: [
    [
      { a: R`Ein Bestand wird durch $f(t)=50\cdot e^{0,2t}$ beschrieben. **Geben Sie** den Anfangsbestand **an**.`, l: R`$50$`, w: R`$e^0=1$`, p: '50*exp(0)', min: .5 },
      { a: R`Beschreibt $f(t)=80\cdot e^{-0,3t}$ Wachstum oder Zerfall? Woran erkennt man das?`, l: R`Zerfall, der Faktor $k=-0,3$ ist negativ.`, min: .5 },
      { a: R`**Bestimmen Sie** die momentane Änderungsrate $f'(t)$ für $f(t)=40\cdot e^{0,5t}$.`, l: R`$f'(t)=20\cdot e^{0,5t}$`, p: 'diff(40*exp(t/2),t)', min: 1 },
      { a: R`Ein Bestand wächst mit $e^{kt}$. **Geben Sie** die Formel für die Verdopplungszeit **an**.`, l: R`$t=\frac{\ln(2)}{k}$`, w: R`$e^{kt}=2$`, p: 'ln(2)/k', min: 1 },
    ],
    [
      { a: R`Ein Stoff zerfällt mit $e^{-0,1t}$ ($t$ in Tagen). **Bestimmen Sie** die Halbwertszeit mit $\ln(2)\approx0,7$.`, l: R`$7$ Tage`, w: R`$0,7:0,1=7$`, p: '0.7/0.1', min: 1 },
      { a: R`Für einen Bestand gilt $f'(t)=0,05\cdot f(t)$. Wie groß ist die Änderungsrate beim Bestand $200$?`, l: R`$10$`, w: R`$0,05\cdot200=10$`, p: '0.05*200', min: .5 },
      { a: R`**Schreiben Sie** $f(t)=100\cdot2^t$ mit der Basis $e$.`, l: R`$f(t)=100\cdot e^{\ln(2)\cdot t}$`, w: R`$2=e^{\ln(2)}$`, p: '100*exp(ln(2)*t)', min: 1 },
      { a: R`Der Anfangsbestand wird verdoppelt, $k$ bleibt gleich. Ändert sich die Verdopplungszeit?`, l: R`Nein, sie hängt nur von $k$ ab.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Lesen Sie** die Halbwertszeit **ab**.`, l: R`$2 h$`, w: R`von $8$ auf $4$`, p: '2', min: .5,
        bild: { graph: { x: [0, 8], y: [0, 8], ey: 2, f: [(x) => 8 * 2 ** (-x / 2)], nx: '$t$ in h', ny: '$f(t)$ in mg' } } },
      { a: R`Ein Bestand wächst mit $f(t)=3\cdot e^{kt}$, es ist $f(2)=12$. **Bestimmen Sie** $k$.`, l: R`$k=\frac{1}{2}\ln(4)=\ln(2)$`, w: R`$e^{2k}=4$`, p: 'ln(12/3)/2', min: 1.5, afb: 2 },
      { a: R`Welchem Wert nähert sich $f(t)=20-15e^{-t}$ auf lange Sicht?`, l: R`$20$`, w: R`$e^{-t}$ geht gegen $0$.`, p: 'limit(20-15*exp(-t),t,oo)', min: .5 },
      { a: R`**Bestimmen Sie** den Anfangswert von $f(t)=20-15e^{-t}$.`, l: R`$5$`, w: R`$20-15=5$`, p: '20-15*exp(0)', min: .5 },
    ],
  ] },
] });

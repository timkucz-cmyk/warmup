/* Mathe 10 – Gleichungen und Funktionen. Datenformat: README.md */
'use strict';
WARMUP.thema('m10-gleichungen', { unterthemen: [
  { id: 'linear', name: 'Lineare Gleichungen und LGS', saetze: [
    [
      { a: R`**Löse** $3x-7=11$.`, l: R`$x=6$`, w: R`$3x=18$`, p: 'loese(3*x-7-11,x)', min: .5 },
      { a: R`**Löse** $5x+2=3x+10$.`, l: R`$x=4$`, w: R`$2x=8$`, p: 'loese(5*x+2-(3*x+10),x)', min: 1 },
      { a: R`**Löse** das LGS: $y=2x$ und $x+y=9$`, l: R`$x=3$, $y=6$`, w: R`Einsetzen: $3x=9$`, p: '9/(1+2),2*9/(1+2)', min: 1 },
      { a: R`Wie viele Lösungen hat die Gleichung $2x+3=2x+5$?`, l: 'keine', w: R`$2x$ subtrahieren: Aus $3$ wird nie $5$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** die drei rechnerischen Verfahren zum Lösen eines LGS.`, l: 'Einsetzungs-, Gleichsetzungs- und Additionsverfahren', min: .5 },
      { a: R`**Löse** das LGS: $x+y=10$ und $x-y=4$`, l: R`$x=7$, $y=3$`, w: R`Addieren: $2x=14$`, p: '(10+4)/2,(10-4)/2', min: 1 },
      { a: R`**Löse** $\frac{x}{4}+1=3$.`, l: R`$x=8$`, w: R`$\frac{x}{4}=2$`, p: 'loese(x/4+1-3,x)', min: .5 },
      { a: R`Jule löst $4x=2x+6$ und erhält $x=1$. **Korrigiere**.`, l: R`$x=3$`, w: R`$2x$ subtrahieren: $2x=6$`, p: 'loese(4*x-2*x-6,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Lösung des LGS **ab**.`, l: R`$x=2$, $y=3$`, w: 'Schnittpunkt der Geraden', p: '2,3', min: .5, bild: { graph: { x: [-2, 6], y: [-1, 5], geraden: [[1, 1], [-.5, 4]] } } },
      { a: R`**Löse** $2(x-3)=8$.`, l: R`$x=7$`, w: R`$x-3=4$`, p: 'loese(2*(x-3)-8,x)', min: .5 },
      { a: R`Ist $(1|4)$ eine Lösung des LGS $x+y=5$ und $2x-y=2$?`, l: R`Nein, $2\cdot 1-4=-2$.`, p: '(1+4==5) and (2*1-4==2)', min: 1 },
      { a: R`Zwei Geraden sind parallel und verschieden. Wie viele Lösungen hat das zugehörige LGS?`, l: 'keine', w: 'Es gibt keinen Schnittpunkt.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'quadratisch', name: 'Quadratische Gleichungen', saetze: [
    [
      { a: R`**Löse** $x^2=49$.`, l: R`$x_1=7$, $x_2=-7$`, p: 'loese(x**2-49,x)', min: .5 },
      { a: R`**Löse** $x(x-5)=0$.`, l: R`$x_1=0$, $x_2=5$`, w: 'Satz vom Nullprodukt', p: 'loese(x*(x-5),x)', min: .5 },
      { a: R`**Gib** die Lösungsformel für $x^2+px+q=0$ **an**.`, l: R`$x_{1|2}=-\frac{p}{2}\pm\sqrt{\left(\frac{p}{2}\right)^2-q}$`, min: 1 },
      { a: R`Sami löst $x^2=6x$, indem er durch $x$ teilt, und erhält nur $x=6$. **Nenne** die fehlende Lösung.`, l: R`$x=0$`, w: R`$x(x-6)=0$`, p: 'min(loese(x**2-6*x,x))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Löse** $x^2+6x+5=0$.`, l: R`$x_1=-1$, $x_2=-5$`, w: R`$-3\pm\sqrt{9-5}$`, p: 'loese(x**2+6*x+5,x)', min: 1.5 },
      { a: R`Wie viele Lösungen hat $x^2=-9$?`, l: 'keine reelle Lösung', w: 'Quadrate sind nie negativ.', min: .5 },
      { a: R`**Gib** $p$ und $q$ **an**: $x^2-8x+3=0$`, l: R`$p=-8$, $q=3$`, p: '-8,3', min: .5 },
      { a: R`**Löse** $(x-2)^2=16$.`, l: R`$x_1=6$, $x_2=-2$`, w: R`$x-2=\pm 4$`, p: 'loese((x-2)**2-16,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Lösungen der Gleichung $x^2-2x-3=0$ am Graphen von $f(x)=x^2-2x-3$ **ab**.`, l: R`$x_1=-1$, $x_2=3$`, w: 'Nullstellen', p: 'loese(x**2-2*x-3,x)', min: .5, bild: { graph: { x: [-3, 5], y: [-5, 2], f: [(x) => x * x - 2 * x - 3] } } },
      { a: R`**Bringe** $2x^2-12x+10=0$ in die Normalform.`, l: R`$x^2-6x+5=0$`, w: R`durch $2$ teilen`, p: 'expand((2*x**2-12*x+10)/2)', min: .5 },
      { a: R`Welche Gleichung hat genau eine Lösung?`, wahl: [R`$x^2+4=0$`, R`$(x+4)^2=0$`, R`$x^2-4=0$`], l: R`B: $(x+4)^2=0$`, w: R`nur $x=-4$`, p: "'(x+4)^2=0'", min: 1 },
      { a: R`**Gib** eine quadratische Gleichung mit den Lösungen $2$ und $-3$ **an**.`, l: R`z. B. $(x-2)(x+3)=0$`, w: 'Satz vom Nullprodukt', p: '(x-2)*(x+3)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'hoeher', name: 'Ausklammern und biquadratisch', saetze: [
    [
      { a: R`**Klammere** $x$ so oft wie möglich **aus**: $x^3-4x^2$`, l: R`$x^2(x-4)$`, p: 'x**3-4*x**2', min: .5 },
      { a: R`**Löse** $x^3-4x=0$.`, l: R`$x_1=0$, $x_2=2$, $x_3=-2$`, w: R`$x(x^2-4)=0$`, p: 'loese(x**3-4*x,x)', min: 1 },
      { a: R`Welche Substitution hilft bei $x^4-5x^2+4=0$?`, l: R`$z=x^2$`, w: R`$z^2-5z+4=0$`, p: "'z=x^2'", min: .5 },
      { a: R`Die Substitution $z=x^2$ liefert $z_1=1$ und $z_2=4$. **Gib** alle Lösungen für $x$ **an**.`, l: R`$1$; $-1$; $2$; $-2$`, w: R`$x^2=1$ oder $x^2=4$`, p: 'loese((x**2-1)*(x**2-4),x)', min: 1, afb: 2 },
    ],
    [
      { a: R`Wann ist ein Produkt gleich null?`, l: 'wenn mindestens ein Faktor null ist', min: .5 },
      { a: R`**Löse** $x^2(x+3)=0$.`, l: R`$x_1=0$, $x_2=-3$`, p: 'loese(x**2*(x+3),x)', min: .5 },
      { a: R`Die Substitution $z=x^2$ liefert $z_1=9$ und $z_2=-1$. **Gib** alle reellen Lösungen für $x$ **an**.`, l: R`$x_1=3$, $x_2=-3$`, w: R`$x^2=-1$ hat keine Lösung.`, p: 'loese((x**2-9)*(x**2+1),x)', min: 1, afb: 2 },
      { a: R`**Schreibe** $x^4-7x^2+6=0$ mit $z=x^2$ um.`, l: R`$z^2-7z+6=0$`, p: 'z**2-7*z+6', min: .5 },
    ],
    [
      { a: R`Welches Verfahren passt am besten zu $x^3+2x^2-3x=0$?`, wahl: [R`Substitution $z=x^2$`, 'durch $x$ teilen', R`$x$ ausklammern`], l: R`C: $x$ ausklammern`, w: R`Beim Teilen geht $x=0$ verloren.`, min: 1 },
      { a: R`**Löse** $x^4=16$.`, l: R`$x_1=2$, $x_2=-2$`, p: 'loese(x**4-16,x)', min: .5 },
      { a: R`**Löse** $(x-1)(x^2-9)=0$.`, l: R`$x_1=1$, $x_2=3$, $x_3=-3$`, p: 'loese((x-1)*(x**2-9),x)', min: 1 },
      { a: R`Wie viele Lösungen kann eine biquadratische Gleichung höchstens haben?`, l: R`$4$`, w: R`zwei Werte für $z$, je zwei für $x$`, p: '2*2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'potenz', name: 'Potenz- und Exponentialgleichungen', saetze: [
    [
      { a: R`**Löse** $x^3=27$.`, l: R`$x=3$`, p: '27**B(1,3)', min: .5 },
      { a: R`**Löse** $3^x=27$.`, l: R`$x=3$`, w: R`$27=3^3$`, p: 'log(27,3)', min: .5 },
      { a: R`Bei welcher Gleichung hilft ein Logarithmus: $x^5=20$ oder $5^x=20$?`, l: R`$5^x=20$`, w: 'Die Variable steht im Exponenten.', p: "'5^x=20'", min: .5 },
      { a: R`Wie viele Lösungen hat $x^4=5$, wie viele $x^3=5$?`, l: R`$x^4=5$ hat zwei, $x^3=5$ hat eine Lösung.`, w: R`$x=\pm\sqrt[4]{5}$ und $x=\sqrt[3]{5}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Löse** $x^3=-8$.`, l: R`$x=-2$`, w: R`$(-2)^3=-8$`, p: 'loese(x**3+8,x)', min: .5 },
      { a: R`**Löse** $2x^4=162$.`, l: R`$x_1=3$, $x_2=-3$`, w: R`$x^4=81$`, p: 'loese(2*x**4-162,x)', min: 1 },
      { a: R`**Löse** $2^{x-1}=8$.`, l: R`$x=4$`, w: R`$x-1=3$`, p: 'log(8,2)+1', min: 1 },
      { a: R`Mila löst $x^4=16$ und schreibt nur $x=2$. **Ergänze** ihre Lösung.`, l: R`$x=-2$ fehlt.`, w: R`$(-2)^4=16$`, p: '-(16**B(1,4))', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Gleichung hat keine reelle Lösung?`, wahl: [R`$x^3=-1$`, R`$x^4=-1$`, R`$2^x=\frac{1}{2}$`], l: R`B: $x^4=-1$`, w: 'Gerade Potenzen sind nie negativ.', p: "'x^4=-1'", min: 1 },
      { a: R`**Löse** $\sqrt{x}=6$.`, l: R`$x=36$`, w: 'quadrieren', p: '6**2', min: .5 },
      { a: R`**Gib** die Lösung von $7^x=30$ als Logarithmus **an**.`, l: R`$x=\log_7(30)$`, p: 'log(30,7)', min: .5 },
      { a: R`Ein Guthaben wächst in $2$ Jahren von $100 €$ auf $121 €$. **Bestimme** den jährlichen Wachstumsfaktor $a$.`, l: R`$a=1,1$`, w: R`$a^2=1,21$ und $a>0$`, p: 'sqrt(121/100)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'ganzrational', name: 'Ganzrationale Funktionen', saetze: [
    [
      { a: R`**Gib** den Grad von $f(x)=2x^3-5x+1$ **an**.`, l: R`$3$`, w: 'höchster Exponent', p: '3', min: .5 },
      { a: R`Ist der Graph von $f(x)=x^4-3x^2+2$ symmetrisch? Wenn ja, wozu?`, l: R`ja, zur $y$-Achse`, w: 'nur gerade Exponenten', min: .5 },
      { a: R`Wo schneidet der Graph von $f(x)=x^3+4x-6$ die $y$-Achse?`, l: R`in $(0|-6)$`, p: 'V(0,0**3+4*0-6)', min: .5 },
      { a: R`Von wo nach wo verläuft der Graph von $f(x)=-x^3+2x$ (von links nach rechts)?`, l: 'von links oben nach rechts unten', w: R`$-x^3$ bestimmt den Verlauf.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Symmetrie hat der Graph?`, l: 'punktsymmetrisch zum Ursprung', min: .5, bild: { graph: { x: [-4, 4], y: [-4, 4], ey: 2, f: [(x) => x ** 3 - 4 * x] } } },
      { a: R`Woran erkennst du an der Funktionsgleichung Punktsymmetrie zum Ursprung?`, l: R`Es kommen nur ungerade Exponenten von $x$ vor.`, min: .5 },
      { a: R`**Berechne** $f(-1)$ für $f(x)=x^3-2x^2+5$.`, l: R`$f(-1)=2$`, w: R`$-1-2+5$`, p: '(-1)**3-2*(-1)**2+5', min: 1 },
      { a: R`Wie viele Nullstellen kann eine ganzrationale Funktion 3. Grades höchstens haben?`, l: R`$3$`, p: '3', min: .5 },
    ],
    [
      { a: R`Welche Funktion hat einen Graphen, der von links unten nach rechts oben verläuft?`, wahl: [R`$f(x)=x^4-x$`, R`$f(x)=-2x^3+1$`, R`$f(x)=x^3-4x^2$`], l: R`C: $f(x)=x^3-4x^2$`, w: 'ungerader Grad, positiver Leitkoeffizient', p: "'x^3-4x^2'", min: 1 },
      { a: R`**Nenne** den Leitkoeffizienten von $f(x)=7x^2-3x^4+1$.`, l: R`$-3$`, w: R`Er gehört zu $x^4$.`, p: '-3', min: .5 },
      { a: R`**Bestimme** die Nullstellen von $f(x)=x(x-1)(x+4)$.`, l: R`$0$; $1$; $-4$`, p: 'loese(x*(x-1)*(x+4),x)', min: .5 },
      { a: R`Ist der Graph von $f(x)=x^3+x+2$ punktsymmetrisch zum Ursprung? **Begründe** kurz.`, l: R`Nein, denn $f(0)=2\neq 0$.`, w: R`$2=2x^0$, der Exponent $0$ ist gerade.`, p: '0**3+0+2==0', min: 1, afb: 2 },
    ],
  ] },
  { id: 'veraendern', name: 'Verschieben, Strecken, Spiegeln', saetze: [
    [
      { a: R`Wie entsteht der Graph von $g(x)=(x-3)^2$ aus der Normalparabel?`, l: R`Verschiebung um $3$ nach rechts`, min: .5 },
      { a: R`Der Graph von $f(x)=x^3$ wird um $2$ nach unten verschoben. **Gib** die neue Funktionsgleichung **an**.`, l: R`$g(x)=x^3-2$`, p: 'x**3-2', min: .5 },
      { a: R`Wie entsteht der Graph von $-f(x)$ aus dem Graphen von $f$?`, l: R`Spiegelung an der $x$-Achse`, min: .5 },
      { a: R`Der Punkt $P(2|3)$ liegt auf dem Graphen von $f$. Welcher Punkt liegt dann sicher auf dem Graphen von $g(x)=f(x)+4$?`, l: R`$(2|7)$`, w: R`$y$-Wert plus $4$`, p: 'V(2,3+4)', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Graph ist eine verschobene Normalparabel. **Gib** die Funktionsgleichung **an**.`, l: R`$f(x)=(x-2)^2+1$`, w: R`Scheitelpunkt $S(2|1)$`, p: '(x-2)**2+1', min: 1, bild: { graph: { x: [-1, 6], y: [-1, 5], f: [(x) => (x - 2) ** 2 + 1] } } },
      { a: R`Was bewirkt der Faktor $3$ in $g(x)=3\cdot f(x)$?`, l: R`Streckung in $y$-Richtung mit dem Faktor $3$`, min: .5 },
      { a: R`**Gib** den Scheitelpunkt von $f(x)=(x+5)^2+1$ **an**.`, l: R`$S(-5|1)$`, p: 'V(-5,1)', min: .5 },
      { a: R`Ole sagt: Der Graph von $(x+2)^2$ ist die um $2$ nach rechts verschobene Normalparabel. **Korrigiere**.`, l: R`Verschiebung um $2$ nach links`, w: R`Nullstelle bei $x=-2$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wie entsteht der Graph von $g(x)=f(-x)$ aus dem Graphen von $f$?`, l: R`Spiegelung an der $y$-Achse`, min: .5 },
      { a: R`Die Normalparabel wird um $1$ nach links und um $4$ nach oben verschoben. Welche Gleichung passt?`, wahl: [R`$y=(x+1)^2+4$`, R`$y=(x-1)^2+4$`, R`$y=(x+4)^2+1$`], l: R`A: $y=(x+1)^2+4$`, p: '(x+1)**2+4', min: 1 },
      { a: R`Ist die Parabel zu $f(x)=0,5x^2$ breiter oder schmaler als die Normalparabel?`, l: 'breiter', w: R`Alle $y$-Werte werden halbiert.`, min: .5 },
      { a: R`Der Graph von $f(x)=x^2$ wird an der $x$-Achse gespiegelt und dann um $3$ nach oben verschoben. **Gib** die neue Gleichung **an**.`, l: R`$g(x)=-x^2+3$`, p: '-x**2+3', min: 1, afb: 2 },
    ],
  ] },
] });

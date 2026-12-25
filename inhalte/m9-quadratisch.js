/* Mathe 9 – Quadratische Funktionen und Gleichungen. Datenformat: README.md */
'use strict';
(() => {
// Graph einer Funktion f im Bereich x, y
const graph = (x, y, f, mehr) => ({ graph: { x, y, f: [f], ...mehr } });

WARMUP.thema('m9-quadratisch', { unterthemen: [
  { id: 'normalparabel', name: 'Normalparabel, Streckfaktor', saetze: [
    [
      { a: R`Wie heißt der Graph von $f(x)=x^2$?`, l: 'Normalparabel', min: .5 },
      { a: R`Es ist $f(x)=x^2$. **Berechne** $f(-3)$.`, l: R`$f(-3)=9$`, w: R`$(-3)\cdot(-3)$`, p: '(-3)**2', min: .5 },
      { a: R`Wie ist die Parabel zu $f(x)=-2x^2$ geöffnet?`, wahl: ['nach oben und breiter als die Normalparabel', 'nach unten und schmaler als die Normalparabel', 'nach unten und breiter als die Normalparabel'], l: 'B: nach unten und schmaler als die Normalparabel', min: 1 },
      { a: R`Liegt der Punkt $P(4|8)$ auf dem Graphen von $f(x)=\frac{1}{2}x^2$?`, l: R`Ja, $\frac{1}{2}\cdot 4^2=8$.`, p: 'B(1,2)*4**2==8', min: 1 },
    ],
    [
      { a: R`Die Parabel gehört zu $f(x)=a\cdot x^2$. **Bestimme** $a$.`, l: R`$a=2$`, w: R`$P(1|2)$: $a\cdot 1^2=2$`, p: '2/1**2', min: 1, bild: graph([-3, 3], [-1, 6], (x) => 2 * x * x, { punkte: { P: [1, 2] } }) },
      { a: R`Welche Achse ist die Symmetrieachse der Normalparabel?`, l: R`die $y$-Achse`, min: .5 },
      { a: R`Für welche $a$ ist der Graph von $f(x)=a\cdot x^2$ nach unten geöffnet?`, l: R`für $a<0$`, p: "'a<0'", min: .5 },
      { a: R`Der Punkt $P(3|18)$ liegt auf dem Graphen von $f(x)=a\cdot x^2$. **Berechne** $a$.`, l: R`$a=2$`, w: R`$18=9a$`, p: '18/3**2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die fehlenden Werte für $f(x)=x^2-1$.`, l: R`$3$, $-1$, $8$`, p: '((-2)**2-1,0**2-1,3**2-1)', min: 1, bild: { tabelle: [['$x$', '$-2$', '$0$', '$3$'], ['$f(x)$', '?', '?', '?']] } },
      { a: R`Welche Parabel ist am breitesten?`, wahl: [R`$y=3x^2$`, R`$y=-x^2$`, R`$y=0,2x^2$`], l: R`C: $y=0,2x^2$`, w: R`$|a|$ ist am kleinsten.`, p: "'y=0,2x^2'", min: .5 },
      { a: R`An welchen Stellen hat $f(x)=x^2$ den Wert $16$?`, l: R`$x=-4$ und $x=4$`, p: 'loese(x**2-16,x)', min: .5 },
      { a: R`Lea sagt: „Bei $f(x)=-x^2$ ist $f(-2)=4$.“ **Korrigiere**.`, l: R`$f(-2)=-(-2)^2=-4$`, w: 'erst quadrieren, dann das Minus davor', p: '-(-2)**2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'scheitelform', name: 'Scheitelpunktform', saetze: [
    [
      { a: R`**Gib** den Scheitelpunkt von $f(x)=(x-4)^2+1$ **an**.`, l: R`$S(4|1)$`, p: 'V(4,1)', min: .5 },
      { a: R`**Gib** die Gleichung der verschobenen Normalparabel **an**.`, l: R`$f(x)=(x-1)^2-3$`, w: R`Scheitelpunkt $S(1|-3)$`, p: '(x-1)**2-3', min: 1, bild: graph([-2, 4], [-4, 3], (x) => (x - 1) ** 2 - 3) },
      { a: R`Die Normalparabel wird um $2$ nach links und um $5$ nach oben verschoben. **Gib** die Gleichung **an**.`, l: R`$f(x)=(x+2)^2+5$`, p: '(x+2)**2+5', min: 1 },
      { a: R`Hat $f(x)=-(x-3)^2+2$ im Scheitelpunkt ein Maximum oder ein Minimum?`, l: R`Maximum, denn die Parabel ist nach unten geöffnet.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Mio liest aus $f(x)=(x+3)^2-2$ den Scheitelpunkt $S(3|-2)$ ab. **Korrigiere**.`, l: R`$S(-3|-2)$`, w: R`$x+3=x-(-3)$`, p: 'V(-3,-2)', min: 1, afb: 2 },
      { a: R`**Gib** die Gleichung der Normalparabel mit dem Scheitelpunkt $S(5|0)$ **an**.`, l: R`$f(x)=(x-5)^2$`, p: '(x-5)**2', min: .5 },
      { a: R`Wie entsteht der Graph von $f(x)=x^2-6$ aus der Normalparabel?`, l: R`Verschiebung um $6$ nach unten`, min: .5 },
      { a: R`**Gib** die Gleichung der Symmetrieachse von $f(x)=2(x-7)^2+1$ **an**.`, l: R`$x=7$`, p: '7', min: .5 },
    ],
    [
      { a: R`**Lies** den Scheitelpunkt der Parabel **ab**.`, l: R`$S(-2|4)$`, p: 'V(-2,4)', min: .5, bild: graph([-5, 2], [-1, 5], (x) => 4 - (x + 2) ** 2) },
      { a: R`In $f(x)=a(x-d)^2+e$: Welche Buchstaben geben den Scheitelpunkt an?`, l: R`$S(d|e)$`, p: "'S(d|e)'", min: .5 },
      { a: R`**Berechne** für $f(x)=2(x-1)^2+3$ den Wert $f(3)$.`, l: R`$11$`, w: R`$2\cdot 2^2+3$`, p: '2*(3-1)**2+3', min: 1 },
      { a: R`Welche Gleichung gehört zu einer nach unten geöffneten Parabel mit $S(2|-1)$?`, wahl: [R`$y=-(x+2)^2-1$`, R`$y=(x-2)^2-1$`, R`$y=-(x-2)^2-1$`], l: R`C: $y=-(x-2)^2-1$`, p: '-(x-2)**2-1', min: 1 },
    ],
    [
      { a: R`Eine Parabel hat den Scheitelpunkt $S(1|2)$ und geht durch $P(2|5)$. **Bestimme** $a$ in $f(x)=a(x-1)^2+2$.`, l: R`$a=3$`, w: R`$5=a\cdot 1^2+2$`, p: '(5-2)/(2-1)**2', min: 1.5, afb: 2 },
      { a: R`Wie viele Nullstellen hat $f(x)=(x-2)^2+3$?`, l: 'keine', w: 'Scheitelpunkt über der $x$-Achse, nach oben geöffnet', min: 1 },
      { a: R`**Nenne** den kleinsten Funktionswert von $f(x)=(x+6)^2-4$.`, l: R`$-4$`, w: R`bei $x=-6$`, p: '-4', min: .5 },
      { a: R`Die Parabel zu $y=(x-1)^2$ wird um $3$ nach rechts verschoben. **Gib** die neue Gleichung **an**.`, l: R`$y=(x-4)^2$`, p: '(x-1-3)**2', min: 1 },
    ],
  ] },
  { id: 'normalform', name: 'Normalform, quadr. Ergänzung', saetze: [
    [
      { a: R`**Löse** die Klammer **auf** und fasse zusammen: $(x+3)^2-4$`, l: R`$x^2+6x+5$`, w: R`$x^2+6x+9-4$`, p: 'expand((x+3)**2-4)', min: 1 },
      { a: R`Welche Zahl ergänzt $x^2+8x$ zu einem vollständigen Quadrat?`, l: R`$16$`, w: R`$(\frac{8}{2})^2$`, p: '(8/2)**2', min: .5 },
      { a: R`**Schreibe** als Quadrat: $x^2-10x+25$`, l: R`$(x-5)^2$`, p: 'x**2-10*x+25', min: .5 },
      { a: R`**Bringe** $f(x)=x^2+4x+7$ in Scheitelpunktform.`, l: R`$f(x)=(x+2)^2+3$`, w: R`$x^2+4x+4-4+7$`, p: 'x**2+4*x+7', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Ergänze:** $x^2-6x+\ldots=(x-\ldots)^2$`, l: R`$x^2-6x+9=(x-3)^2$`, p: 'x**2-6*x+(6/2)**2', min: .5 },
      { a: R`**Bestimme** den Scheitelpunkt von $f(x)=x^2-6x+10$.`, l: R`$S(3|1)$`, w: R`$(x-3)^2-9+10$`, p: 'V(6/2,10-(6/2)**2)', min: 1.5, afb: 2 },
      { a: R`Wo schneidet der Graph von $f(x)=x^2-5x+3$ die $y$-Achse?`, l: R`in $P(0|3)$`, w: R`$f(0)=3$`, p: 'V(0,0**2-5*0+3)', min: .5 },
      { a: R`Welche Form hat $f(x)=x^2+2x-8$?`, wahl: ['Scheitelpunktform', 'Normalform', 'faktorisierte Form'], l: 'B: Normalform', min: .5 },
    ],
    [
      { a: R`Ist $(x-2)^2+1$ dasselbe wie $x^2-4x+5$?`, l: R`Ja, $(x-2)^2+1=x^2-4x+4+1$.`, p: 'expand((x-2)**2+1)==expand(x**2-4*x+5)', min: 1 },
      { a: R`Kaya formt um: $x^2+6x+2=(x+3)^2+2$. **Korrigiere**.`, l: R`$x^2+6x+2=(x+3)^2-7$`, w: R`Die ergänzte $9$ muss wieder abgezogen werden.`, p: 'x**2+6*x+2', min: 1.5, afb: 2 },
      { a: R`**Löse** die Klammer **auf**: $f(x)=2(x-1)^2$`, l: R`$f(x)=2x^2-4x+2$`, w: R`$2(x^2-2x+1)$`, p: 'expand(2*(x-1)**2)', min: 1 },
    ],
  ] },
  { id: 'nullstellen', name: 'Nullstellen, faktorisierte Form', saetze: [
    [
      { a: R`**Gib** die Nullstellen von $f(x)=(x-2)(x+5)$ **an**.`, l: R`$x_1=2$, $x_2=-5$`, p: 'loese((x-2)*(x+5),x)', min: .5 },
      { a: R`Wann ist ein Produkt gleich null?`, l: 'wenn mindestens ein Faktor null ist', min: .5 },
      { a: R`Eine Normalparabel hat die Nullstellen $1$ und $4$. **Gib** die faktorisierte Form **an**.`, l: R`$f(x)=(x-1)(x-4)$`, p: '(x-1)*(x-4)', min: 1 },
      { a: R`Eine Parabel hat die Nullstellen $-2$ und $6$. **Bestimme** die $x$-Koordinate des Scheitelpunkts.`, l: R`$x=2$`, w: R`Mitte: $\frac{-2+6}{2}$`, p: '(-2+6)/2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Nullstellen **ab** und gib die faktorisierte Form der verschobenen Normalparabel an.`, l: R`$f(x)=(x+1)(x-3)$`, w: R`Nullstellen $-1$ und $3$`, p: '(x+1)*(x-3)', min: 1.5, bild: graph([-3, 5], [-5, 2], (x) => (x + 1) * (x - 3)) },
      { a: R`Jan liest aus $f(x)=(x+4)(x-1)$ die Nullstellen $4$ und $-1$ ab. **Korrigiere**.`, l: R`$x_1=-4$, $x_2=1$`, w: R`$x+4=0$ für $x=-4$`, p: 'loese((x+4)*(x-1),x)', min: 1, afb: 2 },
      { a: R`Welchen $y$-Wert hat jeder Schnittpunkt eines Graphen mit der $x$-Achse?`, l: R`$y=0$`, min: .5 },
      { a: R`**Gib** die Nullstellen von $f(x)=3x(x-7)$ **an**.`, l: R`$x_1=0$, $x_2=7$`, p: 'loese(3*x*(x-7),x)', min: .5 },
    ],
    [
      { a: R`Wie viele Nullstellen kann eine quadratische Funktion haben?`, l: 'keine, eine oder zwei', min: .5 },
      { a: R`**Multipliziere** **aus**: $(x+2)(x+3)$`, l: R`$x^2+5x+6$`, p: 'expand((x+2)*(x+3))', min: 1 },
      { a: R`**Gib** die Nullstelle von $f(x)=(x-8)^2$ **an**.`, l: R`$x=8$`, w: 'doppelte Nullstelle, die Parabel berührt die $x$-Achse', p: 'loese((x-8)**2,x)', min: .5 },
      { a: R`**Schreibe** $f(x)=x^2-9$ in faktorisierter Form.`, l: R`$f(x)=(x-3)(x+3)$`, w: 'dritte binomische Formel', p: 'x**2-9', min: 1, afb: 2 },
    ],
  ] },
  { id: 'einfach', name: 'Wurzel ziehen, Ausklammern', saetze: [
    [
      { a: R`**Löse** die Gleichung $x^2-49=0$.`, l: R`$x_1=-7$, $x_2=7$`, p: 'loese(x**2-49,x)', min: .5 },
      { a: R`**Löse** die Gleichung $x^2-5x=0$.`, l: R`$x_1=0$, $x_2=5$`, w: R`$x(x-5)=0$`, p: 'loese(x**2-5*x,x)', min: 1 },
      { a: R`**Löse** die Gleichung $3x^2=12$.`, l: R`$x_1=-2$, $x_2=2$`, w: R`$x^2=4$`, p: 'loese(3*x**2-12,x)', min: 1 },
      { a: R`Paula löst $x^2=6x$, indem sie durch $x$ teilt, und erhält $x=6$. **Nenne** ihren Fehler.`, l: R`Die Lösung $x=0$ geht verloren.`, w: R`$x(x-6)=0$`, p: 'min(loese(x**2-6*x,x))', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Verfahren ist bei $x^2+7x=0$ am schnellsten?`, wahl: ['Ausklammern', 'Wurzel ziehen', 'p,q-Formel'], l: 'A: Ausklammern', w: R`$x(x+7)=0$`, min: .5 },
      { a: R`**Löse** die Gleichung $(x-1)^2=9$.`, l: R`$x_1=-2$, $x_2=4$`, w: R`$x-1=3$ oder $x-1=-3$`, p: 'loese((x-1)**2-9,x)', min: 1.5, afb: 2 },
      { a: R`**Löse** die Gleichung $2x^2+8x=0$.`, l: R`$x_1=-4$, $x_2=0$`, w: R`$2x(x+4)=0$`, p: 'loese(2*x**2+8*x,x)', min: 1 },
      { a: R`Ist $x=-3$ eine Lösung von $x^2+2x=3$?`, l: R`Ja, $9-6=3$.`, p: '(-3)**2+2*(-3)==3', min: .5 },
    ],
    [
      { a: R`Hat $x^2+4=0$ reelle Lösungen?`, l: R`Nein, $x^2=-4$ ist nicht möglich.`, p: 'len(loese(x**2+4,x))>0', min: .5 },
      { a: R`**Klammere** $x$ **aus**: $x^2-12x$`, l: R`$x(x-12)$`, p: 'x**2-12*x', min: .5 },
      { a: R`**Löse** die Gleichung $(x+2)(x-9)=0$.`, l: R`$x_1=-2$, $x_2=9$`, p: 'loese((x+2)*(x-9),x)', min: .5 },
      { a: R`Eine Zahl ungleich null ist genauso groß wie ihr halbes Quadrat. **Bestimme** die Zahl.`, l: R`$2$`, w: R`$\frac{1}{2}x^2=x$, also $x^2-2x=0$`, p: 'max(loese(x**2/2-x,x))', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'pq', name: 'p,q-Formel', saetze: [
    [
      { a: R`**Gib** die Lösungsformel für $x^2+px+q=0$ **an**.`, l: R`$x_{1,2}=-\frac{p}{2}\pm\sqrt{(\frac{p}{2})^2-q}$`, min: 1 },
      { a: R`**Gib** $p$ und $q$ **an**: $x^2-8x+15=0$`, l: R`$p=-8$, $q=15$`, p: '(-8,15)', min: .5 },
      { a: R`**Löse** die Gleichung $x^2-4x+3=0$.`, l: R`$x_1=1$, $x_2=3$`, w: R`$2\pm\sqrt{4-3}$`, p: 'loese(x**2-4*x+3,x)', min: 1.5 },
      { a: R`Unter der Wurzel steht in der p,q-Formel eine negative Zahl. Was bedeutet das?`, l: 'Die Gleichung hat keine reelle Lösung.', min: .5 },
    ],
    [
      { a: R`**Bringe** $2x^2+10x-12=0$ in die Form $x^2+px+q=0$.`, l: R`$x^2+5x-6=0$`, w: R`durch $2$ teilen`, p: 'expand((2*x**2+10*x-12)/2)', min: .5 },
      { a: R`**Löse** die Gleichung $x^2+6x-7=0$.`, l: R`$x_1=-7$, $x_2=1$`, w: R`$-3\pm\sqrt{9+7}$`, p: 'loese(x**2+6*x-7,x)', min: 1.5 },
      { a: R`Amir setzt bei $x^2-10x+9=0$ an: $x_{1,2}=-5\pm\sqrt{25-9}$. **Korrigiere** und gib die Lösungen an.`, l: R`$x_{1,2}=5\pm 4$, also $x_1=1$, $x_2=9$`, w: R`$p=-10$, also $-\frac{p}{2}=5$`, p: 'loese(x**2-10*x+9,x)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie viele Lösungen hat $x^2+2x+5=0$?`, l: 'keine', w: R`Diskriminante: $1-5=-4$`, min: 1 },
      { a: R`**Berechne** die Diskriminante $(\frac{p}{2})^2-q$ für $x^2-6x+9=0$. Wie viele Lösungen gibt es?`, l: R`$D=0$, eine Lösung`, w: R`$9-9$`, p: '(6/2)**2-9', min: 1 },
      { a: R`Welche Gleichung kann man direkt mit der p,q-Formel lösen?`, wahl: [R`$x^2+3x=10$`, R`$2x^2+3x-5=0$`, R`$x^2+3x-10=0$`], l: R`C: $x^2+3x-10=0$`, w: R`$x^2$ ohne Vorfaktor, rechts $0$`, min: .5 },
      { a: R`Die Gleichung $x^2-5x+q=0$ hat die Lösung $x=2$. **Bestimme** $q$.`, l: R`$q=6$`, w: R`$4-10+q=0$`, p: '5*2-2**2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Löse** die Gleichung $x^2+2x-8=0$.`, l: R`$x_1=-4$, $x_2=2$`, w: R`$-1\pm\sqrt{1+8}$`, p: 'loese(x**2+2*x-8,x)', min: 1.5 },
      { a: R`Eine Gleichung hat die Lösungen $x_{1,2}=4\pm\sqrt{25}$. **Gib** beide **an**.`, l: R`$x_1=-1$, $x_2=9$`, p: '(4-sqrt(25),4+sqrt(25))', min: .5 },
      { a: R`**Mache** die Probe: Ist $x=5$ eine Lösung von $x^2-3x-10=0$?`, l: R`Ja, $25-15-10=0$.`, p: '5**2-3*5-10==0', min: .5 },
      { a: R`**Bringe** $x^2=7x-12$ in die Form $x^2+px+q=0$ und gib $p$ und $q$ an.`, l: R`$x^2-7x+12=0$, also $p=-7$, $q=12$`, p: '(x**2-7*x+12,-7,12)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'schnitt', name: 'Schnittpunkte und Anwenden', saetze: [
    [
      { a: R`**Lies** die Schnittpunkte von Parabel und Gerade **ab**.`, l: R`$(-1|1)$ und $(2|4)$`, p: '(V(-1,1),V(2,4))', min: 1, bild: graph([-3, 3], [-1, 6], (x) => x * x, { geraden: [[1, 2]] }) },
      { a: R`Wie berechnet man die Schnittstellen der Graphen von $f$ und $g$?`, l: R`Funktionsterme gleichsetzen: $f(x)=g(x)$, nach $x$ auflösen`, min: .5 },
      { a: R`**Berechne** die Schnittstellen von $f(x)=x^2$ und $g(x)=3x$.`, l: R`$x_1=0$, $x_2=3$`, w: R`$x^2-3x=0$`, p: 'loese(x**2-3*x,x)', min: 1 },
      { a: R`Wie viele gemeinsame Punkte haben $y=x^2+1$ und $y=1$?`, l: 'einen', w: R`Die Gerade berührt den Scheitelpunkt $S(0|1)$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Die Flughöhe eines Balls in $m$ ist $h(x)=-0,1(x-5)^2+4$. **Gib** die größte Höhe **an**.`, l: R`$4 m$`, w: R`Scheitelpunkt $S(5|4)$`, p: '4', min: 1 },
      { a: R`Ein Rechteck ist $3 cm$ länger als breit und hat den Flächeninhalt $40 cm^2$. **Stelle** eine Gleichung für die Breite $x$ **auf**.`, l: R`$x\cdot(x+3)=40$`, w: R`Lösung: $x=5$`, p: "'x\\\\cdot(x+3)=40'", min: 1, afb: 2 },
      { a: R`Eine Wurfparabel hat die Nullstellen $x=-1$ und $x=8$. Der Ball startet bei $x=0$. Welche Nullstelle gibt den Auftreffpunkt an?`, l: R`$x=8$`, w: 'Der Ball fliegt in Richtung positiver $x$-Werte.', p: 'max(-1,8)', min: .5 },
      { a: R`**Berechne** die Schnittstellen von $f(x)=x^2-2$ und $g(x)=7$.`, l: R`$x_1=-3$, $x_2=3$`, w: R`$x^2=9$`, p: 'loese(x**2-2-7,x)', min: 1 },
    ],
    [
      { a: R`Der Graph zeigt die Flugbahn eines Balls. **Lies** die größte Höhe und die Wurfweite **ab**.`, l: R`Höhe $4 m$, Weite $8 m$`, p: '(4,8)', min: 1, bild: graph([0, 9], [0, 5], (x) => 4 - (x - 4) ** 2 / 4, { nx: '$x$ in m', ny: '$h$ in m' }) },
      { a: R`Das Produkt zweier aufeinanderfolgender natürlicher Zahlen ist $56$. **Nenne** die Zahlen.`, l: R`$7$ und $8$`, w: R`$x(x+1)=56$`, p: '(max(loese(x*(x+1)-56,x)),max(loese(x*(x+1)-56,x))+1)', min: 1 },
      { a: R`Beim Gleichsetzen ergibt sich $x^2+2x+3=0$. Was bedeutet das für Parabel und Gerade?`, l: 'Sie schneiden sich nicht.', w: R`$1-3<0$, keine Lösung`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

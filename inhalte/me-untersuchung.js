/* Mathe E – Funktionsuntersuchung. Datenformat: README.md */
'use strict';
WARMUP.thema('me-untersuchung', { unterthemen: [
  { id: 'nullstellen', name: 'Nullstellen und Symmetrie', saetze: [
    [
      { a: R`**Bestimmen Sie** die Nullstellen von $f(x)=x^2-5x+6$.`, l: R`$x_1=2$, $x_2=3$`, w: R`$f(x)=(x-2)(x-3)$`, p: 'loese(x**2-5*x+6,x)', min: 1 },
      { a: R`**Bestimmen Sie** die Nullstellen von $f(x)=x^3-4x$.`, l: R`$x_1=-2$, $x_2=0$, $x_3=2$`, w: R`$x\cdot(x^2-4)=0$`, p: 'loese(x**3-4*x,x)', min: 1 },
      { a: R`Welche Symmetrie hat der Graph von $f(x)=x^4-3x^2+1$?`, l: R`achsensymmetrisch zur $y$-Achse`, w: 'nur gerade Exponenten', min: .5 },
      { a: R`Mit welchem Verfahren löst man $x^4-5x^2+4=0$?`, l: R`Substitution $z=x^2$`, w: R`$z^2-5z+4=0$`, min: .5 },
    ],
    [
      { a: R`**Ergänzen Sie:** Gilt für alle $x$ $f(-x)=-f(x)$, dann ist der Graph …`, l: 'punktsymmetrisch zum Ursprung', min: .5 },
      { a: R`Ist der Graph von $f(x)=x^3+2x+1$ punktsymmetrisch zum Ursprung?`, l: R`Nein, denn $f(0)=1\neq0$.`, w: R`Der Summand $1$ stört.`, p: '0**3+2*0+1==0', min: 1, afb: 2 },
      { a: R`**Geben Sie** die Nullstellen von $f(x)=(x-2)^2\cdot(x+3)$ **an**.`, l: R`$x_1=-3$, $x_2=2$`, p: 'loese((x-2)**2*(x+3),x)', min: .5 },
      { a: R`Wie verläuft der Graph einer ganzrationalen Funktion an einer doppelten Nullstelle?`, l: R`Er berührt die $x$-Achse, ohne sie zu schneiden.`, min: .5 },
    ],
    [
      { a: R`Welcher Term passt zum Graphen von $f$?`, wahl: [R`$\frac{1}{4}(x+2)(x-2)$`, R`$\frac{1}{4}(x+2)^2(x-2)$`, R`$\frac{1}{4}(x+2)(x-2)^2$`], l: R`C: $\frac{1}{4}(x+2)(x-2)^2$`, w: R`doppelte Nullstelle bei $2$`, p: '(x+2)*(x-2)**2/4', min: 1, afb: 2,
        bild: { graph: { x: [-4, 5], y: [-2, 4], f: [(x) => (x + 2) * (x - 2) ** 2 / 4] } } },
      { a: R`Wie viele Nullstellen hat eine ganzrationale Funktion vom Grad $4$ höchstens?`, l: R`$4$`, p: '4', min: .5 },
      { a: R`Der Graph von $f$ ist achsensymmetrisch zur $y$-Achse, und es ist $f(3)=-2$. **Geben Sie** $f(-3)$ **an**.`, l: R`$-2$`, w: R`$f(-x)=f(x)$`, p: '-2', min: .5 },
      { a: R`Hat $f(x)=x^2+4$ Nullstellen?`, l: R`Nein, $x^2=-4$ hat keine reelle Lösung.`, p: 'len(loese(x**2+4,x))>0', min: .5 },
    ],
  ] },
  { id: 'unendlich', name: 'Verhalten im Unendlichen', saetze: [
    [
      { a: R`Welcher Summand bestimmt das Verhalten einer ganzrationalen Funktion für $x\to\pm\infty$?`, l: 'der mit dem höchsten Exponenten', min: .5 },
      { a: R`Wie verhält sich $f(x)=-2x^3+x^2$ für $x\to\infty$?`, l: R`$f(x)\to-\infty$`, p: "'-\\\\infty'", min: .5 },
      { a: R`Wie verhält sich $f(x)=x^4-100x^2$ für $x\to-\infty$?`, l: R`$f(x)\to+\infty$`, w: R`$x^4$ bestimmt das Verhalten.`, p: "'+\\\\infty'", min: .5 },
      { a: R`Tuana behauptet: Für $x\to-\infty$ gilt $-x^4\to+\infty$. **Korrigieren Sie**.`, l: R`$-x^4\to-\infty$`, w: R`$x^4$ ist positiv, das Minus steht davor.`, p: "'\\\\to-\\\\infty'", min: 1, afb: 2 },
    ],
    [
      { a: R`Der Graph gehört zu einer ganzrationalen Funktion. Ist ihr Grad gerade oder ungerade, der Leitkoeffizient positiv oder negativ?`, l: 'Grad ungerade, Leitkoeffizient negativ', w: 'von links oben nach rechts unten', min: 1,
        bild: { graph: { x: [-4, 4], y: [-3, 3], f: [(x) => -x * x * x / 4 + x] } } },
      { a: R`Welchem Wert nähert sich $\frac{1}{x}$ für $x\to\infty$?`, l: R`$0$`, p: 'limit(1/x,x,oo)', min: .5 },
      { a: R`Hat jede ganzrationale Funktion dritten Grades mindestens eine Nullstelle?`, l: R`Ja, denn eine Seite geht gegen $-\infty$, die andere gegen $+\infty$.`, min: 1, afb: 2 },
      { a: R`**Nennen Sie** eine quadratische Funktion mit $f(x)\to-\infty$ für $x\to\pm\infty$.`, l: R`z. B. $f(x)=-x^2$`, p: '-x**2', min: .5 },
    ],
  ] },
  { id: 'monotonie', name: 'Monotonie', saetze: [
    [
      { a: R`**Ergänzen Sie:** Ist $f'(x)>0$ für alle $x$ aus einem Intervall, dann ist $f$ dort …`, l: 'streng monoton steigend', min: .5 },
      { a: R`In welchem Bereich fällt $f(x)=x^2-6x$?`, l: R`für $x<3$`, w: R`$f'(x)=2x-6<0$`, p: 'loese(diff(x**2-6*x,x),x)', min: 1 },
      { a: R`Es ist $f'(2)=-4$. Steigt oder fällt der Graph von $f$ an der Stelle $2$?`, l: 'Er fällt.', min: .5 },
      { a: R`Ist $f(x)=x^3+x$ überall streng monoton steigend?`, l: R`Ja, denn $f'(x)=3x^2+1>0$.`, p: 'diff(x**3+x,x).subs(x,0)>0 and len(loese(diff(x**3+x,x),x))==0', min: 1, afb: 2 },
    ],
    [
      { a: R`Die Tabelle zeigt das Vorzeichen von $f'$. In welchem Intervall fällt $f$?`, l: R`für $-1<x<3$`, p: '(-1,3)', min: .5,
        bild: { tabelle: [['', '$x<-1$', '$-1<x<3$', '$x>3$'], [R`$f'(x)$`, '$+$', '$-$', '$+$']] } },
      { a: R`An welchen Stellen kann $f(x)=x^3-12x$ das Monotonieverhalten wechseln?`, l: R`$x_1=-2$, $x_2=2$`, w: R`$3x^2-12=0$`, p: 'loese(diff(x**3-12*x,x),x)', min: 1 },
      { a: R`**Begründen Sie** mit der Ableitung, dass $f(x)=-2x+5$ streng monoton fällt.`, l: R`$f'(x)=-2<0$ für alle $x$`, p: 'diff(-2*x+5,x)', min: .5 },
      { a: R`$f'(x)=x^2$ ist bei $x=0$ null. Ist $f$ trotzdem überall streng monoton steigend?`, l: R`Ja, denn $f'$ ist nur an einer einzelnen Stelle null, sonst positiv.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist der Graph der Ableitung $f'$. In welchem Intervall steigt $f$?`, l: R`für $-1<x<3$`, w: R`Dort ist $f'(x)>0$.`, p: 'loese(-(x+1)*(x-3)/2,x)', min: 1, afb: 2,
        bild: { graph: { x: [-3, 5], y: [-3, 3], f: [(x) => -(x + 1) * (x - 3) / 2] } } },
      { a: R`Für alle $x_1<x_2$ gilt $f(x_1)>f(x_2)$. Wie heißt diese Eigenschaft von $f$?`, l: 'streng monoton fallend', min: .5 },
      { a: R`Es ist $f'(x)=(x-1)(x-4)$. **Berechnen Sie** $f'(2)$. Steigt oder fällt $f$ zwischen $1$ und $4$?`, l: R`$f'(2)=-2$, also fällt $f$.`, w: R`$1\cdot(-2)=-2$`, p: '(2-1)*(2-4)', min: 1 },
      { a: R`Warum reicht zwischen zwei benachbarten Nullstellen von $f'$ ein Testwert ($f$ ganzrational)?`, l: R`Das Vorzeichen von $f'$ wechselt nur an Nullstellen.`, min: 1 },
    ],
  ] },
  { id: 'extrema', name: 'Hoch- und Tiefpunkte', saetze: [
    [
      { a: R`**Nennen Sie** die notwendige Bedingung für eine Extremstelle $a$ einer ganzrationalen Funktion $f$.`, l: R`$f'(a)=0$`, min: .5 },
      { a: R`**Bestimmen Sie** die Extremstelle von $f(x)=x^2-8x+3$.`, l: R`$x=4$`, w: R`$2x-8=0$`, p: 'loese(diff(x**2-8*x+3,x),x)', min: .5 },
      { a: R`Es ist $f'(a)=0$ und $f''(a)=-6$. Was liegt bei $x=a$ vor?`, l: 'ein Hochpunkt', min: .5 },
      { a: R`**Bestimmen Sie** den Tiefpunkt des Graphen von $f(x)=x^3-3x$.`, l: R`$T(1|-2)$`, w: R`$3x^2-3=0$, $f''(1)=6>0$`, p: 'V(1,1**3-3*1)', min: 1.5 },
    ],
    [
      { a: R`$f'$ wechselt bei $x=3$ das Vorzeichen von $+$ nach $-$. Was liegt dort vor?`, l: 'ein Hochpunkt', min: .5 },
      { a: R`**Bestimmen Sie** den Hochpunkt des Graphen von $f(x)=-x^2+4x$.`, l: R`$H(2|4)$`, w: R`$-2x+4=0$`, p: 'V(4/2,-2**2+4*2)', min: 1 },
      { a: R`Hat $f(x)=x^3$ bei $x=0$ eine Extremstelle?`, l: R`Nein, $f'(x)=3x^2$ wechselt dort nicht das Vorzeichen.`, min: 1 },
      { a: R`Levi sagt: „$f'(a)=0$ und $f''(a)=0$, also gibt es bei $a$ keine Extremstelle.“ **Korrigieren Sie**.`, l: R`Das ist noch offen, man prüft den Vorzeichenwechsel von $f'$.`, w: R`z. B. hat $x^4$ bei $0$ einen Tiefpunkt`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Lesen Sie** den Hochpunkt und den Tiefpunkt **ab**.`, l: R`$H(-1|3)$, $T(1|1)$`, p: '(V(-1,3),V(1,1))', min: 1,
        bild: { graph: { x: [-4, 4], y: [-1, 5], f: [(x) => (x ** 3 - 3 * x) / 2 + 2] } } },
      { a: R`Wo kann das globale Maximum von $f$ auf $[a;b]$ liegen, wenn nicht in einem Hochpunkt im Inneren?`, l: R`am Rand, also bei $a$ oder $b$`, min: .5 },
      { a: R`**Bestimmen Sie** den größten Funktionswert von $f(x)=x^2$ auf $[-1;3]$.`, l: R`$9$`, w: R`Randwert $f(3)$`, p: 'max((-1)**2,0**2,3**2)', min: 1 },
      { a: R`Wie viele Extremstellen hat eine ganzrationale Funktion vierten Grades höchstens?`, l: R`$3$`, w: R`$f'$ hat den Grad $3$.`, p: '4-1', min: 1, afb: 2 },
    ],
    [
      { a: R`Es ist $f'(x)=x\cdot(x-5)$. **Geben Sie** die möglichen Extremstellen von $f$ **an**.`, l: R`$x_1=0$, $x_2=5$`, p: 'loese(x*(x-5),x)', min: .5 },
      { a: R`Es ist $f'(x)=x^2-5x$. Hat $f$ bei $x=5$ einen Hoch- oder einen Tiefpunkt?`, l: R`Tiefpunkt, denn $f''(5)=5>0$.`, w: R`$f''(x)=2x-5$`, p: 'diff(x**2-5*x,x).subs(x,5)', min: 1 },
      { a: R`$f$ hat den Hochpunkt $(2|7)$. **Geben Sie** den Hochpunkt von $g(x)=f(x)+3$ **an**.`, l: R`$(2|10)$`, p: 'V(2,7+3)', min: .5 },
      { a: R`$f$ hat den Hochpunkt $(2|7)$. Welchen Extrempunkt hat dann $g(x)=-f(x)$?`, l: R`den Tiefpunkt $(2|-7)$`, w: R`Spiegelung an der $x$-Achse`, p: 'V(2,-7)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'wendepunkte', name: 'Krümmung und Wendepunkte', saetze: [
    [
      { a: R`Auf einem Intervall ist $f''(x)>0$. Wie ist der Graph von $f$ dort gekrümmt?`, l: 'linksgekrümmt', min: .5 },
      { a: R`Was ändert sich an einer Wendestelle?`, l: 'das Krümmungsverhalten (links | rechts)', min: .5 },
      { a: R`**Bestimmen Sie** die Wendestelle von $f(x)=x^3-6x^2$.`, l: R`$x=2$`, w: R`$f''(x)=6x-12=0$`, p: 'loese(diff(x**3-6*x**2,x,2),x)', min: 1 },
      { a: R`Für $f(x)=x^4$ ist $f''(0)=0$. Hat $f$ bei $x=0$ eine Wendestelle?`, l: R`Nein, $f''(x)=12x^2$ wechselt das Vorzeichen nicht.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Lesen Sie** den Wendepunkt **ab**.`, l: R`$W(1|1)$`, w: 'Dort wechselt die Krümmung von rechts nach links.', p: 'V(1,1)', min: .5,
        bild: { graph: { x: [-3, 5], y: [-2, 4], f: [(x) => ((x - 1) ** 3 - 3 * (x - 1)) / 2 + 1] } } },
      { a: R`Es ist $f''(x)=6x-12$. In welchem Bereich ist der Graph von $f$ rechtsgekrümmt?`, l: R`für $x<2$`, w: R`$f''(x)<0$`, p: 'loese(6*x-12,x)', min: 1 },
      { a: R`Hat eine Parabel $f(x)=ax^2+bx+c$ mit $a\neq0$ einen Wendepunkt?`, l: R`Nein, $f''(x)=2a$ ist nie null.`, min: 1, afb: 2 },
      { a: R`Wie nennt man einen Wendepunkt mit waagerechter Tangente?`, l: 'Sattelpunkt', min: .5 },
    ],
    [
      { a: R`$a$ ist eine Wendestelle von $f$. Welche besondere Stelle hat $f'$ dort?`, l: 'eine Extremstelle', w: 'Steigung am größten oder am kleinsten', min: .5 },
      { a: R`**Bestimmen Sie** die Steigung der Tangente im Wendepunkt von $f(x)=x^3+3x$.`, l: R`$3$`, w: R`Wendestelle $0$, $f'(0)=3$`, p: 'diff(x**3+3*x,x).subs(x,loese(diff(x**3+3*x,x,2),x)[0])', min: 1.5 },
      { a: R`Der Graph ist bei $x=a$ rechtsgekrümmt und hat dort eine waagerechte Tangente. Welcher Punkt liegt vor?`, l: 'ein Hochpunkt', min: .5 },
      { a: R`$f(t)$ ist eine Besucherzahl mit $f'(t)>0$ und $f''(t)<0$. Was bedeutet das für die Besucherzahl?`, l: 'Sie wächst, aber immer langsamer.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'steckbrief', name: 'Steckbrief: Bedingungen', saetze: [
    [
      { a: R`Der Graph von $f$ hat den Hochpunkt $H(2|5)$. **Stellen Sie** zwei Gleichungen für $f$ **auf**.`, l: R`$f(2)=5$, $f'(2)=0$`, min: 1 },
      { a: R`**Geben Sie** die allgemeine Gleichung einer ganzrationalen Funktion dritten Grades **an**.`, l: R`$f(x)=ax^3+bx^2+cx+d$ mit $a\neq 0$`, min: .5 },
      { a: R`Wie viele Bedingungen braucht man im Allgemeinen, um eine Funktion dritten Grades festzulegen?`, l: R`$4$`, w: R`vier Koeffizienten $a$, $b$, $c$, $d$`, p: '3+1', min: .5 },
      { a: R`Der Graph von $f(x)=ax^2+c$ geht durch $(0|3)$ und $(1|5)$. **Bestimmen Sie** $a$ und $c$.`, l: R`$a=2$, $c=3$`, w: R`$c=3$, $a+3=5$`, p: '(5-3,3)', min: 1 },
    ],
    [
      { a: R`Der Graph von $f$ hat den Wendepunkt $W(1|4)$. **Stellen Sie** zwei Gleichungen für $f$ **auf**.`, l: R`$f(1)=4$, $f''(1)=0$`, min: .5 },
      { a: R`$f$ hat den Grad $3$, der Graph ist punktsymmetrisch zum Ursprung. **Geben Sie** den Ansatz **an**.`, l: R`$f(x)=ax^3+bx$ mit $a\neq 0$`, w: 'nur ungerade Exponenten', min: 1 },
      { a: R`Für $f(x)=ax^3+bx$ soll $f'(1)=0$ gelten. **Geben Sie** die Gleichung für $a$ und $b$ **an**.`, l: R`$3a+b=0$`, w: R`$f'(x)=3ax^2+b$`, p: 'diff(a*x**3+b*x,x).subs(x,1)', min: 1 },
      { a: R`Die Tangente an den Graphen von $f$ an der Stelle $2$ ist $y=3x-1$. **Bestimmen Sie** $f(2)$ und $f'(2)$.`, l: R`$f(2)=5$, $f'(2)=3$`, p: '(3*2-1,diff(3*x-1,x))', min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist der Graph von $f(x)=ax^2+c$. **Bestimmen Sie** $a$ und $c$.`, l: R`$a=-\frac{1}{2}$, $c=3$`, w: R`$P(2|1)$: $4a+3=1$`, p: '((1-3)/2**2,3)', min: 1.5, afb: 2,
        bild: { graph: { x: [-4, 4], y: [-2, 4], f: [(x) => -x * x / 2 + 3], punkte: { S: [0, 3], P: [2, 1] } } } },
      { a: R`Der Graph von $f$ berührt die $x$-Achse bei $x=3$. **Stellen Sie** zwei Gleichungen für $f$ **auf**.`, l: R`$f(3)=0$, $f'(3)=0$`, min: 1 },
      { a: R`$f$ hat den Grad $4$, der Graph ist achsensymmetrisch zur $y$-Achse. **Geben Sie** den Ansatz **an**.`, l: R`$f(x)=ax^4+bx^2+c$ mit $a\neq 0$`, min: 1 },
      { a: R`Der Graph von $f$ hat bei $x=1$ einen Sattelpunkt. Welche Ableitungen sind dort null?`, l: R`$f'(1)=0$ und $f''(1)=0$`, min: .5 },
    ],
  ] },
] });

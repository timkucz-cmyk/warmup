/* Mathe E – Ableitung. Datenformat: README.md */
'use strict';
WARMUP.thema('me-ableitung', { unterthemen: [
  { id: 'mittlere', name: 'Mittlere Änderungsrate', saetze: [
    [
      { a: R`**Geben Sie** die Formel für die mittlere Änderungsrate von $f$ im Intervall $[a;b]$ **an**.`, l: R`$\frac{f(b)-f(a)}{b-a}$`, min: .5 },
      { a: R`**Berechnen Sie** die mittlere Änderungsrate von $f(x)=x^2$ im Intervall $[1;3]$.`, l: R`$4$`, w: R`$\frac{9-1}{3-1}=\frac{8}{2}$`, p: '(3**2-1**2)/(3-1)', min: 1 },
      { a: R`Welche Gerade am Graphen hat die mittlere Änderungsrate in $[a;b]$ als Steigung?`, l: R`die Sekante durch die Punkte bei $x=a$ und $x=b$`, min: .5 },
      { a: R`Von $8$ Uhr bis $12$ Uhr steigt die Temperatur von $11 °C$ auf $19 °C$. **Berechnen Sie** die mittlere Änderungsrate.`, l: R`$2 °C$ pro Stunde`, w: R`$\frac{19-11}{12-8}=\frac{8}{4}$`, p: '(19-11)/(12-8)', min: 1 },
    ],
    [
      { a: R`**Bestimmen Sie** die mittlere Änderungsrate von $f$ im Intervall $[0;4]$.`, l: R`$1$`, w: R`$\frac{4-0}{4-0}=1$`, p: '(4-0)/(4-0)', min: 1,
        bild: { graph: { x: [-3, 5], y: [-1, 5], f: [(x) => x * x / 4], punkte: { A: [0, 0], B: [4, 4] } } } },
      { a: R`Die mittlere Änderungsrate von $f$ in $[a;b]$ ist negativ. Was gilt für $f(a)$ und $f(b)$?`, l: R`$f(b)<f(a)$`, min: .5 },
      { a: R`**Berechnen Sie** die mittlere Änderungsrate von $f(x)=x^3$ im Intervall $[0;2]$.`, l: R`$4$`, w: R`$\frac{8-0}{2-0}$`, p: '(2**3-0**3)/(2-0)', min: 1 },
      { a: R`Es ist $f(1)=5$ und $f(4)=11$. Elif rechnet für $[1;4]$: $\frac{5-11}{4-1}=-2$. **Korrigieren Sie**.`, l: R`$\frac{11-5}{4-1}=2$`, w: 'oben und unten dieselbe Reihenfolge', p: '(11-5)/(4-1)', min: 1, afb: 2 },
    ],
    [
      { a: R`Gemessen wird die Höhe $h$ einer Pflanze. **Berechnen Sie** die mittlere Änderungsrate in den ersten fünf Tagen.`, l: R`$2 cm$ pro Tag`, w: R`$\frac{20-10}{5-0}=2$`, p: '(20-10)/(5-0)', min: 1,
        bild: { tabelle: [['$t$ in Tagen', '$0$', '$2$', '$5$'], ['$h$ in $cm$', '$10$', '$15$', '$20$']] } },
      { a: R`**Geben Sie** die mittlere Änderungsrate von $f(x)=3x-7$ im Intervall $[2;10]$ **an**.`, l: R`$3$`, w: 'überall gleich der Steigung der Geraden', p: '((3*10-7)-(3*2-7))/(10-2)', min: .5 },
      { a: R`Es ist $f(1)=2$, die mittlere Änderungsrate in $[1;5]$ ist $3$. **Bestimmen Sie** $f(5)$.`, l: R`$14$`, w: R`$2+4\cdot3$`, p: '2+(5-1)*3', min: 1 },
      { a: R`Wahr oder falsch: Ist die mittlere Änderungsrate in $[a;b]$ null, dann ist $f$ dort konstant.`, l: R`Falsch, es gilt nur $f(a)=f(b)$.`, w: R`z. B. $f(x)=x^2$ in $[-1;1]$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'lokale', name: 'Lokale Änderungsrate, Ableitung', saetze: [
    [
      { a: R`Was gibt $f'(a)$ am Graphen von $f$ an?`, l: R`die Steigung der Tangente an der Stelle $a$`, min: .5 },
      { a: R`**Ergänzen Sie** den Differenzenquotienten: $f'(a)=\lim_{h\to0}$ …`, l: R`$\frac{f(a+h)-f(a)}{h}$`, min: 1 },
      { a: R`Für $f(x)=x^2$ ist $\frac{f(3+h)-f(3)}{h}=6+h$. **Geben Sie** $f'(3)$ **an**.`, l: R`$6$`, w: R`$h$ geht gegen $0$`, p: 'limit(((3+h)**2-3**2)/h,h,0)', min: .5 },
      { a: R`$s(t)$ ist der Weg eines Autos in Metern nach $t$ Sekunden. Was bedeutet $s'(4)=12$?`, l: R`Nach $4 s$ fährt es mit der Geschwindigkeit $12 m/s$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Eingezeichnet ist die Tangente in $P$. **Lesen Sie** $f'(2)$ **ab**.`, l: R`$1$`, w: R`Steigung der Tangente`, p: '(1-0)/(2-1)', min: .5,
        bild: { graph: { x: [-4, 5], y: [-2, 4], f: [(x) => x * x / 4], geraden: [[1, -1]], punkte: { P: [2, 1] } } } },
      { a: R`Welche Gerade entsteht aus der Sekante durch $P$ und $Q$, wenn $Q$ auf dem Graphen immer näher an $P$ rückt?`, l: R`die Tangente in $P$`, min: .5 },
      { a: R`**Vereinfachen Sie** $\frac{(2+h)^2-4}{h}$ für $h\neq0$.`, l: R`$4+h$`, w: R`$\frac{4h+h^2}{h}$`, p: 'expand(simplify(((2+h)**2-4)/h))', min: 1.5 },
      { a: R`Bent setzt im Differenzenquotienten $\frac{f(a+h)-f(a)}{h}$ sofort $h=0$ ein. Warum geht das nicht?`, l: R`Man würde durch null teilen.`, w: 'erst umformen, dann den Grenzwert bilden', min: 1, afb: 2 },
    ],
    [
      { a: R`Es ist $f'(a)=0$. Wie liegt die Tangente an der Stelle $a$?`, l: R`parallel zur $x$-Achse (waagerecht)`, min: .5 },
      { a: R`$V(t)$ ist das Wasservolumen in Litern nach $t$ Minuten. Was bedeutet $V'(5)=-3$?`, l: R`Nach $5 min$ nimmt es um $3 l$ pro Minute ab.`, min: 1, afb: 2 },
      { a: R`$h(t)$ ist eine Höhe in cm, $t$ die Zeit in Tagen. Welche Einheit hat $h'(t)$?`, wahl: [R`Tage pro cm`, R`cm`, R`cm pro Tag`], l: R`C: cm pro Tag`, min: .5 },
      { a: R`Für $h\to0$ sind die Sekantensteigungen an der Stelle $a$: $4,1$; $4,01$; $4,001$; … Welchen Wert vermuten Sie für $f'(a)$?`, l: R`$4$`, p: 'floor(4.001)', min: .5 },
    ],
  ] },
  { id: 'regeln', name: 'Ableitungsregeln', saetze: [
    [
      { a: R`**Geben Sie** die Ableitung von $f(x)=x^n$ **an**.`, l: R`$f'(x)=n\cdot x^{n-1}$`, w: 'Potenzregel', p: 'diff(x**n,x)', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=x^5$`, l: R`$f'(x)=5x^4$`, p: 'diff(x**5,x)', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=4x^3-2x+7$`, l: R`$f'(x)=12x^2-2$`, p: 'diff(4*x**3-2*x+7,x)', min: 1 },
      { a: R`**Geben Sie** eine Funktion $f$ mit $f'(x)=2x+3$ **an**.`, l: R`z. B. $f(x)=x^2+3x$`, p: 'integrate(2*x+3,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die Ableitung von $f(x)=7$ **an**.`, l: R`$f'(x)=0$`, w: 'waagerechte Gerade', p: 'diff(7+0*x,x)', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=\frac{1}{2}x^4-3x^2$`, l: R`$f'(x)=2x^3-6x$`, p: 'diff(x**4/2-3*x**2,x)', min: 1 },
      { a: R`**Berechnen Sie** $f'(2)$ für $f(x)=x^3-x$.`, l: R`$11$`, w: R`$3\cdot2^2-1=11$`, p: 'diff(x**3-x,x).subs(x,2)', min: 1 },
      { a: R`Clara leitet $f(x)=5x^3$ ab und erhält $f'(x)=15x^3$. **Korrigieren Sie**.`, l: R`$f'(x)=15x^2$`, w: R`Der Exponent wird um $1$ kleiner.`, p: 'diff(5*x**3,x)', min: .5 },
    ],
    [
      { a: R`**Leiten Sie ab:** $f(x)=\frac{1}{x}$`, l: R`$f'(x)=-\frac{1}{x^2}$`, w: R`$f(x)=x^{-1}$`, p: 'diff(1/x,x)', min: 1 },
      { a: R`**Schreiben Sie** $\sqrt{x}$ als Potenz.`, l: R`$x^{\frac{1}{2}}$`, p: 'sqrt(x)', min: .5 },
      { a: R`Welche Ableitung hat $f(x)=(x+3)^2$?`, wahl: [R`$2x+3$`, R`$2x+6$`, R`$2x+9$`], l: R`B: $2x+6$`, w: R`$f(x)=x^2+6x+9$`, p: 'expand(diff((x+3)**2,x))', min: 1, afb: 2 },
      { a: R`$f$ und $g$ unterscheiden sich nur um eine Konstante. Was gilt für $f'$ und $g'$?`, l: R`Sie sind gleich.`, w: 'Eine Konstante fällt beim Ableiten weg.', min: .5 },
    ],
    [
      { a: R`Es ist $f(x)=3\cdot g(x)$ und $g'(2)=5$. **Bestimmen Sie** $f'(2)$.`, l: R`$15$`, w: 'Faktorregel', p: '3*5', min: .5 },
      { a: R`**Leiten Sie ab:** $f(x)=x\cdot(x^2-4)$`, l: R`$f'(x)=3x^2-4$`, w: R`$f(x)=x^3-4x$`, p: 'expand(diff(x*(x**2-4),x))', min: 1 },
      { a: R`An welcher Stelle hat der Graph von $f(x)=x^2-6x$ die Steigung $2$?`, l: R`$x=4$`, w: R`$2x-6=2$`, p: 'loese(diff(x**2-6*x,x)-2,x)', min: 1, afb: 2 },
      { a: R`**Bestimmen Sie** die zweite Ableitung von $f(x)=x^4-x^2$.`, l: R`$f''(x)=12x^2-2$`, w: R`$f'(x)=4x^3-2x$`, p: 'expand(diff(x**4-x**2,x,2))', min: 1 },
    ],
  ] },
  { id: 'grafisch', name: 'Grafisch ableiten', saetze: [
    [
      { a: R`Gezeigt ist der Graph von $f$. An welcher Stelle hat $f'$ eine Nullstelle?`, l: R`$x=2$`, w: 'waagerechte Tangente im Scheitelpunkt', p: 'loese(diff(x**2/2-2*x,x),x)', min: .5,
        bild: { graph: { x: [-2, 6], y: [-3, 3], f: [(x) => x * x / 2 - 2 * x] } } },
      { a: R`$f$ ist linear mit der Steigung $-2$. **Beschreiben Sie** den Graphen von $f'$.`, l: R`waagerechte Gerade $y=-2$`, p: 'diff(-2*x,x)', min: 1 },
      { a: R`$f$ steigt auf einem Intervall überall. Wo verläuft dort der Graph von $f'$?`, l: R`oberhalb der $x$-Achse (Berühren möglich)`, min: .5 },
      { a: R`$f$ ist ganzrational vom Grad $3$. Welche Form hat der Graph von $f'$?`, l: R`Parabel (Grad $2$)`, min: .5 },
    ],
    [
      { a: R`Gezeigt ist der Graph der Ableitung $f'$. In welchem Bereich fällt $f$?`, l: R`für $x<1$`, w: R`Dort ist $f'(x)<0$.`, p: 'loese(x-1,x)', min: 1, afb: 2,
        bild: { graph: { x: [-3, 5], y: [-3, 3], geraden: [[1, -1]] } } },
      { a: R`Der Graph von $f$ wird um $3$ nach oben verschoben. Wie ändert sich der Graph von $f'$?`, l: 'gar nicht', w: 'Die Steigungen bleiben gleich.', min: .5 },
      { a: R`Der Graph von $f$ ist eine nach unten geöffnete Parabel. Wie sieht der Graph von $f'$ aus?`, wahl: ['steigende Gerade', 'fallende Gerade', 'nach unten geöffnete Parabel'], l: 'B: fallende Gerade', w: 'Die Steigung nimmt ständig ab.', min: 1 },
      { a: R`$f$ hat bei $x=a$ einen Hochpunkt. Welchen Vorzeichenwechsel hat $f'$ dort?`, l: 'von plus nach minus', min: .5 },
    ],
    [
      { a: R`Gezeigt ist der Graph von $f$. In welchem Bereich verläuft der Graph von $f'$ unterhalb der $x$-Achse?`, l: R`für $0<x<2$`, w: R`Dort fällt $f$.`, p: 'loese(diff((x**3-3*x**2)/2+2,x),x)', min: 1,
        bild: { graph: { x: [-3, 5], y: [-2, 4], f: [(x) => (x ** 3 - 3 * x * x) / 2 + 2] } } },
      { a: R`Omar sagt: „Wo $f$ negativ ist, ist auch $f'$ negativ.“ **Korrigieren Sie**.`, l: R`$f'$ ist negativ, wo $f$ fällt.`, min: 1, afb: 2 },
      { a: R`Der Graph von $f$ hat bei $x=1$ einen Knick. Ist $f$ dort ableitbar?`, l: 'Nein, es gibt dort keine eindeutige Tangente.', min: .5 },
      { a: R`Es ist $f'(x)=2$ für alle $x$ und $f(0)=1$. **Geben Sie** $f(x)$ **an**.`, l: R`$f(x)=2x+1$`, p: 'integrate(2,x)+1', min: 1 },
    ],
  ] },
  { id: 'tangente', name: 'Tangente', saetze: [
    [
      { a: R`**Geben Sie** eine Gleichung der Tangente an den Graphen von $f$ an der Stelle $a$ **an**.`, l: R`$y=f'(a)\cdot(x-a)+f(a)$`, w: R`oder $y=mx+b$ mit $m=f'(a)$`, min: .5 },
      { a: R`**Bestimmen Sie** die Tangente an den Graphen von $f(x)=x^2$ an der Stelle $x=3$.`, l: R`$y=6x-9$`, w: R`$m=6$, Punkt $(3|9)$`, p: 'expand(2*3*(x-3)+3**2)', min: 1.5 },
      { a: R`An welcher Stelle hat der Graph von $f(x)=x^2-4x$ eine waagerechte Tangente?`, l: R`$x=2$`, w: R`$2x-4=0$`, p: 'loese(diff(x**2-4*x,x),x)', min: .5 },
      { a: R`Die Tangente an den Graphen von $f$ an der Stelle $1$ ist $y=4x-1$. **Geben Sie** $f(1)$ und $f'(1)$ **an**.`, l: R`$f(1)=3$, $f'(1)=4$`, p: '(4*1-1,diff(4*x-1,x))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die Gleichung der Tangente in $P$ **an**.`, l: R`$y=x+1$`, p: 'x+1', min: .5,
        bild: { graph: { x: [-3, 6], y: [-2, 4], f: [(x) => -x * x / 4 + x + 1], geraden: [[1, 1]], punkte: { P: [0, 1] } } } },
      { a: R`Es ist $f(2)=5$ und $f'(2)=3$. **Bestimmen Sie** die Tangente an der Stelle $2$.`, l: R`$y=3x-1$`, w: R`$5=3\cdot2+b$`, p: 'expand(3*(x-2)+5)', min: 1.5 },
      { a: R`**Bestimmen Sie** die Steigung der Tangente an den Graphen von $f(x)=x^3$ an der Stelle $x=-1$.`, l: R`$3$`, w: R`$f'(-1)=3\cdot(-1)^2$`, p: 'diff(x**3,x).subs(x,-1)', min: .5 },
      { a: R`Wahr oder falsch: Eine Tangente hat mit dem Graphen immer nur einen Punkt gemeinsam.`, l: 'Falsch, sie kann ihn an anderer Stelle schneiden.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche zwei Bedingungen erfüllt die Tangente an der Stelle $a$?`, l: R`gleicher Funktionswert $f(a)$, gleiche Steigung $f'(a)$`, min: .5 },
      { a: R`An welcher Stelle ist die Tangente an den Graphen von $f(x)=x^2+x$ parallel zu $y=5x$?`, l: R`$x=2$`, w: R`$2x+1=5$`, p: 'loese(diff(x**2+x,x)-5,x)', min: 1 },
      { a: R`Ist $y=2x-1$ die Tangente an den Graphen von $f(x)=x^2$ an der Stelle $1$?`, l: R`Ja, denn $f(1)=1$ und $f'(1)=2$.`, w: R`$2\cdot1-1=1$`, p: '1**2==2*1-1 and diff(x**2,x).subs(x,1)==2', min: 1 },
      { a: R`In welchem Punkt hat der Graph von $f(x)=x^2-2x$ eine waagerechte Tangente?`, l: R`$(1|-1)$`, w: R`$2x-2=0$, $f(1)=-1$`, p: 'V(1,1**2-2*1)', min: 1 },
    ],
  ] },
  { id: 'normale', name: 'Normale und Schnittwinkel', saetze: [
    [
      { a: R`Wie liegt die Normale in einem Punkt des Graphen zur Tangente?`, l: 'senkrecht (orthogonal)', min: .5 },
      { a: R`Eine Tangente hat die Steigung $2$. **Geben Sie** die Steigung der Normalen **an**.`, l: R`$-\frac{1}{2}$`, w: R`$m_t\cdot m_n=-1$`, p: '-1/2', min: .5 },
      { a: R`**Bestimmen Sie** die Steigung der Normalen von $f(x)=x^2$ an der Stelle $x=-2$.`, l: R`$\frac{1}{4}$`, w: R`$f'(-2)=-4$`, p: '-1/(2*(-2))', min: 1 },
      { a: R`Eine Gerade hat die Steigung $1$. Unter welchem Winkel schneidet sie die $x$-Achse?`, l: R`$45°$`, w: R`$\tan(\alpha)=1$`, p: 'atan(1)*180/pi', min: .5 },
    ],
    [
      { a: R`Sind die beiden Geraden orthogonal? **Begründen Sie** mit den Steigungen.`, l: R`Ja, denn $2\cdot(-\frac{1}{2})=-1$.`, p: '2*(-1/2)==-1', min: 1,
        bild: { graph: { x: [-3, 5], y: [-2, 4], geraden: [[2, -1], [-.5, 2]] } } },
      { a: R`**Ergänzen Sie** für den Steigungswinkel $\alpha$ der Tangente an der Stelle $a$: $\tan(\alpha)=$ …`, l: R`$f'(a)$`, min: .5 },
      { a: R`Die Tangente in $P(1|2)$ hat die Steigung $-1$. **Bestimmen Sie** die Normale in $P$.`, l: R`$y=x+1$`, w: R`$m_n=1$, $2=1+b$`, p: 'expand(-1/(-1)*(x-1)+2)', min: 1 },
      { a: R`Ida sagt: „Hat die Tangente die Steigung $3$, dann hat die Normale die Steigung $-3$.“ **Korrigieren Sie**.`, l: R`$m_n=-\frac{1}{3}$`, w: 'negativer Kehrwert', p: '-1/3', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** den Winkel, unter dem der Graph von $f(x)=x^2-x$ die $x$-Achse bei $x=1$ schneidet.`, l: R`$45°$`, w: R`$f'(1)=2-1=1$`, p: 'atan(2*1-1)*180/pi', min: 1.5 },
      { a: R`Die Graphen von $f$ und $g$ schneiden sich bei $x=a$ senkrecht. Was gilt für $f'(a)$ und $g'(a)$?`, l: R`$f'(a)\cdot g'(a)=-1$`, w: 'wenn keine Tangente waagerecht ist', min: .5 },
      { a: R`Die Tangente in $P(3|4)$ ist waagerecht. **Geben Sie** eine Gleichung der Normalen in $P$ **an**.`, l: R`$x=3$`, w: 'senkrechte Gerade', p: '3', min: 1, afb: 2 },
      { a: R`Die Graphen von $f$ und $g$ berühren sich bei $x=a$. **Nennen Sie** beide Bedingungen.`, l: R`$f(a)=g(a)$ und $f'(a)=g'(a)$`, min: 1 },
    ],
  ] },
] });

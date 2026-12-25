/* Mathe 8 – Lineare Funktionen. Datenformat: README.md */
'use strict';
(() => {
const gerade = (geraden, mehr) => ({ graph: { x: [-4, 5], y: [-3, 4], geraden, ...mehr } });
// Kurve, die keine Funktion ist: x = y^2
const liegend = Array.from({ length: 41 }, (_, i) => { const y = -2 + i / 10; return [y * y, y]; });

WARMUP.thema('m8-linear', { unterthemen: [
  { id: 'funktion', name: 'Was ist eine Funktion?', saetze: [
    [
      { a: R`**Ergänze:** Bei einer Funktion gehört zu jedem $x$-Wert …`, l: R`… genau ein $y$-Wert.`, min: .5 },
      { a: R`Ist diese Kurve der Graph einer Funktion?`, l: R`Nein, zu $x=1$ gehören z. B. zwei $y$-Werte.`, min: 1, bild: { graph: { x: [-1, 5], y: [-3, 3], linien: [liegend] } } },
      { a: R`$f(x)=3x-2$. **Berechne** $f(4)$.`, l: R`$10$`, w: R`$3\cdot 4-2$`, p: '3*4-2', min: .5 },
      { a: R`$f(x)=2x+1$. Für welches $x$ gilt $f(x)=9$?`, l: R`$x=4$`, w: R`$2x=8$`, p: 'loese(2*x+1-9,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`Was bedeutet $f(2)=5$?`, l: R`An der Stelle $x=2$ hat die Funktion den Wert 5.`, min: .5 },
      { a: R`Kann diese Tabelle zu einer Funktion $x\to y$ gehören?`, l: R`Nein, zu $x=2$ gehören zwei Werte, 3 und 5.`, min: 1, bild: { tabelle: [['$x$', '$1$', '$2$', '$2$', '$4$'], ['$y$', '$3$', '$3$', '$5$', '$7$']] } },
      { a: R`Liegt $P(3|7)$ auf dem Graphen von $f(x)=2x+1$?`, l: R`Ja, $f(3)=2\cdot 3+1=7$`, p: '2*3+1==7', min: 1 },
      { a: R`**Berechne** $f(-2)$ für $f(x)=-x+3$.`, l: R`$5$`, w: R`$2+3$`, p: '-(-2)+3', min: .5 },
    ],
    [
      { a: R`**Lies** $f(2)$ am Graphen **ab**.`, l: R`$f(2)=3$`, p: '2+1', min: .5, bild: gerade([[1, 1]]) },
      { a: R`Jeder Person wird ihr Geburtsmonat zugeordnet. Ist das eine Funktion?`, l: R`Ja, jede Person hat genau einen Geburtsmonat.`, min: .5 },
      { a: R`Jedem Monat werden die Personen einer Klasse zugeordnet, die dann Geburtstag haben. Warum ist das meist keine Funktion?`, l: R`Zu einem Monat können mehrere oder keine Personen gehören.`, min: 1, afb: 2 },
      { a: R`$f(x)=x^2$. **Berechne** $f(-3)$.`, l: R`$9$`, p: '(-3)**2', min: .5 },
    ],
  ] },
  { id: 'steigung', name: 'Steigung, y-Achsenabschnitt', saetze: [
    [
      { a: R`**Nenne** Steigung und $y$-Achsenabschnitt von $f(x)=2x-5$.`, l: R`$m=2$, $b=-5$`, p: '(2,-5)', min: .5 },
      { a: R`Was gibt die Steigung $m=3$ an?`, l: R`Geht man 1 nach rechts, geht der Graph 3 nach oben.`, min: .5 },
      { a: R`Steigt oder fällt der Graph von $f(x)=-0,5x+4$? **Begründe**.`, l: R`Er fällt, weil die Steigung negativ ist.`, min: .5 },
      { a: R`**Gib** die Steigung von $f(x)=3-x$ **an**.`, l: R`$m=-1$`, w: R`$f(x)=-1\cdot x+3$`, p: 'diff(3-x,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** die Steigung der Geraden.`, l: R`$m=2$`, w: R`1 nach rechts, 2 nach oben`, p: '(1-(-1))/(1-0)', min: 1, bild: gerade([[2, -1]]) },
      { a: R`Wo schneidet der Graph von $f(x)=4x+3$ die $y$-Achse?`, l: R`im Punkt $(0|3)$`, p: 'V(0,4*0+3)', min: .5 },
      { a: R`**Gib** die Gleichung einer linearen Funktion mit $m=-2$ und $b=6$ **an**.`, l: R`$f(x)=-2x+6$`, p: '-2*x+6', min: .5 },
      { a: R`Wie verläuft der Graph von $f(x)=3$?`, l: R`parallel zur $x$-Achse durch $(0|3)$`, w: R`Die Steigung ist 0.`, min: 1 },
    ],
    [
      { a: R`**Gib** die allgemeine Gleichung einer linearen Funktion **an**.`, l: R`$f(x)=m\cdot x+b$`, p: 'm*x+b', min: .5 },
      { a: R`Welche Gerade ist am steilsten?`, wahl: [R`$f(x)=2x+9$`, R`$g(x)=-4x+1$`, R`$h(x)=3x$`], l: R`B: $g(x)=-4x+1$`, w: R`Der Betrag der Steigung zählt: $4>3>2$`, min: 1, afb: 2 },
      { a: R`Wann sind zwei Geraden parallel?`, l: R`wenn sie dieselbe Steigung haben`, min: .5 },
      { a: R`Eine Gerade geht 4 nach rechts und dabei 2 nach oben. **Gib** die Steigung **an**.`, l: R`$m=\frac{1}{2}$`, w: R`$\frac{2}{4}$`, p: '2/4', min: .5 },
    ],
    [
      { a: R`**Gib** Steigung und $y$-Achsenabschnitt der Geraden **an**.`, l: R`$m=-1$, $b=2$`, p: '(-1,2)', min: 1, bild: gerade([[-1, 2]]) },
      { a: R`Wann verläuft der Graph von $f(x)=m\cdot x+b$ durch den Ursprung?`, l: R`wenn $b=0$ ist (proportionale Funktion)`, min: .5 },
      { a: R`**Gib** eine Gleichung für die Parallele zu $f(x)=5x-1$ durch $(0|4)$ **an**.`, l: R`$g(x)=5x+4$`, p: '5*x+4', min: 1 },
      { a: R`Paula liest an $f(x)=4+2x$ die Steigung 4 ab. **Korrigiere**.`, l: R`$m=2$, die 4 ist der $y$-Achsenabschnitt.`, p: 'diff(4+2*x,x)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'graph', name: 'Graph und Gleichung', saetze: [
    [
      { a: R`**Gib** die Funktionsgleichung der Geraden **an**.`, l: R`$f(x)=\frac{1}{2}x+1$`, w: R`$b=1$; 2 nach rechts, 1 nach oben`, p: 'x/2+1', min: 1, bild: gerade([[.5, 1]]) },
      { a: R`**Beschreibe**, wie du den Graphen von $f(x)=2x-3$ zeichnest.`, l: R`bei $(0|-3)$ starten, 1 nach rechts und 2 nach oben, Gerade zeichnen`, min: 1 },
      { a: R`Liegt $P(2|5)$ auf dem Graphen von $f(x)=3x-2$?`, l: R`Nein, $f(2)=4$`, p: '3*2-2==5', min: 1 },
    ],
    [
      { a: R`**Gib** die Funktionsgleichung der Geraden **an**.`, l: R`$f(x)=-2x+3$`, w: R`$b=3$; 1 nach rechts, 2 nach unten`, p: '-2*x+3', min: 1, bild: gerade([[-2, 3]]) },
      { a: R`Der Punkt $P(3|y)$ liegt auf dem Graphen von $f(x)=2x+4$. **Berechne** $y$.`, l: R`$y=10$`, w: R`$2\cdot 3+4$`, p: '2*3+4', min: .5 },
      { a: R`Der Graph von $f(x)=3x$ wird um 2 nach oben verschoben. **Gib** die neue Gleichung **an**.`, l: R`$g(x)=3x+2$`, p: '3*x+2', min: 1, afb: 2 },
      { a: R`Wie viele Punkte braucht man mindestens, um eine Gerade zu zeichnen?`, l: R`2 Punkte`, min: .5 },
    ],
    [
      { a: R`Welche Gleichung passt zum Graphen?`, wahl: [R`$f(x)=2x+1$`, R`$f(x)=-x+2$`, R`$f(x)=x-2$`], l: R`C: $f(x)=x-2$`, w: R`$b=-2$, $m=1$`, p: 'x-2', min: 1, bild: gerade([[1, -2]]) },
      { a: R`Eine Gerade hat die Steigung 2 und geht durch $(0|-1)$. Welchen $y$-Wert hat sie bei $x=3$?`, l: R`$5$`, w: R`$2\cdot 3-1$`, p: '2*3-1', min: 1 },
      { a: R`Die Geraden zu $f(x)=x+2$ und $g(x)=3x+2$ haben einen Punkt gemeinsam. **Gib** ihn **an**.`, l: R`$(0|2)$`, w: R`gleicher $y$-Achsenabschnitt`, p: 'V(0,2)', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine lineare Funktion hat diese Wertetabelle. **Gib** ihre Gleichung **an**.`, l: R`$f(x)=3x+1$`, w: R`$f(0)=1$; je Schritt $+3$`, p: '(4-1)*x+1', min: 1, bild: { tabelle: [['$x$', '$0$', '$1$', '$2$'], ['$f(x)$', '$1$', '$4$', '$7$']] } },
      { a: R`**Berechne** den Funktionswert von $f(x)=\frac{1}{3}x-2$ an der Stelle $x=9$.`, l: R`$1$`, w: R`$3-2$`, p: '9/3-2', min: .5 },
      { a: R`Welche Steigung hat eine Gerade, die parallel zur $x$-Achse verläuft?`, l: R`$m=0$`, min: .5 },
      { a: R`Ist eine Gerade parallel zur $y$-Achse der Graph einer Funktion? **Begründe**.`, l: R`Nein, zu einem $x$-Wert gehören dort unendlich viele $y$-Werte.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'punkte', name: 'Gleichung aus Punkten', saetze: [
    [
      { a: R`**Gib** die Formel für die Steigung durch $P(x_1|y_1)$ und $Q(x_2|y_2)$ **an**.`, l: R`$m=\frac{y_2-y_1}{x_2-x_1}$`, p: "'m=\\\\frac{y_2-y_1}{x_2-x_1}'", min: .5 },
      { a: R`**Berechne** die Steigung der Geraden durch $A(1|2)$ und $B(3|8)$.`, l: R`$m=3$`, w: R`$\frac{8-2}{3-1}=\frac{6}{2}$`, p: '(8-2)/(3-1)', min: 1 },
      { a: R`Eine Gerade geht durch $(0|5)$ und hat die Steigung $-3$. **Gib** die Gleichung **an**.`, l: R`$f(x)=-3x+5$`, p: '-3*x+5', min: .5 },
      { a: R`Eine Gerade hat die Steigung 2 und geht durch $P(1|6)$. **Berechne** $b$.`, l: R`$b=4$`, w: R`$6=2\cdot 1+b$`, p: 'loese(2*1+b-6,b)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** die Gleichung der Geraden durch $A$ und $B$.`, l: R`$f(x)=x+1$`, w: R`$m=\frac{3}{3}=1$, $b=1$`, p: '(4-1)/(3-0)*x+1', min: 1, bild: { graph: { x: [-2, 5], y: [-1, 5], punkte: { A: [0, 1], B: [3, 4] } } } },
      { a: R`**Berechne** die Steigung der Geraden durch $P(-1|4)$ und $Q(1|0)$.`, l: R`$m=-2$`, w: R`$\frac{0-4}{1-(-1)}=\frac{-4}{2}$`, p: '(0-4)/(1-(-1))', min: 1 },
      { a: R`Amir rechnet für $A(2|1)$ und $B(4|7)$: $m=\frac{4-2}{7-1}$. **Korrigiere**.`, l: R`$m=\frac{7-1}{4-2}=3$`, w: R`Höhenunterschied durch waagerechten Unterschied`, p: '(7-1)/(4-2)', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Gerade geht durch $(0|2)$ und $(4|10)$. **Gib** ihre Gleichung **an**.`, l: R`$f(x)=2x+2$`, w: R`$m=\frac{10-2}{4-0}=2$`, p: '(10-2)/4*x+2', min: 1.5 },
      { a: R`Eine Gerade hat die Steigung $-1$ und geht durch $P(2|3)$. **Berechne** $b$.`, l: R`$b=5$`, w: R`$3=-2+b$`, p: 'loese(-1*2+b-3,b)', min: 1 },
      { a: R`Liegen $A(0|0)$, $B(1|2)$ und $C(3|6)$ auf einer Geraden?`, l: R`Ja, alle liegen auf $y=2x$.`, p: '2/1==6/3', min: 1, afb: 2 },
    ],
  ] },
  { id: 'nullstellen', name: 'Nullstellen und Schnittpunkte', saetze: [
    [
      { a: R`Was ist eine Nullstelle einer Funktion?`, l: R`ein $x$-Wert mit $f(x)=0$`, w: R`Dort trifft der Graph die $x$-Achse.`, min: .5 },
      { a: R`**Berechne** die Nullstelle von $f(x)=2x-8$.`, l: R`$x=4$`, w: R`$2x=8$`, p: 'loese(2*x-8,x)', min: 1 },
      { a: R`Wie berechnet man die Schnittstelle zweier Geraden $f$ und $g$?`, l: R`$f(x)=g(x)$ setzen und nach $x$ auflösen`, min: .5 },
      { a: R`**Berechne** die Schnittstelle von $f(x)=3x+1$ und $g(x)=x+7$.`, l: R`$x=3$`, w: R`$2x=6$`, p: 'loese(3*x+1-x-7,x)', min: 1 },
    ],
    [
      { a: R`**Lies** die Nullstelle und den Schnittpunkt mit der $y$-Achse **ab**.`, l: R`Nullstelle $x=2$, Schnittpunkt $(0|-1)$`, p: '(loese(x/2-1,x)[0],V(0,-1))', min: 1, bild: gerade([[.5, -1]]) },
      { a: R`**Berechne** die Nullstelle von $f(x)=-3x+12$.`, l: R`$x=4$`, w: R`$3x=12$`, p: 'loese(-3*x+12,x)', min: 1 },
      { a: R`Hat $f(x)=5$ eine Nullstelle?`, l: R`Nein, der Funktionswert ist immer 5.`, min: .5 },
      { a: R`Tarik gibt als Nullstelle von $f(x)=x+6$ den Wert 6 an. **Korrigiere**.`, l: R`$x=-6$`, w: R`6 ist der $y$-Achsenabschnitt.`, p: 'loese(x+6,x)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** den Schnittpunkt der beiden Geraden **ab**.`, l: R`$S(1|2)$`, p: 'V(1,1+1)', min: .5, bild: gerade([[1, 1], [-1, 3]]) },
      { a: R`Schneiden sich die Graphen von $f(x)=2x+1$ und $g(x)=2x-4$?`, l: R`Nein, sie sind parallel (gleiche Steigung).`, min: 1 },
      { a: R`Bei $x=2$ schneiden sich die Graphen von $f(x)=x+3$ und $g(x)=4x-3$. **Berechne** den $y$-Wert.`, l: R`$y=5$`, w: R`$f(2)=2+3$`, p: '2+3', min: 1 },
      { a: R`Eine Gerade hat die Steigung 3 und die Nullstelle $x=2$. **Gib** ihre Gleichung **an**.`, l: R`$f(x)=3x-6$`, w: R`$0=3\cdot 2+b$`, p: 'expand(3*(x-2))', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'wachstum', name: 'Lineares Wachstum', saetze: [
    [
      { a: R`Woran erkennt man lineares Wachstum?`, l: R`In gleichen Zeitschritten kommt immer gleich viel dazu.`, min: .5 },
      { a: R`In einem Becken stehen $20 cm$ Wasser, jede Minute kommen $3 cm$ dazu. **Gib** die Höhe $h(t)$ in cm nach $t$ Minuten **an**.`, l: R`$h(t)=3t+20$`, p: '3*t+20', min: 1 },
      { a: R`Eine Kerze ist $18 cm$ hoch und wird je Stunde $2 cm$ kürzer. Wann ist sie abgebrannt?`, l: R`nach $9 h$`, w: R`$18-2t=0$`, p: 'loese(18-2*t,t)', min: 1 },
      { a: R`Die Kosten sind $k(x)=0,3x+10$ (in Euro). Was bedeutet die 10?`, l: R`die Grundgebühr, also die Kosten bei $x=0$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viel Liter fließen pro Minute in den Tank?`, l: R`$5 l$ je Minute`, w: R`in $4 min$ von $10 l$ auf $30 l$: $20:4$`, p: '(30-10)/4', min: 1,
        bild: { graph: { x: [0, 6], y: [0, 40], ex: 1, ey: 10, geraden: [[5, 10]], punkte: { ' ': [0, 10], '  ': [4, 30] }, nx: '$t$ in min', ny: 'Volumen in l' } } },
      { a: R`Ein Fahrradverleih nimmt $5 €$ Grundgebühr und $3 €$ je Stunde. **Berechne** den Preis für 4 Stunden.`, l: R`$17 €$`, w: R`$3\cdot 4+5$`, p: '3*4+5', min: .5 },
      { a: R`Passt $f(t)=-4t+50$ zu einem Tank, der gefüllt oder geleert wird? **Begründe**.`, l: R`geleert, die Steigung ist negativ`, min: .5 },
      { a: R`Tarif A: $10 €$ fest und $1 €$ je Stunde. Tarif B: $3 €$ je Stunde ohne feste Kosten. Bei wie vielen Stunden kosten beide gleich viel?`, l: R`bei $5$ Stunden`, w: R`$10+x=3x$`, p: 'loese(10+x-3*x,x)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Beschreibt die Tabelle lineares Wachstum?`, l: R`Nein, die Zunahme ist erst 2, dann 4, dann 8.`, min: 1, bild: { tabelle: [['$t$', '$0$', '$1$', '$2$', '$3$'], ['$B(t)$', '$2$', '$4$', '$8$', '$16$']] } },
      { a: R`Eine Pflanze ist $6 cm$ hoch und wächst jede Woche um $4 cm$. Wie hoch ist sie nach 5 Wochen?`, l: R`$26 cm$`, w: R`$6+5\cdot 4$`, p: '6+5*4', min: .5 },
      { a: R`Ein Bestand wächst linear in 3 Tagen von 10 auf 22. Wie groß ist die Zunahme pro Tag?`, l: R`$4$`, w: R`$12:3$`, p: '(22-10)/3', min: 1 },
      { a: R`Ein Sparschwein enthält $40 €$, jeden Monat kommen $15 €$ dazu. Nach wie vielen Monaten sind es $100 €$?`, l: R`nach 4 Monaten`, w: R`$15t+40=100$`, p: 'loese(15*t+40-100,t)', min: 1, afb: 2 },
    ],
  ] },
] });
})();

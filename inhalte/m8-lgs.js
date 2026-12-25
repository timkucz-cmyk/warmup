/* Mathe 8 – Lineare Gleichungssysteme. Datenformat: README.md */
'use strict';
(() => {
const gerade = (geraden, mehr) => ({ graph: { x: [-3, 6], y: [-2, 5], geraden, ...mehr } });
// Rechenprüfung: Lösung (x|y) aus zwei Termen, die null sein sollen
const lgs = (g, h) => `V(*[solve((${g},${h}),(x,y))[k] for k in (x,y)])`;

WARMUP.thema('m8-lgs', { unterthemen: [
  { id: 'zweivariablen', name: 'Gleichungen mit zwei Variablen', saetze: [
    [
      { a: R`Ist $(2|3)$ eine Lösung von $2x+y=7$?`, l: R`Ja, $2\cdot 2+3=7$`, p: '2*2+3==7', min: .5 },
      { a: R`**Stelle** $2x+y=9$ nach $y$ **um**.`, l: R`$y=-2x+9$`, p: '9-2*x', min: .5 },
      { a: R`Wie liegen alle Lösungen von $x+y=5$ im Koordinatensystem?`, l: R`auf einer Geraden, $y=-x+5$`, p: '5-x', min: .5 },
      { a: R`$3x+y=10$. **Bestimme** $y$ für $x=2$.`, l: R`$y=4$`, w: R`$10-6$`, p: '10-3*2', min: .5 },
    ],
    [
      { a: R`**Nenne** alle Lösungen von $x+y=3$ mit natürlichen Zahlen.`, l: R`$(0|3)$, $(1|2)$, $(2|1)$ und $(3|0)$`, p: '(V(0,3),V(1,2),V(2,1),V(3,0))', min: 1 },
      { a: R`**Stelle** $4x-2y=6$ nach $y$ **um**.`, l: R`$y=2x-3$`, w: R`$-2y=-4x+6$`, p: 'expand((4*x-6)/2)', min: 1, afb: 2 },
      { a: R`Wie viele Lösungen hat die Gleichung $x+2y=8$, wenn für $x$ und $y$ alle Zahlen erlaubt sind?`, l: 'unendlich viele', min: .5 },
      { a: R`Welches Zahlenpaar löst $x-y=4$?`, wahl: [R`$(4|8)$`, R`$(7|3)$`, R`$(2|2)$`], l: R`B: $(7|3)$`, w: R`$7-3=4$`, p: "'(7|3)'", min: 1 },
    ],
    [
      { a: R`Wann ist ein Zahlenpaar Lösung eines linearen Gleichungssystems?`, l: R`wenn es alle Gleichungen des Systems erfüllt`, min: .5 },
      { a: R`Ist $(3|1)$ eine Lösung des Systems $x+y=4$ und $x-y=1$?`, l: R`Nein, die zweite Gleichung stimmt nicht: $3-1=2$`, p: '3+1==4 and 3-1==1', min: 1 },
      { a: R`Hefte kosten $2 €$, Stifte $1 €$. **Gib** eine Gleichung für $x$ Hefte und $y$ Stifte **an**, die zusammen $12 €$ kosten.`, l: R`$2x+y=12$`, p: "'2x+y=12'", min: 1 },
      { a: R`$5x-y=3$. **Bestimme** $x$ für $y=7$.`, l: R`$x=2$`, w: R`$5x=10$`, p: 'loese(5*x-7-3,x)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'grafisch', name: 'Grafisch lösen', saetze: [
    [
      { a: R`**Lies** die Lösung des Gleichungssystems **ab**.`, l: R`$(2|3)$, also $x=2$ und $y=3$`, p: lgs('y-x-1', 'y+x-5'), min: .5, bild: gerade([[1, 1], [-1, 5]]) },
      { a: R`Was bedeutet der Schnittpunkt zweier Geraden für das Gleichungssystem?`, l: R`Seine Koordinaten sind die Lösung.`, min: .5 },
      { a: R`**Gib** Steigung und $y$-Achsenabschnitt der Geraden zu $y-3x=2$ **an**.`, l: R`$m=3$, $b=2$`, w: R`$y=3x+2$`, p: '(3,2)', min: 1 },
      { a: R`Liegt $(1|4)$ auf beiden Geraden $y=x+3$ und $y=-2x+6$?`, l: R`Ja, $1+3=4$ und $-2+6=4$`, p: '1+3==4 and -2*1+6==4', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** die beiden Geradengleichungen des Systems **an**.`, l: R`$y=2x-1$ und $y=-x+2$`, w: R`Schnittpunkt $(1|1)$`, p: '(2*x-1,-x+2)', min: 1.5, afb: 2, bild: gerade([[2, -1], [-1, 2]]) },
      { a: R`Ein System besteht aus zwei parallelen Geraden, die nicht aufeinander liegen. Wie viele Lösungen hat es?`, l: 'keine', w: 'kein gemeinsamer Punkt', min: .5 },
      { a: R`**Bringe** $x+y=6$ in die Form $y=m\cdot x+b$.`, l: R`$y=-x+6$`, p: '6-x', min: .5 },
      { a: R`Wie kontrolliert man eine abgelesene Lösung?`, l: R`Werte in beide Gleichungen einsetzen`, min: .5 },
    ],
    [
      { a: R`**Nenne** die Schritte, um ein Gleichungssystem grafisch zu lösen.`, l: R`nach $y$ umstellen, beide Geraden zeichnen, Schnittpunkt ablesen`, min: 1 },
      { a: R`**Lies** die Lösung **ab**.`, l: R`$(2|0)$`, p: lgs('y-x/2+1', 'y+x-2'), min: .5, bild: gerade([[.5, -1], [-1, 2]]) },
      { a: R`Eine Gerade ist $x=3$, die andere $y=x-1$. **Gib** den Schnittpunkt **an**.`, l: R`$(3|2)$`, w: R`$3-1=2$`, p: 'V(3,3-1)', min: 1 },
      { a: R`Welchen Nachteil hat das grafische Lösen?`, l: R`Man liest nur ungenau ab, besonders bei Brüchen.`, min: .5 },
    ],
  ] },
  { id: 'einsetzen', name: 'Einsetzen und Gleichsetzen', saetze: [
    [
      { a: R`**Löse** das System: $y=2x$ und $x+y=9$`, l: R`$(3|6)$`, w: R`$x+2x=9$`, p: lgs('y-2*x', 'x+y-9'), min: 1.5 },
      { a: R`Wann bietet sich das Gleichsetzungsverfahren an?`, l: R`wenn beide Gleichungen nach derselben Variablen aufgelöst sind`, min: .5 },
      { a: R`**Löse** das System: $y=x+4$ und $y=3x$`, l: R`$(2|6)$`, w: R`$x+4=3x$`, p: lgs('y-x-4', 'y-3*x'), min: 1.5 },
    ],
    [
      { a: R`$y=x-1$ wird in $2x+y=8$ eingesetzt. **Gib** die entstehende Gleichung **an**.`, l: R`$2x+(x-1)=8$`, w: R`$3x=9$, Lösung $(3|2)$`, p: "'2x+(x-1)=8'", min: 1 },
      { a: R`**Löse** das System: $x=4$ und $x+3y=10$`, l: R`$(4|2)$`, w: R`$3y=6$`, p: lgs('x-4', 'x+3*y-10'), min: 1 },
      { a: R`Mira setzt $y=x+2$ in $5x-y=6$ ein: $5x-x+2=6$. **Korrigiere** die Gleichung.`, l: R`$5x-(x+2)=6$`, w: R`Die Klammer fehlt. Lösung: $(2|4)$`, p: "'5x-(x+2)=6'", min: 1, afb: 2 },
    ],
    [
      { a: R`**Löse** das System: $y=2x-3$ und $y=x+1$`, l: R`$(4|5)$`, w: R`$2x-3=x+1$`, p: lgs('y-2*x+3', 'y-x-1'), min: 1.5 },
      { a: R`Ein System hat die Lösung $x=3$. Eine Gleichung ist $y=4x-5$. **Bestimme** $y$.`, l: R`$y=7$`, w: R`$4\cdot 3-5$`, p: '4*3-5', min: .5 },
      { a: R`Welches Verfahren ist für $y=5x+1$ und $3x+2y=15$ am günstigsten?`, wahl: ['Einsetzen', 'Gleichsetzen', 'Zeichnen'], l: 'A: Einsetzen', w: R`$y$ ist schon frei: $3x+2(5x+1)=15$`, min: 1 },
      { a: R`Was fehlt noch, wenn man beim Gleichsetzen $x=2$ berechnet hat?`, l: R`Den Wert für $y$ durch Einsetzen berechnen.`, min: .5 },
    ],
    [
      { a: R`**Löse** das System: $x=3y$ und $x-y=8$`, l: R`$(12|4)$`, w: R`$3y-y=8$, $y=4$`, p: lgs('x-3*y', 'x-y-8'), min: 1.5, afb: 2 },
      { a: R`**Löse** die Gleichung $x+2(x+1)=11$.`, l: R`$x=3$`, w: R`$3x+2=11$`, p: 'loese(x+2*(x+1)-11,x)', min: 1 },
      { a: R`**Stelle** $x-y=5$ nach $x$ **um**.`, l: R`$x=y+5$`, p: 'y+5', min: .5 },
      { a: R`Was erreicht man durch das Einsetzen einer Gleichung in die andere?`, l: R`Es bleibt eine Gleichung mit nur einer Variablen.`, min: .5 },
    ],
  ] },
  { id: 'addition', name: 'Additionsverfahren', saetze: [
    [
      { a: R`**Löse** das System: $x+y=10$ und $x-y=4$`, l: R`$(7|3)$`, w: R`Addieren: $2x=14$`, p: lgs('x+y-10', 'x-y-4'), min: 1.5 },
      { a: R`Was ist das Ziel des Additionsverfahrens?`, l: R`Beim Addieren der Gleichungen fällt eine Variable weg.`, min: .5 },
      { a: R`**Addiere** die Gleichungen $3x+2y=11$ und $x-2y=1$.`, l: R`$4x=12$`, w: R`Lösung: $(3|1)$`, p: "'4x=12'", min: 1 },
      { a: R`**Multipliziere** die Gleichung $x-2y=3$ mit 4.`, l: R`$4x-8y=12$`, p: '(4*x-8*y,4*3)', min: .5 },
    ],
    [
      { a: R`$2x+y=7$ und $5x-3y=1$: Womit multipliziert man die erste Gleichung, damit $y$ beim Addieren wegfällt?`, l: R`mit 3`, w: R`$6x+3y=21$`, p: '3/1', min: 1 },
      { a: R`**Löse** das System: $2x+y=8$ und $x-y=1$`, l: R`$(3|2)$`, w: R`Addieren: $3x=9$`, p: lgs('2*x+y-8', 'x-y-1'), min: 1.5 },
      { a: R`Ali multipliziert $x+3y=5$ mit 2 und schreibt $2x+6y=5$. **Korrigiere**.`, l: R`$2x+6y=10$`, w: R`Auch die rechte Seite wird multipliziert.`, p: '(2*x+6*y,2*5)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Subtrahiere** die zweite Gleichung von der ersten: $5x+y=17$ und $2x+y=8$`, l: R`$3x=9$`, w: R`Lösung: $(3|2)$`, p: "'3x=9'", min: 1 },
      { a: R`Welche Variable fällt weg, wenn man $4x-3y=5$ und $-4x+7y=3$ addiert?`, l: R`$x$, es bleibt $4y=8$`, p: "'4y=8'", min: .5 },
      { a: R`Aus dem System $x+y=7$ und $2x-y=2$ erhält man $x=3$. **Bestimme** $y$.`, l: R`$y=4$`, w: R`$7-3$`, p: '7-3', min: .5 },
      { a: R`**Löse** das System: $x+2y=8$ und $-x+y=1$`, l: R`$(2|3)$`, w: R`Addieren: $3y=9$`, p: lgs('x+2*y-8', '-x+y-1'), min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'loesbarkeit', name: 'Lösbarkeit', saetze: [
    [
      { a: R`Wie viele Lösungen kann ein lineares Gleichungssystem mit zwei Variablen haben?`, l: R`keine, genau eine oder unendlich viele`, min: .5 },
      { a: R`Wie viele Lösungen hat das System $y=2x+1$ und $y=2x-3$? **Begründe**.`, l: R`keine, die Geraden sind parallel und verschieden`, min: 1 },
      { a: R`Beim Lösen eines Systems entsteht $0=5$. Was folgt daraus?`, l: R`Das System hat keine Lösung.`, min: .5 },
      { a: R`Wie viele Lösungen hat das System $x+y=3$ und $2x+2y=6$?`, l: R`unendlich viele`, w: R`Die zweite Gleichung ist das Doppelte der ersten.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viele Lösungen hat das dargestellte Gleichungssystem?`, l: 'keine', w: R`Beide Geraden haben die Steigung $\frac{1}{2}$.`, min: .5, bild: gerade([[.5, 2], [.5, -1]]) },
      { a: R`Beim Lösen eines Systems entsteht $0=0$. Wie liegen die beiden Geraden?`, l: R`Sie sind identisch (liegen aufeinander).`, min: 1 },
      { a: R`Woran erkennt man an $y=m_1x+b_1$ und $y=m_2x+b_2$, dass es genau eine Lösung gibt?`, l: R`Die Steigungen sind verschieden: $m_1\neq m_2$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welches System hat keine Lösung?`, wahl: [R`$y=x+1$ und $y=-x+1$`, R`$y=x$ und $y=3x$`, R`$y=4x+1$ und $y=4x+2$`], l: R`C: $y=4x+1$ und $y=4x+2$`, w: 'gleiche Steigung, verschiedene Achsenabschnitte', min: 1 },
      { a: R`Für welches $a$ hat das System $y=a\cdot x+1$ und $y=3x-2$ keine Lösung?`, l: R`$a=3$`, w: R`Dann sind die Geraden parallel.`, p: 'loese(a-3,a)', min: 1, afb: 2 },
      { a: R`Sind $y=-x+4$ und $x+y=4$ dieselbe Gerade?`, l: R`Ja, Umstellen ergibt beide Male $y=-x+4$.`, p: '-x+4==4-x', min: .5 },
      { a: R`Können zwei verschiedene Geraden genau zwei gemeinsame Punkte haben?`, l: R`Nein, durch zwei Punkte geht nur eine Gerade.`, min: .5 },
    ],
  ] },
  { id: 'aufstellen', name: 'Gleichungssysteme aufstellen', saetze: [
    [
      { a: R`**Stelle** ein System **auf**: Zwei Zahlen haben die Summe 15 und die Differenz 3.`, l: R`$x+y=15$ und $x-y=3$`, w: R`Lösung: $(9|6)$`, p: "('x+y=15','x-y=3')", min: 1 },
      { a: R`2 Tee und 1 Kakao kosten $7 €$, 1 Tee und 1 Kakao kosten $5 €$. Wie teuer ist ein Tee?`, l: R`$2 €$`, w: R`Differenz der beiden Preise: $7-5$`, p: '7-5', min: 1, afb: 2 },
      { a: R`Auf einem Hof leben $h$ Hühner und $k$ Kühe. Was gibt der Term $2h+4k$ an?`, l: R`die Anzahl aller Beine`, min: .5 },
    ],
    [
      { a: R`Das Rechteck hat den Umfang $20 cm$, $a$ ist $2 cm$ länger als $b$. **Gib** zwei Gleichungen **an**.`, l: R`$2a+2b=20$ und $a=b+2$`, w: R`Lösung: $a=6$, $b=4$`, p: "('2a+2b=20','a=b+2')", min: 1.5, bild: { punkte: { A: [0, 0], B: [6, 0], C: [6, 4], D: [0, 4] }, flaeche: 'ABCD', texte: { AB: '$a$', BC: '$b$' }, hoch: 3.4 } },
      { a: R`Was legt man beim Aufstellen eines Gleichungssystems zuerst fest?`, l: R`die Bedeutung der beiden Variablen (mit Einheit)`, min: .5 },
      { a: R`Zwei Zahlen haben die Summe 12, die eine ist doppelt so groß wie die andere. **Nenne** beide Zahlen.`, l: R`$4$ und $8$`, w: R`$x+2x=12$`, p: '(12/3,2*12/3)', min: 1, afb: 2 },
    ],
    [
      { a: R`10 Münzen, nur $1 €$ und $2 €$, ergeben zusammen $14 €$. **Stelle** ein Gleichungssystem **auf** ($x$: Anzahl $1 €$, $y$: Anzahl $2 €$).`, l: R`$x+y=10$ und $x+2y=14$`, w: R`Lösung: $(6|4)$`, p: "('x+y=10','x+2y=14')", min: 1.5, afb: 2 },
      { a: R`Welche Gleichung passt? „Es gibt dreimal so viele Kinder ($k$) wie Erwachsene ($e$).“`, wahl: [R`$k=3e$`, R`$e=3k$`, R`$k+e=3$`], l: R`A: $k=3e$`, w: R`Probe: 2 Erwachsene, 6 Kinder`, p: "'k=3e'", min: 1 },
      { a: R`Ein Kinobesuch: Erwachsene zahlen $10 €$, Kinder $6 €$. **Gib** einen Term für den Preis von $e$ Erwachsenen und $k$ Kindern **an**.`, l: R`$10e+6k$`, p: '10*e+6*k', min: .5 },
    ],
  ] },
] });
})();

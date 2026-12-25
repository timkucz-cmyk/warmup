/* Mathe Q2 – Abstände und Scharen. Datenformat: README.md */
'use strict';
(() => {
const quader = (texte) => ({
  punkte: { A: [0, 0], B: [6, 0], C: [7.8, 1.3], D: [1.8, 1.3], E: [0, 3], F: [6, 3], G: [7.8, 4.3], H: [1.8, 4.3] },
  linien: ['AB', 'BC', 'BF', 'AE', 'EF', 'FG', 'GH', 'HE', 'CG'], verdeckt: ['AD', 'DC', 'DH'], ecken: 'ABCDEFGH', texte,
});

WARMUP.thema('mq2-geometrie', { unterthemen: [
  { id: 'punkt-ebene', name: 'Abstand Punkt–Ebene', saetze: [
    [
      { a: R`**Geben Sie** den Abstand von $P$ mit Ortsvektor $\vec{p}$ zu $E: \vec{n}\cdot\vec{x}=d$ als Formel **an**.`, l: R`$\frac{|\vec{n}\cdot\vec{p}-d|}{|\vec{n}|}$`, w: 'aus der Hesseschen Normalenform', min: 1 },
      { a: R`**Berechnen Sie** den Abstand von $P(4|1|3)$ zu $E: 2x_1+x_2+2x_3=3$.`, l: R`$4$`, w: R`$\frac{|8+1+6-3|}{3}=\frac{12}{3}$`, p: 'abs(skal((2,1,2),(4,1,3))-3)/betrag((2,1,2))', min: 1.5 },
      { a: R`Welchen Abstand hat $P(1|2|7)$ von der Ebene $E: x_3=3$?`, l: R`$4$`, w: R`$7-3=4$`, p: 'abs(7-3)', min: .5 },
      { a: R`Der Abstand eines Punktes $P$ zu einer Ebene $E$ ist null. Was bedeutet das?`, l: R`$P$ liegt in $E$.`, min: .5 },
    ],
    [
      { a: R`Wie erhält man den Lotfußpunkt von $P$ auf einer Ebene $E$?`, l: R`Lotgerade durch $P$ mit $E$ schneiden`, min: .5 },
      { a: R`**Geben Sie** die Lotgerade durch $P(1|0|3)$ zur Ebene $E: 2x_1-x_2+2x_3=5$ **an**.`, l: R`$\vec{x}=\vek{1;0;3}+t\cdot\vek{2;-1;2}$`, w: 'Richtungsvektor = Normalenvektor', p: "'\\\\vek{1;0;3}+t\\\\cdot\\\\vek{2;-1;2}'", min: 1 },
      { a: R`**Berechnen Sie** den Abstand des Ursprungs von $E: x_1+2x_2+2x_3=12$.`, l: R`$4$`, w: R`$\frac{12}{\sqrt{1+4+4}}=\frac{12}{3}$`, p: 'abs(0-12)/betrag((1,2,2))', min: 1 },
      { a: R`Eine Lotgerade startet in $P$ mit Richtungsvektor $\vec{n}$, $|\vec{n}|=3$. Sie trifft $E$ bei $t=2$. Wie weit ist $P$ von $E$ entfernt?`, l: R`$6$`, w: R`$2\cdot3=6$`, p: '2*3', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** einen Normaleneinheitsvektor von $E: 3x_1+4x_3=10$.`, l: R`$\frac{1}{5}\cdot\vek{3;0;4}$`, w: R`$\sqrt{9+16}=5$`, p: "'\\\\frac{1}{5}\\\\cdot\\\\vek{3;0;4}'", min: 1 },
      { a: R`Das Lot von $P(1|2|3)$ auf $E$ hat den Fußpunkt $F(3|2|4)$. **Bestimmen Sie** den Spiegelpunkt von $P$ an $E$.`, l: R`$(5|2|5)$`, w: R`$\vec{PF}=\vek{2;0;1}$ zweimal anhängen`, p: 'V(1+2*(3-1),2+2*(2-2),3+2*(4-3))', min: 1 },
      { a: R`Welche beiden Ebenen bilden alle Punkte mit Abstand $2$ zur $x_1x_2$-Ebene?`, l: R`$x_3=2$ und $x_3=-2$`, p: '(2,-2)', min: .5 },
      { a: R`Luca berechnet den Abstand des Ursprungs von $E: 2x_1+2x_2+x_3=6$ als $|0-6|=6$. **Korrigieren Sie**.`, l: R`$\frac{6}{3}=2$`, w: R`durch $|\vec{n}|=3$ teilen`, p: 'abs(0-6)/betrag((2,2,1))', min: 1, afb: 2 },
    ],
    [
      { a: R`Welchen Abstand hat $G$ im Quader von der Ebene durch $A$, $B$ und $F$?`, l: R`$4$`, w: R`Lotfußpunkt ist $F$.`, p: '4', min: 1,
        bild: quader({ AB: '$6$', BC: '$4$', CG: '$3$' }) },
      { a: R`Unter welchem Winkel trifft die kürzeste Verbindung von einem Punkt außerhalb zu einer Ebene auf die Ebene?`, l: R`$90°$`, p: "'90°'", min: .5 },
      { a: R`Hat $P(1|1|1)$ von $E: x_1+2x_2-2x_3=4$ den Abstand $1$?`, l: R`Ja, denn $\frac{|1+2-2-4|}{3}=1$.`, p: 'abs(skal((1,2,-2),(1,1,1))-4)/betrag((1,2,-2))==1', min: 1 },
      { a: R`Für welche $d$ hat der Ursprung von $E: 2x_1-x_2+2x_3=d$ den Abstand $2$?`, l: R`$d=6$ oder $d=-6$`, w: R`$\frac{|d|}{3}=2$`, p: '(2*betrag((2,-1,2)),-2*betrag((2,-1,2)))', min: 1, afb: 2 },
    ],
  ] },
  { id: 'punkt-gerade', name: 'Abstand Punkt–Gerade', saetze: [
    [
      { a: R`$F$ ist der Lotfußpunkt von $P$ auf einer Geraden mit Richtungsvektor $\vec{r}$. Was gilt für $\vec{PF}$ und $\vec{r}$?`, l: R`$\vec{PF}\cdot\vec{r}=0$`, min: .5 },
      { a: R`Der Lotfußpunkt von $P(3|3|4)$ auf $g$ ist $F(1|2|2)$. **Berechnen Sie** den Abstand von $P$ zu $g$.`, l: R`$3$`, w: R`$|\vec{PF}|=\sqrt{4+1+4}$`, p: 'betrag((1-3,2-3,2-4))', min: 1 },
      { a: R`**Bestimmen Sie** die Ebene durch $P(1|2|3)$, die senkrecht zu einer Geraden mit Richtungsvektor $\vek{1;1;2}$ ist.`, l: R`$x_1+x_2+2x_3=9$`, w: R`$1+2+6=9$`, p: "('x_1+x_2+2x_3=9',str(skal((1,1,2),(1,2,3))))", min: 1.5, afb: 2 },
      { a: R`**Berechnen Sie** den Abstand von $P(5|3|4)$ zur $x_1$-Achse.`, l: R`$5$`, w: R`$\sqrt{3^2+4^2}$`, p: 'betrag((3,4))', min: 1 },
    ],
    [
      { a: R`$g$ geht durch $A$ und hat den Richtungsvektor $\vec{r}$. **Geben Sie** den Abstand von $P$ zu $g$ mit dem Vektorprodukt **an**.`, l: R`$\frac{|\vec{AP}\times\vec{r}|}{|\vec{r}|}$`, w: 'Parallelogrammfläche durch Grundseite', min: 1 },
      { a: R`Es ist $|\vec{AP}\times\vec{r}|=12$ und $|\vec{r}|=3$. **Berechnen Sie** den Abstand von $P$ zur Geraden durch $A$ mit Richtung $\vec{r}$.`, l: R`$4$`, p: '12/3', min: .5 },
      { a: R`Es ist $\vec{r}=\vek{1;2;0}$ und $\vec{PF}=\vek{t;2t-5;0}$. Für welches $t$ ist $F$ der Lotfußpunkt?`, l: R`$t=2$`, w: R`$t+4t-10=0$`, p: 'loese(skal((1,2,0),(t,2*t-5,0)),t)', min: 1.5 },
      { a: R`$A$ liegt auf $g$, der Abstand von $P$ zu $A$ ist $5$. Was wissen Sie über den Abstand von $P$ zu $g$?`, l: R`Er ist höchstens $5$.`, p: '5', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lesen Sie** den Lotfußpunkt von $P$ auf der Geraden $g$ **ab**.`, l: R`$F(2|1)$`, w: R`$\vek{1;-2}\cdot\vek{2;1}=0$`, p: 'V(2,1)', min: 1,
        bild: { graph: { x: [-3, 5], y: [-1, 5], geraden: [[.5, 0]], punkte: { P: [1, 3] } } } },
      { a: R`Emil nimmt als Abstand von $P$ zu $g$ immer die Entfernung zum Stützpunkt. **Korrigieren Sie**.`, l: 'Es zählt die Entfernung zum Lotfußpunkt, die kürzeste.', min: 1, afb: 2 },
      { a: R`**Berechnen Sie** den Abstand von $P(0|3|4)$ zur $x_2$-Achse.`, l: R`$4$`, w: R`Lotfußpunkt $(0|3|0)$`, p: 'betrag((0,4))', min: 1 },
      { a: R`Die Entfernung von $P$ zum Geradenpunkt mit Parameter $t$ ist $\sqrt{(t-3)^2+16}$. **Geben Sie** den Abstand von $P$ zur Geraden **an**.`, l: R`$4$`, w: R`kleinster Wert bei $t=3$`, p: 'sqrt((3-3)**2+16)', min: 1 },
    ],
  ] },
  { id: 'parallel', name: 'Abstand paralleler Objekte', saetze: [
    [
      { a: R`Wie führt man den Abstand zweier paralleler Ebenen auf einen einfacheren Abstand zurück?`, l: 'Abstand eines Punktes der einen von der anderen Ebene', min: .5 },
      { a: R`**Berechnen Sie** den Abstand von $E: 2x_1+2x_2+x_3=3$ und $F: 2x_1+2x_2+x_3=15$.`, l: R`$4$`, w: R`$\frac{15-3}{3}=4$`, p: 'abs(15-3)/betrag((2,2,1))', min: 1 },
      { a: R`Welchen Abstand haben die Ebenen $E: x_3=-2$ und $F: x_3=5$?`, l: R`$7$`, p: '5-(-2)', min: .5 },
      { a: R`$g$ ist parallel zu $E: x_1+2x_2+2x_3=1$ und geht durch $A(0|0|5)$. **Berechnen Sie** den Abstand von $g$ zu $E$.`, l: R`$3$`, w: R`$\frac{|10-1|}{3}=3$`, p: 'abs(skal((1,2,2),(0,0,5))-1)/betrag((1,2,2))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Zwei Ebenen schneiden sich. Welchen Abstand haben sie?`, l: R`$0$`, w: 'Sie haben gemeinsame Punkte.', p: '0', min: .5 },
      { a: R`$g$ und $h$ sind parallel. Welchen Abstand berechnet man, um den Abstand von $g$ und $h$ zu erhalten?`, l: R`den eines Punktes von $g$ zu $h$`, min: .5 },
      { a: R`**Berechnen Sie** den Abstand von $E: x_1+2x_2+2x_3=2$ und $F: 2x_1+4x_2+4x_3=16$.`, l: R`$2$`, w: R`$F: x_1+2x_2+2x_3=8$, $\frac{8-2}{3}=2$`, p: 'abs(16/2-2)/betrag((1,2,2))', min: 1.5, afb: 2 },
      { a: R`**Berechnen Sie** den Abstand von $g: \vec{x}=\vek{1;0;0}+t\cdot\vek{0;0;1}$ und $h: \vec{x}=\vek{4;4;0}+s\cdot\vek{0;0;1}$.`, l: R`$5$`, w: R`$\sqrt{3^2+4^2}$`, p: 'betrag((4-1,4-0))', min: 1 },
    ],
    [
      { a: R`Welchen Abstand haben im Quader die Geraden durch $A$, $B$ und durch $G$, $H$?`, l: R`$5$`, w: R`Diagonale $BG$: $\sqrt{4^2+3^2}$`, p: 'sqrt(4**2+3**2)', min: 1, afb: 2,
        bild: quader({ AB: '$6$', BC: '$4$', CG: '$3$' }) },
      { a: R`Ist $g$ mit Richtungsvektor $\vek{1;1;0}$ parallel zu $E: x_1-x_2+3x_3=4$?`, l: R`Ja, denn $\vec{r}\cdot\vec{n}=1-1+0=0$.`, p: 'skal((1,1,0),(1,-1,3))==0', min: .5 },
      { a: R`**Geben Sie** die beiden Ebenen **an**, die zu $E: 2x_1-x_2+2x_3=1$ parallel sind und den Abstand $3$ haben.`, l: R`$2x_1-x_2+2x_3=10$ und $2x_1-x_2+2x_3=-8$`, w: R`$1\pm3\cdot3$`, p: '(1+3*3,1-3*3)', min: 1.5 },
      { a: R`Hat der Abstand zweier paralleler Geraden an jeder Stelle denselben Wert?`, l: 'Ja, deshalb ist der gewählte Punkt egal.', min: .5 },
    ],
  ] },
  { id: 'volumen', name: 'Flächen und Volumen', saetze: [
    [
      { a: R`**Geben Sie** den Flächeninhalt des Dreiecks $ABC$ mit dem Vektorprodukt **an**.`, l: R`$\frac{1}{2}\cdot|\vec{AB}\times\vec{AC}|$`, min: .5 },
      { a: R`**Berechnen Sie** die Fläche des Parallelogramms, das $\vek{2;0;0}$ und $\vek{1;3;0}$ aufspannen.`, l: R`$6$`, w: R`$|\vek{0;0;6}|$`, p: 'betrag(kreuz((2,0,0),(1,3,0)))', min: 1 },
      { a: R`**Geben Sie** das Volumen des Spats **an**, den $\vec{a}$, $\vec{b}$ und $\vec{c}$ aufspannen.`, l: R`$|(\vec{a}\times\vec{b})\cdot\vec{c}|$`, w: 'Spatprodukt', min: .5 },
      { a: R`Es ist $\vec{a}\times\vec{b}=\vek{0;0;6}$ und $\vec{c}=\vek{1;2;4}$. **Berechnen Sie** das Volumen des Spats.`, l: R`$24$`, w: R`$6\cdot4$`, p: 'abs(skal((0,0,6),(1,2,4)))', min: 1 },
    ],
    [
      { a: R`Welchen Anteil am Spat aus $\vec{a}$, $\vec{b}$, $\vec{c}$ hat die dreiseitige Pyramide mit diesen drei Kanten?`, l: R`$\frac{1}{6}$`, w: R`$\frac{1}{3}$ für Pyramide, $\frac{1}{2}$ für Dreieck`, p: 'B(1,3)*B(1,2)', min: .5 },
      { a: R`Es ist $\vec{AB}\times\vec{AC}=\vek{4;-2;4}$. **Berechnen Sie** den Flächeninhalt des Dreiecks $ABC$.`, l: R`$3$`, w: R`$\frac{1}{2}\cdot\sqrt{16+4+16}$`, p: 'betrag((4,-2,4))/2', min: 1 },
      { a: R`Eine Pyramide hat die Grundfläche $9$ und die Höhe $4$. **Berechnen Sie** das Volumen.`, l: R`$12$`, w: R`$\frac{1}{3}\cdot9\cdot4$`, p: '9*4/3', min: .5 },
      { a: R`Für drei Vektoren ist $(\vec{a}\times\vec{b})\cdot\vec{c}=0$. Was bedeutet das für ihre Lage?`, l: 'Sie liegen in einer Ebene (linear abhängig).', w: R`Der Spat hat das Volumen $0$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Pyramide hat die Ecken $O(0|0|0)$, $A(3|0|0)$, $B(0|4|0)$ und $C(0|0|2)$. **Berechnen Sie** das Volumen.`, l: R`$4$`, w: R`$\frac{1}{3}\cdot\frac{3\cdot4}{2}\cdot2$`, p: '3*4*2/6', min: 1.5,
        bild: { punkte: { O: [0, 0], A: [-1.5, -1.5], B: [4, 0], C: [0, 2] }, linien: ['AB', 'BC', 'CA'], verdeckt: ['OA', 'OB', 'OC'], ecken: 'ABC', namen: { O: '$O$' } } },
      { a: R`Ein Spat hat das Volumen $30$ und die Grundfläche $6$. **Bestimmen Sie** seine Höhe.`, l: R`$5$`, w: R`$30:6=5$`, p: '30/6', min: .5 },
      { a: R`Ebru berechnet die Dreiecksfläche als $|\vec{AB}\times\vec{AC}|$. **Korrigieren Sie**.`, l: R`halbieren: $\frac{1}{2}\cdot|\vec{AB}\times\vec{AC}|$`, w: 'Das Dreieck ist das halbe Parallelogramm.', min: 1, afb: 2 },
      { a: R`$\vec{a}=\vek{1;2;2}$ und $\vec{b}$ sind orthogonal, $|\vec{b}|=4$. **Berechnen Sie** die Fläche des Rechtecks aus $\vec{a}$ und $\vec{b}$.`, l: R`$12$`, w: R`$3\cdot4$`, p: 'betrag((1,2,2))*4', min: 1 },
    ],
  ] },
  { id: 'scharen', name: 'Geraden- und Ebenenscharen', n: 'eN', saetze: [
    [
      { a: R`Durch welchen Punkt gehen alle Geraden $g_a: \vec{x}=\vek{1;0;2}+t\cdot\vek{a;1;2}$?`, l: R`$(1|0|2)$`, w: 'gemeinsamer Stützpunkt', p: 'V(1,0,2)', min: .5 },
      { a: R`Für welches $a$ ist $\vek{a;1;2}$ parallel zu $\vek{4;2;4}$?`, l: R`$a=2$`, w: R`Faktor $\frac{1}{2}$`, p: '4*1/2', min: .5 },
      { a: R`Für welches $a$ liegt $P(1|2|0)$ in der Ebene $E_a: x_1+ax_2=3$?`, l: R`$a=1$`, w: R`$1+2a=3$`, p: 'loese(1+a*2-3,a)', min: 1 },
      { a: R`Für welches $a$ ist eine Gerade mit Richtungsvektor $\vek{a;1;2}$ parallel zu $E: 2x_1-4x_2+x_3=1$?`, l: R`$a=1$`, w: R`$2a-4+2=0$`, p: 'loese(skal((a,1,2),(2,-4,1)),a)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie liegen die Ebenen der Schar $E_a: 2x_1+x_2-x_3=a$ zueinander?`, l: 'alle parallel', w: 'gleicher Normalenvektor', min: .5 },
      { a: R`In welcher Koordinatenebene liegen alle Geraden $g_a: \vec{x}=\vek{0;a;0}+t\cdot\vek{1;0;0}$?`, l: R`in der $x_1x_2$-Ebene`, w: R`$x_3=0$`, min: .5 },
      { a: R`Für welches $a$ sind $E_a: ax_1+2x_2+x_3=4$ und $F: x_1-x_2-x_3=0$ orthogonal?`, l: R`$a=3$`, w: R`$a-2-1=0$`, p: 'loese(skal((a,2,1),(1,-1,-1)),a)', min: 1 },
      { a: R`Welche Gerade liegt in allen Ebenen $E_a: x_1+ax_2+x_3=2$?`, l: R`z. B. $\vec{x}=\vek{2;0;0}+t\cdot\vek{1;0;-1}$`, w: R`$x_2=0$ und $x_1+x_3=2$`, p: "'\\\\vek{2;0;0}+t\\\\cdot\\\\vek{1;0;-1}'", min: 1.5, afb: 2 },
    ],
    [
      { a: R`Enthält jede Ebene der Schar $E_a: x_1+ax_2-3x_3=0$ den Ursprung?`, l: R`Ja, $(0|0|0)$ erfüllt die Gleichung für jedes $a$.`, p: 'skal((1,a,-3),(0,0,0))==0', min: .5 },
      { a: R`Für welche $a$ hat der Ursprung von $E_a: 2x_1+2x_2+x_3=a$ den Abstand $3$?`, l: R`$a=9$ oder $a=-9$`, w: R`$\frac{|a|}{3}=3$`, p: '(3*betrag((2,2,1)),-3*betrag((2,2,1)))', min: 1 },
      { a: R`Auf welcher Geraden liegen alle Punkte $P_a(a|2|1)$?`, l: R`$\vec{x}=\vek{0;2;1}+a\cdot\vek{1;0;0}$`, w: R`parallel zur $x_1$-Achse`, p: "'\\\\vek{0;2;1}+a\\\\cdot\\\\vek{1;0;0}'", min: 1 },
      { a: R`Gibt es ein $a$, für das $E_a: ax_1+x_2=1$ parallel zur $x_1x_2$-Ebene ist?`, l: R`Nein, $\vek{a;1;0}$ ist nie parallel zu $\vek{0;0;1}$.`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

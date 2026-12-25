/* Mathe E – Vektoren und Geraden. Datenformat: README.md */
'use strict';
(() => {
// Schrägbild: x1 nach vorn links (halbe Länge), x2 nach rechts, x3 nach oben; Quader 3 x 4 x 2
const quader = {
  punkte: { O: [0, 0], A: [-1.5, -1.5], B: [2.5, -1.5], C: [4, 0], D: [0, 2], E: [-1.5, .5], F: [2.5, .5], G: [4, 2], X: [-2.5, -2.5], Y: [5.5, 0], Z: [0, 3.3] },
  linien: ['AB', 'BF', 'FE', 'EA', 'BC', 'CG', 'GF', 'ED', 'DG', 'AX', 'CY', 'DZ'], verdeckt: ['OA', 'OC', 'OD'],
  texte: { AB: '$4$', BC: '$3$', CG: '$2$' }, namen: { X: '$x_1$', Y: '$x_2$', Z: '$x_3$' }, ecken: 'F', dots: 'F',
};

WARMUP.thema('me-vektoren', { unterthemen: [
  { id: 'punkte', name: 'Punkte im Raum', saetze: [
    [
      { a: R`Eine Ecke des Quaders liegt im Ursprung. **Geben Sie** die Koordinaten von $F$ **an**.`, l: R`$F(3|4|2)$`, p: 'V(3,4,2)', min: 1, bild: quader },
      { a: R`Welche Koordinaten eines Punktes auf der $x_2$-Achse sind null?`, l: R`$x_1$ und $x_3$`, min: .5 },
      { a: R`In welcher Koordinatenebene liegt $P(0|3|5)$?`, l: R`in der $x_2x_3$-Ebene`, w: R`$x_1=0$`, min: .5 },
      { a: R`$P(2|3|1)$ wird an der $x_1x_2$-Ebene gespiegelt. **Geben Sie** den Bildpunkt **an**.`, l: R`$(2|3|-1)$`, w: 'nur die Höhe wechselt das Vorzeichen', p: 'V(2,3,-1)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** den Mittelpunkt der Strecke von $A(1|2|3)$ nach $B(5|0|7)$.`, l: R`$M(3|1|5)$`, w: 'Mittelwerte der Koordinaten', p: 'V((1+5)/2,(2+0)/2,(3+7)/2)', min: 1 },
      { a: R`Welchen Abstand hat $P(2|4|5)$ von der $x_1x_2$-Ebene?`, l: R`$5$`, w: R`Betrag der $x_3$-Koordinate`, p: 'abs(5)', min: .5 },
      { a: R`Welcher Punkt der $x_1x_2$-Ebene liegt senkrecht unter $P(2|4|5)$?`, l: R`$(2|4|0)$`, p: 'V(2,4,0)', min: .5 },
      { a: R`Wahr oder falsch: $P(3|0|0)$ liegt in der $x_2x_3$-Ebene.`, l: R`Falsch, $P$ liegt auf der $x_1$-Achse.`, w: R`In der $x_2x_3$-Ebene ist $x_1=0$.`, p: '3==0', min: 1, afb: 2 },
    ],
  ] },
  { id: 'rechnen', name: 'Mit Vektoren rechnen', saetze: [
    [
      { a: R`Wie berechnet man den Vektor $\vec{AB}$ aus den Punkten $A$ und $B$?`, l: R`Koordinaten von $B$ minus Koordinaten von $A$`, min: .5 },
      { a: R`**Bestimmen Sie** $\vec{AB}$ für $A(1|4|0)$ und $B(3|1|5)$.`, l: R`$\vek{2;-3;5}$`, p: 'V(3-1,1-4,5-0)', min: .5 },
      { a: R`**Berechnen Sie** $\vek{1;2;3}+2\cdot\vek{0;-1;1}$.`, l: R`$\vek{1;0;5}$`, p: 'V(1+2*0,2+2*(-1),3+2*1)', min: 1 },
      { a: R`Es ist $A(2|1|0)$ und $\vec{AB}=\vek{3;-1;4}$. **Bestimmen Sie** $B$.`, l: R`$B(5|0|4)$`, p: 'V(2+3,1-1,0+4)', min: 1 },
    ],
    [
      { a: R`**Lesen Sie** den Vektor $\vec{AB}$ **ab**.`, l: R`$\vek{3;2}$`, w: R`$3$ nach rechts, $2$ nach oben`, p: 'V(4-1,3-1)', min: .5,
        bild: { graph: { x: [-1, 5], y: [-1, 4], linien: [[[1, 1], [4, 3]]], punkte: { A: [1, 1], B: [4, 3] } } } },
      { a: R`**Vereinfachen Sie** $\vec{AB}+\vec{BC}$.`, l: R`$\vec{AC}$`, min: .5 },
      { a: R`Jule rechnet für $A(5|2)$ und $B(1|3)$: $\vec{AB}=\vek{4;-1}$. **Korrigieren Sie**.`, l: R`$\vec{AB}=\vek{-4;1}$`, w: 'Spitze minus Fuß', p: 'V(1-5,3-2)', min: 1, afb: 2 },
      { a: R`**Berechnen Sie** $3\cdot\vek{1;0;-2}-\vek{1;4;0}$.`, l: R`$\vek{2;-4;-6}$`, p: 'V(3*1-1,3*0-4,3*(-2)-0)', min: 1 },
    ],
    [
      { a: R`**Geben Sie** den Gegenvektor von $\vek{2;-5;1}$ **an**.`, l: R`$\vek{-2;5;-1}$`, p: 'V(-2,5,-1)', min: .5 },
      { a: R`Was ergibt $\vec{AB}+\vec{BA}$?`, l: R`den Nullvektor $\vec{0}$`, min: .5 },
      { a: R`$ABCD$ ist ein Parallelogramm mit $A(1|0|2)$, $B(4|1|2)$, $C(5|5|3)$. **Bestimmen Sie** $D$.`, l: R`$D(2|4|3)$`, w: R`$\vec{AD}=\vec{BC}=\vek{1;4;1}$`, p: 'V(1+5-4,0+5-1,2+3-2)', min: 1.5, afb: 2 },
      { a: R`**Bestimmen Sie** $\vec{x}$: $\vek{1;2}+\vec{x}=\vek{4;0}$`, l: R`$\vec{x}=\vek{3;-2}$`, p: 'V(4-1,0-2)', min: 1 },
    ],
  ] },
  { id: 'betrag', name: 'Betrag und Abstand', saetze: [
    [
      { a: R`**Geben Sie** die Formel für den Betrag von $\vec{a}=\vek{a_1;a_2;a_3}$ **an**.`, l: R`$|\vec{a}|=\sqrt{a_1^2+a_2^2+a_3^2}$`, min: .5 },
      { a: R`**Berechnen Sie** den Betrag von $\vek{2;1;2}$.`, l: R`$3$`, w: R`$\sqrt{4+1+4}=\sqrt{9}$`, p: 'betrag((2,1,2))', min: .5 },
      { a: R`**Berechnen Sie** den Abstand von $A(1|2|3)$ und $B(3|5|9)$.`, l: R`$7$`, w: R`$\sqrt{4+9+36}=\sqrt{49}$`, p: 'betrag((3-1,5-2,9-3))', min: 1.5 },
      { a: R`Für welches $k>0$ hat $\vek{k;0;4}$ den Betrag $5$?`, l: R`$k=3$`, w: R`$k^2+16=25$`, p: 'max(loese(k**2+0**2+4**2-5**2,k))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechnen Sie** den Betrag von $\vec{AB}$.`, l: R`$5$`, w: R`$\sqrt{4^2+3^2}=5$`, p: 'betrag((4-0,4-1))', min: 1,
        bild: { graph: { x: [-1, 5], y: [-1, 5], linien: [[[0, 1], [4, 4]]], punkte: { A: [0, 1], B: [4, 4] } } } },
      { a: R`Leon rechnet: Der Betrag von $\vek{3;-4}$ ist $\sqrt{9-16}$. **Korrigieren Sie**.`, l: R`$\sqrt{9+16}=5$`, w: R`$(-4)^2=16$`, p: 'betrag((3,-4))', min: 1, afb: 2 },
      { a: R`Es ist $|\vec{a}|=3$. **Geben Sie** $|-2\cdot\vec{a}|$ **an**.`, l: R`$6$`, w: R`$2\cdot3=6$`, p: 'abs(-2)*3', min: .5 },
      { a: R`Wie lang ist ein Einheitsvektor?`, l: R`$1$`, w: 'eine Längeneinheit', min: .5 },
    ],
    [
      { a: R`**Bestimmen Sie** den Einheitsvektor in Richtung von $\vek{0;3;4}$.`, l: R`$\frac{1}{5}\cdot\vek{0;3;4}$`, w: R`durch den Betrag $5$ teilen`, p: "'\\\\frac{1}{5}\\\\cdot\\\\vek{0;3;4}'", min: 1 },
      { a: R`**Berechnen Sie** den Abstand von $P(-1|2|-2)$ zum Ursprung.`, l: R`$3$`, w: R`$\sqrt{1+4+4}=3$`, p: 'betrag((-1,2,-2))', min: 1 },
      { a: R`Es ist $\vec{AB}=\vek{1;2;0}$ und $\vec{AC}=\vek{0;1;2}$. Ist das Dreieck $ABC$ gleichschenklig?`, l: R`Ja, beide Seiten haben die Länge $\sqrt{5}$.`, p: 'betrag((1,2,0))==betrag((0,1,2))', min: 1, afb: 2 },
      { a: R`Kann der Betrag eines Vektors negativ sein?`, l: 'Nein, er ist eine Länge.', min: .5 },
    ],
  ] },
  { id: 'parallel', name: 'Parallel, Linearkombination', saetze: [
    [
      { a: R`Wann sind zwei Vektoren (ungleich $\vec{0}$) parallel?`, l: 'wenn einer ein Vielfaches des anderen ist', min: .5 },
      { a: R`Sind $\vek{2;-4;6}$ und $\vek{-1;2;-3}$ parallel?`, l: R`Ja, Faktor $-2$.`, p: '2/(-1)==-4/2 and -4/2==6/(-3)', min: 1 },
      { a: R`Für welches $k$ sind $\vek{1;k;3}$ und $\vek{2;8;6}$ parallel?`, l: R`$k=4$`, w: R`Faktor $2$`, p: '8/2', min: 1 },
      { a: R`**Schreiben Sie** $\vek{5;-3}$ als Linearkombination von $\vec{a}=\vek{1;0}$ und $\vec{b}=\vek{0;1}$.`, l: R`$5\cdot\vec{a}-3\cdot\vec{b}$`, min: 1 },
    ],
    [
      { a: R`$\vec{a}$, $\vec{b}$, $\vec{c}$ sind die Ortsvektoren von $A$, $B$, $C$. **Schreiben Sie** $\vec{c}$ als Linearkombination von $\vec{a}$ und $\vec{b}$.`, l: R`$\vec{c}=2\cdot\vec{a}+\vec{b}$`, w: R`$C(5|2)$, $A(2|0)$, $B(1|2)$`, min: 1.5, afb: 2,
        bild: { graph: { x: [-1, 6], y: [-1, 4], linien: [[[0, 0], [2, 0]], [[0, 0], [1, 2]], [[0, 0], [5, 2]]], punkte: { A: [2, 0], B: [1, 2], C: [5, 2] } } } },
      { a: R`Sind $\vek{1;2;3}$ und $\vek{2;4;5}$ parallel?`, l: R`Nein, denn $2\cdot3\neq5$.`, p: '1/2==3/5', min: .5 },
      { a: R`**Nennen Sie** den Fachbegriff für „parallel“ bei Vektoren.`, l: 'kollinear', min: .5 },
      { a: R`**Geben Sie** einen Vektor **an**, der zu $\vek{3;0;-1}$ parallel ist, aber entgegengesetzt zeigt.`, l: R`z. B. $\vek{-3;0;1}$`, p: 'V(-3,0,1)', min: .5 },
    ],
    [
      { a: R`**Berechnen Sie** die Linearkombination $2\cdot\vek{1;3}-\vek{4;1}$.`, l: R`$\vek{-2;5}$`, p: 'V(2*1-4,2*3-1)', min: 1 },
      { a: R`Welcher Vektor ist zu $\vek{4;-6;2}$ parallel?`, wahl: [R`$\vek{2;-3;1}$`, R`$\vek{4;6;2}$`, R`$\vek{5;-5;3}$`], l: R`A: $\vek{2;-3;1}$`, w: R`Faktor $2$`, p: 'V(4/2,-6/2,2/2)', min: 1 },
      { a: R`Liegen $A(0|0|1)$, $B(1|2|3)$ und $C(2|4|5)$ auf einer Geraden?`, l: R`Ja, denn $\vec{AC}=2\cdot\vec{AB}$.`, p: 'V(2-0,4-0,5-1)==V(2*(1-0),2*(2-0),2*(3-1))', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'gerade', name: 'Geradengleichung, Punktprobe', saetze: [
    [
      { a: R`$g: \vec{x}=\vec{p}+t\cdot\vec{r}$. Wie heißen $\vec{p}$ und $\vec{r}$?`, l: R`$\vec{p}$ Stützvektor, $\vec{r}$ Richtungsvektor`, min: .5 },
      { a: R`$g: \vec{x}=\vek{1;0;2}+t\cdot\vek{2;1;-1}$. **Berechnen Sie** den Punkt für $t=2$.`, l: R`$(5|2|0)$`, p: 'V(1+2*2,0+2*1,2+2*(-1))', min: 1 },
      { a: R`**Geben Sie** eine Gleichung der Geraden durch $A(1|1|0)$ und $B(3|2|4)$ **an**.`, l: R`$\vec{x}=\vek{1;1;0}+t\cdot\vek{2;1;4}$`, w: R`Richtungsvektor $\vec{AB}$`, p: "'\\\\vek{1;1;0}+t\\\\cdot\\\\vek{2;1;4}'", min: 1 },
      { a: R`Liegt $P(3|3|3)$ auf $g: \vec{x}=\vek{1;1;0}+t\cdot\vek{1;1;1}$?`, l: R`Nein, $t=2$ und $t=3$ widersprechen sich.`, p: '3-1==3-0', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** eine Parametergleichung der gezeichneten Geraden mit Stützpunkt $P$ **an**.`, l: R`z. B. $\vec{x}=\vek{0;1}+t\cdot\vek{2;1}$`, min: 1,
        bild: { graph: { x: [-3, 4], y: [-1, 4], geraden: [[.5, 1]], punkte: { P: [0, 1] } } } },
      { a: R`Liegt $P(7|4)$ auf $g: \vec{x}=\vek{1;1}+t\cdot\vek{2;1}$?`, l: R`Ja, für $t=3$.`, p: '(7-1)/2==(4-1)/1', min: 1 },
      { a: R`**Geben Sie** eine Gleichung der $x_3$-Achse **an**.`, l: R`$\vec{x}=t\cdot\vek{0;0;1}$`, p: "'t\\\\cdot\\\\vek{0;0;1}'", min: .5 },
      { a: R`$g: \vec{x}=\vec{a}+t\cdot\vec{AB}$ ($\vec{a}$ Ortsvektor von $A$). Welche Punkte erhält man für $0\leq t\leq1$?`, l: R`die Strecke von $A$ nach $B$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Parameterwert gehört zum Punkt $P(4|5|1)$ auf $g: \vec{x}=\vek{1;2;1}+t\cdot\vek{1;1;0}$?`, l: R`$t=3$`, w: R`$1+t=4$`, p: '4-1', min: 1 },
      { a: R`Welche Gleichung beschreibt dieselbe Gerade wie $\vec{x}=\vek{1;2}+t\cdot\vek{1;3}$?`, wahl: [R`$\vek{1;2}+t\cdot\vek{3;1}$`, R`$\vek{0;0}+t\cdot\vek{1;3}$`, R`$\vek{2;5}+t\cdot\vek{2;6}$`], l: R`C: Punkt $(2|5)$ für $t=1$, Richtung parallel`, p: 'V(1+1,2+3)', min: 1.5, afb: 2 },
      { a: R`**Lesen Sie** Stützpunkt und Richtungsvektor von $\vec{x}=\vek{3;0;-1}+t\cdot\vek{0;2;5}$ **ab**.`, l: R`$(3|0|-1)$ und $\vek{0;2;5}$`, p: '(V(3,0,-1),V(0,2,5))', min: .5 },
      { a: R`Wie viele Parametergleichungen gibt es für eine Gerade?`, l: 'unendlich viele', min: .5 },
    ],
    [
      { a: R`Eine Drohne startet in $(2|0|1)$ und bewegt sich pro Sekunde um $\vek{1;3;2}$. Wo ist sie nach $2 s$?`, l: R`$(4|6|5)$`, p: 'V(2+2*1,0+2*3,1+2*2)', min: 1 },
      { a: R`Wo schneidet $g: \vec{x}=\vek{1;2;4}+t\cdot\vek{1;0;-2}$ die $x_1x_2$-Ebene?`, l: R`$(3|2|0)$`, w: R`$4-2t=0$, also $t=2$`, p: 'V(1+4/2,2,4-2*4/2)', min: 1.5, afb: 2 },
      { a: R`**Geben Sie** die Parallele zu $g: \vec{x}=\vek{5;1;2}+t\cdot\vek{1;4;0}$ durch den Ursprung **an**.`, l: R`$\vec{x}=t\cdot\vek{1;4;0}$`, p: "'t\\\\cdot\\\\vek{1;4;0}'", min: 1 },
    ],
  ] },
  { id: 'lage', name: 'Lage zweier Geraden', saetze: [
    [
      { a: R`**Nennen Sie** die vier möglichen Lagen zweier Geraden im Raum.`, l: 'identisch, echt parallel, sie schneiden sich, windschief', min: .5 },
      { a: R`Was bedeutet „windschief“?`, l: 'nicht parallel und kein gemeinsamer Punkt', min: .5 },
      { a: R`**Bestimmen Sie** den Schnittpunkt von $g: \vec{x}=t\cdot\vek{1;1;1}$ und $h: \vec{x}=\vek{2;2;0}+s\cdot\vek{0;0;1}$.`, l: R`$(2|2|2)$`, w: R`$t=2$, $s=2$`, p: 'V(2,2,2)', min: 1.5 },
      { a: R`Können zwei Geraden in der Ebene (2D) windschief sein?`, l: 'Nein, sind sie nicht parallel, schneiden sie sich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei Geraden haben parallele Richtungsvektoren. Welche Lagen sind möglich?`, l: 'identisch oder echt parallel', w: 'Punktprobe entscheidet', min: .5 },
      { a: R`Welche Lage haben $g: \vec{x}=t\cdot\vek{1;2;3}$ und $h: \vec{x}=\vek{1;0;0}+s\cdot\vek{2;4;6}$?`, l: 'echt parallel', w: R`$(1|0|0)$ liegt nicht auf $g$.`, min: 1 },
      { a: R`Sind $g: \vec{x}=\vek{1;1;1}+t\cdot\vek{1;0;2}$ und $h: \vec{x}=\vek{3;1;5}+s\cdot\vek{-1;0;-2}$ identisch?`, l: R`Ja, parallel, und $(3|1|5)$ liegt auf $g$ ($t=2$).`, p: 'V(1+2*1,1+2*0,1+2*2)==V(3,1,5)', min: 1.5, afb: 2 },
      { a: R`Was sucht man, wenn man zwei Geradengleichungen gleichsetzt?`, l: 'gemeinsame Punkte', min: .5 },
    ],
    [
      { a: R`Gezeigt sind zwei Geraden. **Lesen Sie** den Schnittpunkt **ab**.`, l: R`$(2|1)$`, w: R`$2-1=1$ und $-2+3=1$`, p: 'V(2,2-1)', min: .5,
        bild: { graph: { x: [-1, 5], y: [-2, 4], geraden: [[1, -1], [-1, 3]] } } },
      { a: R`Richtungsvektoren nicht parallel, das Gleichungssystem hat keine Lösung. Wie liegen die Geraden im Raum?`, l: 'windschief', min: .5 },
      { a: R`Welche Lage haben $g: \vec{x}=\vek{1;0;0}+t\cdot\vek{1;1;0}$ und $h: \vec{x}=\vek{0;0;2}+s\cdot\vek{0;1;0}$?`, l: 'windschief', w: R`nicht parallel, $x_3=0$ und $x_3=2$`, min: 1.5, afb: 2 },
      { a: R`Schneiden sich die $x_1$-Achse und die $x_3$-Achse?`, l: 'Ja, im Ursprung.', min: .5 },
    ],
  ] },
] });
})();

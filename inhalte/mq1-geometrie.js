/* Mathe Q1 – Skalarprodukt und Ebenen. Datenformat: README.md */
'use strict';
(() => {
const quader = {
  punkte: { A: [0, 0], B: [5, 0], C: [6.8, 1.3], D: [1.8, 1.3], E: [0, 3], F: [5, 3], G: [6.8, 4.3], H: [1.8, 4.3] },
  linien: ['AB', 'BC', 'BF', 'AE', 'EF', 'FG', 'GH', 'HE', 'CG'], verdeckt: ['AD', 'DC', 'DH'], ecken: 'ABCEFGH',
};

WARMUP.thema('mq1-geometrie', { unterthemen: [
  { id: 'skalarprodukt', name: 'Skalarprodukt und Winkel', saetze: [
    [
      { a: R`**Ergänzen Sie:** Zwei Vektoren $\vec{a},\vec{b}\neq\vec{0}$ sind genau dann orthogonal, wenn …`, l: R`$\vec{a}\cdot\vec{b}=0$`, min: .5 },
      { a: R`**Berechnen Sie** das Skalarprodukt von $\vek{1;2;3}$ und $\vek{4;-1;2}$.`, l: R`$8$`, w: R`$4-2+6=8$`, p: 'skal((1,2,3),(4,-1,2))', min: 1 },
      { a: R`Sind $\vek{2;-1;3}$ und $\vek{1;5;1}$ orthogonal?`, l: R`Ja, das Skalarprodukt ist $2-5+3=0$.`, p: 'skal((2,-1,3),(1,5,1))==0', min: 1 },
      { a: R`Für welches $k$ sind $\vek{k;2;1}$ und $\vek{3;-4;2}$ orthogonal?`, l: R`$k=2$`, w: R`$3k-8+2=0$`, p: 'loese(skal((k,2,1),(3,-4,2)),k)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die Formel für den Winkel $\varphi$ zwischen $\vec{a}$ und $\vec{b}$ **an**.`, l: R`$\cos(\varphi)=\frac{\vec{a}\cdot\vec{b}}{|\vec{a}|\cdot|\vec{b}|}$`, min: .5 },
      { a: R`Es ist $|\vec{a}|=2$, $|\vec{b}|=5$, der Winkel dazwischen $60°$. **Berechnen Sie** $\vec{a}\cdot\vec{b}$.`, l: R`$5$`, w: R`$2\cdot5\cdot\frac{1}{2}=5$`, p: '2*5*cos(grad(60))', min: 1 },
      { a: R`Das Skalarprodukt zweier Vektoren ist negativ. Was wissen Sie über den Winkel dazwischen?`, l: R`Er ist größer als $90°$.`, min: .5 },
      { a: R`**Bestimmen Sie** den Winkel zwischen $\vek{1;0;0}$ und $\vek{1;1;0}$.`, l: R`$45°$`, w: R`$\cos(\varphi)=\frac{1}{\sqrt{2}}$`, p: 'acos(skal((1,0,0),(1,1,0))/(betrag((1,0,0))*betrag((1,1,0))))*180/pi', min: 1 },
    ],
    [
      { a: R`Ist der Winkel $AOB$ ein rechter Winkel ($O$ ist der Ursprung)? **Prüfen Sie** mit dem Skalarprodukt.`, l: R`Ja, denn $3\cdot(-1)+1\cdot3=0$.`, p: 'skal((3,1),(-1,3))==0', min: 1,
        bild: { graph: { x: [-2, 4], y: [-1, 4], linien: [[[0, 0], [3, 1]], [[0, 0], [-1, 3]]], punkte: { A: [3, 1], B: [-1, 3] } } } },
      { a: R`Jonas berechnet als Skalarprodukt von $\vek{2;1}$ und $\vek{3;4}$ den Vektor $\vek{6;4}$. **Korrigieren Sie**.`, l: R`Es ist eine Zahl: $6+4=10$`, p: 'skal((2,1),(3,4))', min: 1, afb: 2 },
      { a: R`**Ergänzen Sie:** $\vec{a}\cdot\vec{a}=$ …`, l: R`$|\vec{a}|^2$`, min: .5 },
      { a: R`**Geben Sie** einen Vektor **an**, der zu $\vek{3;-2;0}$ orthogonal ist (nicht $\vec{0}$).`, l: R`z. B. $\vek{2;3;0}$ oder $\vek{0;0;1}$`, p: '(V(2,3,0),V(0,0,1))', min: 1 },
    ],
  ] },
  { id: 'vektorprodukt', name: 'Vektorprodukt', saetze: [
    [
      { a: R`Welche Lage hat der Vektor $\vec{a}\times\vec{b}$ zu $\vec{a}$ und $\vec{b}$?`, l: 'Er ist zu beiden orthogonal.', min: .5 },
      { a: R`**Berechnen Sie** $\vek{1;2;0}\times\vek{0;1;3}$.`, l: R`$\vek{6;-3;1}$`, p: 'kreuz((1,2,0),(0,1,3))', min: 1.5 },
      { a: R`Welche Fläche gibt $|\vec{a}\times\vec{b}|$ an?`, l: R`das von $\vec{a}$ und $\vec{b}$ aufgespannte Parallelogramm`, min: .5 },
      { a: R`Es ist $|\vec{AB}\times\vec{AC}|=12$. Wie groß ist das Dreieck $ABC$?`, l: R`$6 FE$`, w: 'halbes Parallelogramm', p: '12/2', min: 1 },
    ],
    [
      { a: R`Es ist $\vec{a}\times\vec{b}=\vek{2;-1;4}$. **Geben Sie** $\vec{b}\times\vec{a}$ **an**.`, l: R`$\vek{-2;1;-4}$`, w: 'Vertauschen ändert das Vorzeichen.', p: 'V(-2,1,-4)', min: .5 },
      { a: R`**Berechnen Sie** $\vek{2;0;0}\times\vek{0;3;0}$.`, l: R`$\vek{0;0;6}$`, p: 'kreuz((2,0,0),(0,3,0))', min: 1 },
      { a: R`Was ergibt $\vec{a}\times\vec{b}$, wenn $\vec{a}$ und $\vec{b}$ parallel sind?`, l: R`den Nullvektor $\vec{0}$`, w: 'Das Parallelogramm hat die Fläche null.', min: .5 },
      { a: R`**Prüfen Sie:** Ist $\vek{1;1;-1}$ zu $\vek{1;0;1}$ und zu $\vek{0;1;1}$ orthogonal?`, l: R`Ja, beide Skalarprodukte sind $0$.`, p: 'skal((1,1,-1),(1,0,1))==0 and skal((1,1,-1),(0,1,1))==0', min: 1 },
    ],
    [
      { a: R`Was ist das Ergebnis eines Vektorprodukts?`, wahl: ['eine Zahl', 'ein Vektor, orthogonal zu beiden', 'ein Vektor in derselben Ebene'], l: 'B: ein Vektor, orthogonal zu beiden', w: 'A gilt für das Skalarprodukt.', min: .5 },
      { a: R`Es ist $\vec{a}\times\vec{b}=\vek{2;-1;2}$. Wie groß ist das von $\vec{a}$ und $\vec{b}$ aufgespannte Parallelogramm?`, l: R`$3 FE$`, w: R`$\sqrt{4+1+4}=3$`, p: 'betrag((2,-1,2))', min: 1 },
      { a: R`**Berechnen Sie** nur die erste Koordinate von $\vek{1;2;3}\times\vek{4;5;6}$.`, l: R`$-3$`, w: R`$2\cdot6-3\cdot5=-3$`, p: 'kreuz((1,2,3),(4,5,6))[0]', min: 1 },
      { a: R`Alina erhält $\vek{1;1;0}\times\vek{0;1;1}=\vek{1;1;1}$. **Zeigen Sie** mit einem Skalarprodukt, dass das falsch ist.`, l: R`$1\cdot1+1\cdot1+0\cdot1=2\neq0$, also nicht orthogonal`, w: R`richtig: $\vek{1;-1;1}$`, p: 'skal((1,1,0),(1,1,1))', min: 1, afb: 2 },
    ],
  ] },
  { id: 'parameterform', name: 'Ebene in Parameterform', saetze: [
    [
      { a: R`Welche Vektoren braucht man für die Parameterform einer Ebene?`, l: 'einen Stützvektor, zwei nicht parallele Spannvektoren', min: .5 },
      { a: R`$E$ geht durch $A(1|0|2)$, $B(3|1|2)$ und $C(1|4|5)$. **Bestimmen Sie** die Spannvektoren $\vec{AB}$ und $\vec{AC}$.`, l: R`$\vec{AB}=\vek{2;1;0}$, $\vec{AC}=\vek{0;4;3}$`, p: '(V(3-1,1-0,2-2),V(1-1,4-0,5-2))', min: 1 },
      { a: R`$E: \vec{x}=\vek{1;0;1}+r\cdot\vek{1;2;0}+s\cdot\vek{0;1;3}$. Welcher Punkt gehört zu $r=1$ und $s=2$?`, l: R`$(2|4|7)$`, p: 'V(1+1*1+2*0,0+1*2+2*1,1+1*0+2*3)', min: 1 },
      { a: R`Legen drei verschiedene Punkte immer genau eine Ebene fest?`, l: 'Nein, sie dürfen nicht auf einer Geraden liegen.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lesen Sie** einen Punkt der Ebene $E: \vec{x}=\vek{2;-1;3}+r\cdot\vek{1;0;4}+s\cdot\vek{0;2;5}$ **ab**.`, l: R`$(2|-1|3)$`, w: R`$r=s=0$`, p: 'V(2,-1,3)', min: .5 },
      { a: R`Beschreibt $\vec{x}=\vek{1;1;1}+r\cdot\vek{1;2;-1}+s\cdot\vek{-2;-4;2}$ eine Ebene?`, l: R`Nein, die Spannvektoren sind parallel (Gerade).`, w: R`Faktor $-2$`, p: 'betrag(kreuz((1,2,-1),(-2,-4,2)))!=0', min: 1, afb: 2 },
      { a: R`Liegt $P(1|1|5)$ in der Ebene $E: \vec{x}=r\cdot\vek{1;0;2}+s\cdot\vek{0;1;3}$?`, l: R`Ja, für $r=1$ und $s=1$.`, w: R`dritte Koordinate: $2+3=5$`, p: '1*2+1*3==5', min: 1 },
      { a: R`**Geben Sie** eine Parameterform der $x_1x_2$-Ebene **an**.`, l: R`z. B. $\vec{x}=r\cdot\vek{1;0;0}+s\cdot\vek{0;1;0}$`, min: 1 },
    ],
    [
      { a: R`Eine Ebene geht durch die Eckpunkte $A$, $B$ und $G$ des Quaders. Welcher weitere Eckpunkt liegt darin?`, l: R`$H$`, w: R`$\vec{AB}=\vec{HG}$`, min: 1, bild: quader },
      { a: R`Wie viele Parameter hat die Parameterform einer Geraden, wie viele die einer Ebene?`, l: 'Gerade: einen, Ebene: zwei', min: .5 },
      { a: R`**Geben Sie** die Ebene durch $g: \vec{x}=\vek{1;0;0}+t\cdot\vek{0;1;1}$ und den Ursprung in Parameterform **an**.`, l: R`z. B. $\vec{x}=t\cdot\vek{0;1;1}+s\cdot\vek{1;0;0}$`, w: 'Ursprung als Stützpunkt', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'formen', name: 'Normalen- und Koordinatenform', saetze: [
    [
      { a: R`**Lesen Sie** einen Normalenvektor der Ebene $E: 2x_1-x_2+3x_3=5$ **ab**.`, l: R`$\vec{n}=\vek{2;-1;3}$`, p: 'V(2,-1,3)', min: .5 },
      { a: R`Liegt $P(1|2|1)$ in der Ebene $E: x_1+2x_2-x_3=4$?`, l: R`Ja, denn $1+4-1=4$.`, p: '1+2*2-1==4', min: .5 },
      { a: R`Eine Ebene enthält $P$ und hat den Normalenvektor $\vec{n}$. **Geben Sie** die Normalenform **an**.`, l: R`$(\vec{x}-\vec{p})\cdot\vec{n}=0$`, min: .5 },
      { a: R`$E$ enthält $P(3|0|1)$ und hat den Normalenvektor $\vek{1;2;2}$. **Bestimmen Sie** die Koordinatenform.`, l: R`$x_1+2x_2+2x_3=5$`, w: R`$3+0+2=5$`, p: 'skal((3,0,1),(1,2,2))', min: 1.5 },
    ],
    [
      { a: R`In welchem Punkt schneidet $E: 2x_1+3x_2+4x_3=12$ die $x_1$-Achse?`, l: R`$(6|0|0)$`, w: R`$x_2=x_3=0$`, p: 'V(12/2,0,0)', min: 1 },
      { a: R`Eine Ebene hat die Spannvektoren $\vek{1;0;2}$ und $\vek{0;1;3}$. **Bestimmen Sie** einen Normalenvektor.`, l: R`z. B. $\vek{-2;-3;1}$`, w: 'Vektorprodukt', p: 'kreuz((1,0,2),(0,1,3))', min: 1.5 },
      { a: R`**Beschreiben Sie** die Lage der Ebene $E: x_3=4$ im Koordinatensystem.`, l: R`parallel zur $x_1x_2$-Ebene in der Höhe $4$`, min: .5 },
      { a: R`Für welches $d$ enthält $E: x_1-2x_2+x_3=d$ den Punkt $(3|1|2)$?`, l: R`$d=3$`, w: R`$3-2+2=3$`, p: '3-2*1+2', min: 1 },
    ],
    [
      { a: R`**Geben Sie** eine Gleichung der $x_1x_2$-Ebene in Koordinatenform **an**.`, l: R`$x_3=0$`, min: .5 },
      { a: R`Nora liest aus $E: 3x_1+x_3=7$ den Normalenvektor $\vek{3;1;7}$ ab. **Korrigieren Sie**.`, l: R`$\vec{n}=\vek{3;0;1}$`, w: R`$x_2$ fehlt, also Koordinate $0$`, p: 'V(3,0,1)', min: 1, afb: 2 },
      { a: R`Enthält die Ebene $E: 2x_1+x_2-x_3=0$ den Ursprung?`, l: R`Ja, denn $(0|0|0)$ erfüllt die Gleichung.`, p: '2*0+0-0==0', min: .5 },
      { a: R`Welche Gleichung beschreibt dieselbe Ebene wie $x_1-2x_2+3x_3=4$?`, wahl: [R`$x_1-2x_2+3x_3=8$`, R`$2x_1-4x_2+6x_3=8$`, R`$2x_1-2x_2+3x_3=4$`], l: R`B: $2x_1-4x_2+6x_3=8$`, w: R`beide Seiten mal $2$`, p: "'2x_1-4x_2+6x_3=8'", min: 1 },
    ],
    [
      { a: R`Eine Ebene schneidet die Achsen in $(3|0|0)$, $(0|4|0)$ und $(0|0|2)$. Welche Gleichung passt?`, wahl: [R`$3x_1+4x_2+2x_3=12$`, R`$4x_1+3x_2+2x_3=12$`, R`$4x_1+3x_2+6x_3=12$`], l: R`C: $4x_1+3x_2+6x_3=12$`, w: 'Punkte einsetzen', p: "'4x_1+3x_2+6x_3=12'", min: 1.5, afb: 2 },
      { a: R`**Nennen Sie** einen Punkt der Ebene $E: x_1+x_2+x_3=6$.`, l: R`z. B. $(6|0|0)$ oder $(1|2|3)$`, w: R`Die Koordinaten haben die Summe $6$.`, p: '(V(6,0,0),V(1,2,3))', min: .5 },
      { a: R`**Bestimmen Sie** die Koordinatenform zu $E: (\vec{x}-\vek{1;0;2})\cdot\vek{2;1;-1}=0$.`, l: R`$2x_1+x_2-x_3=0$`, w: R`$2+0-2=0$`, p: 'skal((1,0,2),(2,1,-1))', min: 1.5 },
    ],
  ] },
  { id: 'gerade-ebene', name: 'Gerade und Ebene', saetze: [
    [
      { a: R`**Nennen Sie** die drei möglichen Lagen einer Geraden zu einer Ebene.`, l: 'Sie schneidet die Ebene, ist echt parallel oder liegt darin.', min: .5 },
      { a: R`$g$ hat den Richtungsvektor $\vek{1;1;-2}$, $E: x_1+x_2+x_3=5$. Schneidet $g$ die Ebene in genau einem Punkt?`, l: R`Nein, denn $\vec{r}\cdot\vec{n}=1+1-2=0$.`, p: 'skal((1,1,-2),(1,1,1))!=0', min: 1 },
      { a: R`**Bestimmen Sie** den Schnittpunkt von $g: \vec{x}=t\cdot\vek{1;2;2}$ mit $E: x_1+2x_2+2x_3=18$.`, l: R`$(2|4|4)$`, w: R`$9t=18$, also $t=2$`, p: 'V(18/(1+2*2+2*2),2*18/(1+2*2+2*2),2*18/(1+2*2+2*2))', min: 1.5 },
      { a: R`Es gilt $\vec{r}\cdot\vec{n}=0$, und ein Punkt von $g$ liegt nicht in $E$. Wie liegt $g$ zu $E$?`, l: 'echt parallel', min: 1, afb: 2 },
    ],
    [
      { a: R`Einsetzen einer Geraden in eine Ebenengleichung führt auf $0=5$. Was bedeutet das?`, l: 'Kein gemeinsamer Punkt: Die Gerade ist echt parallel.', min: .5 },
      { a: R`Liegt $g: \vec{x}=\vek{1;0;2}+t\cdot\vek{2;1;0}$ in der Ebene $E: x_3=2$?`, l: R`Ja, für jedes $t$ ist $x_3=2$.`, p: '2+0*t==2', min: 1 },
      { a: R`**Geben Sie** die Gerade durch $P(1|2|3)$ **an**, die senkrecht zu $E: 2x_1-x_3=4$ verläuft.`, l: R`$\vec{x}=\vek{1;2;3}+t\cdot\vek{2;0;-1}$`, w: R`Richtungsvektor ist $\vec{n}$.`, min: 1.5, afb: 2 },
      { a: R`Einsetzen einer Geraden in eine Ebenengleichung führt auf $3t+1=7$. Wie viele gemeinsame Punkte gibt es?`, l: R`genau einen (bei $t=2$)`, p: 'loese(3*t+1-7,t)', min: .5 },
    ],
    [
      { a: R`Wie liegt die Gerade durch $E$ und $G$ zur Ebene durch $A$, $B$ und $C$?`, l: 'echt parallel', w: 'Deckfläche parallel zur Grundfläche', min: .5, bild: quader },
      { a: R`**Bestimmen Sie** den Schnittpunkt von $g: \vec{x}=\vek{1;1;0}+t\cdot\vek{0;0;1}$ mit $E: x_1+x_2+x_3=6$.`, l: R`$(1|1|4)$`, w: R`$1+1+t=6$`, p: 'V(1,1,6-1-1)', min: 1 },
      { a: R`Für welches $k$ ist eine Gerade mit dem Richtungsvektor $\vek{k;1;1}$ parallel zu $E: 2x_1-3x_2-x_3=1$?`, l: R`$k=2$`, w: R`$2k-3-1=0$`, p: 'loese(skal((k,1,1),(2,-3,-1)),k)', min: 1, afb: 2 },
      { a: R`Wann steht eine Gerade mit Richtungsvektor $\vec{r}$ senkrecht auf einer Ebene mit Normalenvektor $\vec{n}$?`, l: R`wenn $\vec{r}$ und $\vec{n}$ parallel sind`, min: .5 },
    ],
  ] },
  { id: 'ebenen', name: 'Zwei Ebenen, Schnittwinkel', saetze: [
    [
      { a: R`**Nennen Sie** die möglichen Lagen zweier Ebenen im Raum.`, l: 'Sie schneiden sich in einer Geraden, sind echt parallel oder identisch.', min: .5 },
      { a: R`Wie liegen $E: x_1-2x_2+x_3=3$ und $F: 2x_1-4x_2+2x_3=5$ zueinander?`, l: 'echt parallel', w: R`linke Seiten Vielfache, aber $2\cdot3\neq5$`, min: 1 },
      { a: R`Sind die Ebenen $E: x_1+2x_2=1$ und $F: 2x_1-x_2+5x_3=0$ orthogonal?`, l: R`Ja, die Normalenvektoren haben das Skalarprodukt $0$.`, p: 'skal((1,2,0),(2,-1,5))==0', min: 1 },
      { a: R`**Geben Sie** den Ansatz für den Schnittwinkel $\varphi$ zweier Ebenen **an**.`, l: R`$\cos(\varphi)=\frac{|\vec{n_1}\cdot\vec{n_2}|}{|\vec{n_1}|\cdot|\vec{n_2}|}$`, min: 1 },
    ],
    [
      { a: R`Sind die Ebenen $E: x_1+x_2=2$ und $F: 3x_1+3x_2=6$ identisch?`, l: R`Ja, die zweite Gleichung ist das Dreifache der ersten.`, p: '3*2==6', min: .5 },
      { a: R`**Geben Sie** die Schnittgerade der Ebenen $E: x_1=2$ und $F: x_3=1$ **an**.`, l: R`$\vec{x}=\vek{2;0;1}+t\cdot\vek{0;1;0}$`, w: R`$x_2$ ist frei wählbar.`, min: 1.5, afb: 2 },
      { a: R`**Bestimmen Sie** den Schnittwinkel der Ebenen $E: x_3=0$ und $F: x_2+x_3=1$.`, l: R`$45°$`, w: R`$\cos(\varphi)=\frac{1}{\sqrt{2}}$`, p: 'acos(skal((0,0,1),(0,1,1))/betrag((0,1,1)))*180/pi', min: 1 },
      { a: R`**Geben Sie** die Ebene **an**, die parallel zu $E: 2x_1+x_2-x_3=4$ ist und den Ursprung enthält.`, l: R`$2x_1+x_2-x_3=0$`, p: '2*0+0-0', min: .5 },
    ],
    [
      { a: R`In welcher Geraden schneiden sich die Ebenen durch $A$, $B$, $F$ und durch $B$, $C$, $G$?`, l: R`in der Geraden durch $B$ und $F$`, min: 1, bild: quader },
      { a: R`Die Normalenvektoren zweier Ebenen schließen $130°$ ein. **Geben Sie** den Schnittwinkel der Ebenen **an**.`, l: R`$50°$`, w: R`Der Schnittwinkel ist höchstens $90°$.`, p: '180-130', min: .5 },
      { a: R`Für welches $a$ sind $E: ax_1+4x_2=1$ und $F: x_1+2x_2=5$ parallel?`, l: R`$a=2$`, w: R`Normalenvektoren parallel, Faktor $2$`, p: '4/2', min: 1 },
      { a: R`Beim Winkel zwischen Gerade und Ebene rechnet man mit $\vec{r}$, $\vec{n}$ und Sinus statt Kosinus. Warum?`, l: R`$\vec{n}$ steht senkrecht auf der Ebene, nicht in ihr.`, w: R`$\sin(\varphi)=\cos(90°-\varphi)$`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

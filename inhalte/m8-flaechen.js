/* Mathe 8 – Flächeninhalte. Datenformat: README.md */
'use strict';
(() => {
const para = (texte) => ({ punkte: { A: [0, 0], B: [8, 0], C: [12, 3], D: [4, 3], H: [4, 0] }, flaeche: 'ABCD', linien: ['DH'], rechts: ['AHD'], texte });
const spitz = (texte) => ({ punkte: { A: [0, 0], B: [10, 0], C: [4.255, 4], H: [4.255, 0] }, flaeche: 'ABC', linien: ['CH'], rechts: ['BHC'], texte });
const trapez = (texte) => ({ punkte: { A: [0, 0], B: [8, 0], C: [5.6, 4], D: [1.6, 4], H: [1.6, 0] }, flaeche: 'ABCD', linien: ['DH'], rechts: ['BHD'], texte });
const drachen = (m, l, b, texte) => ({ punkte: { A: [0, 0], B: [m, -b], C: [l, 0], D: [m, b], M: [m, 0] }, flaeche: 'ABCD', linien: ['AC', 'BD'], rechts: ['CMD'], texte });

WARMUP.thema('m8-flaechen', { unterthemen: [
  { id: 'haus', name: 'Haus der Vierecke', saetze: [
    [
      { a: R`**Nenne** das Viereck: Es hat vier gleich lange Seiten, aber keinen rechten Winkel.`, l: 'Raute', min: .5 },
      { a: R`Ist jedes Quadrat auch ein Rechteck?`, l: R`Ja, es hat vier rechte Winkel.`, min: .5 },
      { a: R`Ist jede Raute auch ein Quadrat?`, l: R`Nein, die Winkel einer Raute müssen nicht $90°$ groß sein.`, min: 1, afb: 2 },
      { a: R`Welche Eigenschaft hat jedes Trapez?`, l: R`Mindestens zwei Seiten sind parallel.`, min: .5 },
    ],
    [
      { a: R`Wie heißt dieses Viereck? **Nenne** den genauesten Namen.`, l: 'Parallelogramm', w: 'Gegenüberliegende Seiten sind parallel und gleich lang.', min: .5,
        bild: { punkte: { A: [0, 0], B: [5, 0], C: [6.5, 2.8], D: [1.5, 2.8] }, flaeche: 'ABCD', ecken: 'ABCD' } },
      { a: R`Wie groß ist die Winkelsumme in jedem Viereck?`, l: R`$360°$`, w: R`zwei Dreiecke: $2\cdot 180°$`, p: '2*180', min: .5 },
      { a: R`Im Parallelogramm $ABCD$ ist der Winkel bei $A$ $70°$ groß. Wie groß ist der Winkel bei $B$?`, l: R`$110°$`, w: R`$180°-70°$`, p: '180-70', min: 1 },
      { a: R`Bei welchen Vierecken stehen die Diagonalen immer senkrecht aufeinander?`, wahl: ['Rechteck und Quadrat', 'Raute und Drachen', 'Raute und Rechteck'], l: 'B: Raute und Drachen', min: 1 },
    ],
    [
      { a: R`**Nenne** zwei Eigenschaften der Diagonalen in jedem Rechteck.`, l: R`Sie sind gleich lang und halbieren sich.`, min: 1 },
      { a: R`Wie viele Symmetrieachsen hat ein Quadrat?`, l: R`4`, w: 'zwei Diagonalen, zwei Mittellinien', min: .5 },
      { a: R`Ein Viereck hat genau eine Symmetrieachse, und die verläuft durch zwei Ecken. Welches Viereck ist es?`, l: 'Drachen', min: 1 },
      { a: R`Noah sagt: „Jedes Rechteck ist ein Parallelogramm.“ Hat Noah recht? **Begründe**.`, l: R`Ja, gegenüberliegende Seiten sind parallel.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'parallelogramm', name: 'Parallelogramm', saetze: [
    [
      { a: R`**Gib** die Formel für den Flächeninhalt eines Parallelogramms mit Grundseite $g$ und Höhe $h$ **an**.`, l: R`$A=g\cdot h$`, p: 'g*h', min: .5 },
      { a: R`**Berechne** den Flächeninhalt.`, l: R`$24 cm^2$`, w: R`$8\cdot 3$`, p: '8*3', min: 1, bild: para({ AB: '$8 cm$', BC: '$5 cm$', 'DH<': '$3 cm$' }) },
      { a: R`Ein Parallelogramm ist $35 cm^2$ groß, die Grundseite ist $7 cm$ lang. **Berechne** die Höhe.`, l: R`$5 cm$`, w: R`$35:7$`, p: '35/7', min: 1 },
      { a: R`Was ist die Höhe eines Parallelogramms?`, l: R`der Abstand zweier paralleler Seiten`, min: .5 },
    ],
    [
      { a: R`Ein Parallelogramm hat die Seiten $6 cm$ und $4 cm$. Die Höhe auf der $6 cm$ langen Seite ist $3 cm$. **Berechne** den Flächeninhalt.`, l: R`$18 cm^2$`, w: R`$6\cdot 3$`, p: '6*3', min: 1 },
      { a: R`Zara rechnet beim Parallelogramm „Seite mal Nachbarseite“. Wann ist das richtig?`, l: R`nur beim Rechteck, weil dort die Seite auch die Höhe ist`, min: 1, afb: 2 },
      { a: R`**Berechne** den Umfang eines Parallelogramms mit den Seiten $9 cm$ und $4 cm$.`, l: R`$26 cm$`, w: R`$2\cdot 9+2\cdot 4$`, p: '2*9+2*4', min: .5 },
      { a: R`Die Höhe eines Parallelogramms wird verdoppelt, die Grundseite bleibt gleich. Wie ändert sich der Flächeninhalt?`, l: R`Er verdoppelt sich.`, min: .5 },
    ],
    [
      { a: R`**Bestimme** den Flächeninhalt des Parallelogramms (1 Kästchen: $1 cm^2$).`, l: R`$12 cm^2$`, w: R`$g=4 cm$, $h=3 cm$`, p: '(5-1)*(4-1)', min: 1,
        bild: { graph: { x: [0, 8], y: [0, 5], linien: [[[1, 1], [5, 1], [7, 4], [3, 4], [1, 1]]] } } },
      { a: R`In welche einfachere Figur kann man jedes Parallelogramm durch Zerlegen umlegen?`, l: R`in ein Rechteck mit gleicher Grundseite und Höhe`, min: .5 },
      { a: R`Ein Parallelogramm hat $a=10 cm$, $h_a=4 cm$ und $b=5 cm$. **Berechne** $h_b$.`, l: R`$h_b=8 cm$`, w: R`$A=40 cm^2$, $40:5=8$`, p: '10*4/5', min: 1.5, afb: 2 },
      { a: R`**Berechne** den Flächeninhalt eines Parallelogramms mit $g=2,5 m$ und $h=4 m$.`, l: R`$10 m^2$`, p: '2.5*4', min: .5 },
    ],
  ] },
  { id: 'dreieck', name: 'Dreieck', saetze: [
    [
      { a: R`**Gib** die Formel für den Flächeninhalt eines Dreiecks mit Grundseite $g$ und Höhe $h$ **an**.`, l: R`$A=\frac{1}{2}\cdot g\cdot h$`, p: 'g*h/2', min: .5 },
      { a: R`**Berechne** den Flächeninhalt (Angaben in cm).`, l: R`$20 cm^2$`, w: R`$\frac{1}{2}\cdot 10\cdot 4$`, p: '10*4/2', min: 1, bild: spitz({ AB: '$10$', 'CH<': '$4$', BC: '$7$' }) },
      { a: R`Warum steht in der Dreiecksformel der Faktor $\frac{1}{2}$?`, l: R`Zwei gleiche Dreiecke ergeben ein Parallelogramm.`, min: 1, afb: 2 },
      { a: R`Ein Dreieck hat $g=6 cm$ und $h=7 cm$. **Berechne** den Flächeninhalt.`, l: R`$21 cm^2$`, w: R`$\frac{1}{2}\cdot 42$`, p: '6*7/2', min: .5 },
    ],
    [
      { a: R`Ein rechtwinkliges Dreieck hat die Katheten $8 cm$ und $5 cm$. **Berechne** den Flächeninhalt.`, l: R`$20 cm^2$`, w: R`Die Katheten sind Grundseite und Höhe.`, p: '8*5/2', min: 1 },
      { a: R`Ein Dreieck ist $12 cm^2$ groß, die Grundseite ist $6 cm$ lang. **Berechne** die Höhe.`, l: R`$4 cm$`, w: R`$2\cdot 12:6$`, p: '2*12/6', min: 1 },
      { a: R`Jakub berechnet für $g=9 cm$ und $h=4 cm$ die Dreiecksfläche $36 cm^2$. **Korrigiere**.`, l: R`$18 cm^2$`, w: R`Er hat das Halbieren vergessen.`, p: '9*4/2', min: 1 },
    ],
    [
      { a: R`**Bestimme** den Flächeninhalt des Dreiecks (1 Kästchen: $1 cm^2$).`, l: R`$9 cm^2$`, w: R`$\frac{1}{2}\cdot 6\cdot 3$`, p: '(7-1)*(4-1)/2', min: 1,
        bild: { graph: { x: [0, 8], y: [0, 5], linien: [[[1, 1], [7, 1], [5, 4], [1, 1]]] } } },
      { a: R`Zwei Dreiecke haben dieselbe Grundseite und dieselbe Höhe, aber verschiedene Formen. **Vergleiche** ihre Flächeninhalte.`, l: R`Sie sind gleich groß.`, w: R`$A$ hängt nur von $g$ und $h$ ab.`, min: 1, afb: 2 },
      { a: R`Wie viele Höhen hat ein Dreieck?`, l: R`3`, w: 'zu jeder Seite eine', min: .5 },
      { a: R`Ein Dreieck hat $g=0,5 m$ und $h=2 m$. **Berechne** den Flächeninhalt.`, l: R`$0,5 m^2$`, w: R`$\frac{1}{2}\cdot 1$`, p: '0.5*2/2', min: .5 },
    ],
    [
      { a: R`Welche Rechnung ergibt den Flächeninhalt? (Angaben in cm)`, wahl: [R`$\frac{1}{2}\cdot 8\cdot 3$`, R`$5\cdot 3$`, R`$\frac{1}{2}\cdot 5\cdot 3$`], l: R`C: $\frac{1}{2}\cdot 5\cdot 3$`, w: 'Die Höhe liegt hier außerhalb des Dreiecks.', p: 'B(1,2)*5*3', min: 1,
        bild: { punkte: { A: [0, 0], B: [5, 0], C: [7.416, 3], H: [7.416, 0] }, flaeche: 'ABC', verdeckt: ['BH', 'CH'], rechts: ['BHC'], texte: { AB: '$5$', CH: '$3$', AC: '$8$' } } },
      { a: R`Ein Parallelogramm ist $30 cm^2$ groß. Eine Diagonale zerlegt es in zwei Dreiecke. Wie groß ist ein Dreieck?`, l: R`$15 cm^2$`, p: '30/2', min: .5 },
      { a: R`Ein Dreieck ist $10 cm^2$ groß und $4 cm$ hoch. **Berechne** die zugehörige Grundseite.`, l: R`$5 cm$`, w: R`$20:4$`, p: '2*10/4', min: 1 },
      { a: R`Grundseite und Höhe eines Dreiecks werden verdoppelt. Wie ändert sich der Flächeninhalt?`, l: R`Er wird viermal so groß.`, w: R`$\frac{1}{2}\cdot 2g\cdot 2h=2gh$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'trapez', name: 'Trapez', saetze: [
    [
      { a: R`**Gib** die Flächenformel für ein Trapez mit den parallelen Seiten $a$, $c$ und der Höhe $h$ **an**.`, l: R`$A=\frac{1}{2}\cdot(a+c)\cdot h$`, p: '(a+c)*h/2', min: .5 },
      { a: R`**Berechne** den Flächeninhalt.`, l: R`$24 cm^2$`, w: R`$\frac{1}{2}\cdot(8+4)\cdot 4$`, p: '(8+4)*4/2', min: 1.5, bild: trapez({ AB: '$8 cm$', CD: '$4 cm$', 'DH<': '$4 cm$' }) },
      { a: R`**Berechne** die Mittellinie eines Trapezes mit den parallelen Seiten $9 cm$ und $5 cm$.`, l: R`$7 cm$`, w: R`$\frac{9+5}{2}$`, p: '(9+5)/2', min: .5 },
      { a: R`Welche Seiten braucht man für den Flächeninhalt eines Trapezes nicht?`, l: R`die beiden Schenkel`, min: .5 },
    ],
    [
      { a: R`Ein Trapez hat $a=7 cm$, $c=3 cm$ ($a\parallel c$) und $h=4 cm$. **Berechne** den Flächeninhalt.`, l: R`$20 cm^2$`, w: R`$\frac{1}{2}\cdot 10\cdot 4$`, p: '(7+3)*4/2', min: 1 },
      { a: R`Ein Trapez hat die Mittellinie $6 cm$ und die Höhe $5 cm$. **Berechne** den Flächeninhalt.`, l: R`$30 cm^2$`, w: R`$A=m\cdot h$`, p: '6*5', min: .5 },
      { a: R`Zwei gleiche Trapeze werden passend aneinandergelegt. Welches Viereck entsteht?`, l: R`ein Parallelogramm mit der Grundseite $a+c$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** den Flächeninhalt des Trapezes (1 Kästchen: $1 cm^2$).`, l: R`$15 cm^2$`, w: R`$\frac{1}{2}\cdot(7+3)\cdot 3$`, p: '((8-1)+(5-2))*(4-1)/2', min: 1.5,
        bild: { graph: { x: [0, 9], y: [0, 5], linien: [[[1, 1], [8, 1], [5, 4], [2, 4], [1, 1]]] } } },
      { a: R`Ein Trapez ist $18 cm^2$ groß und $3 cm$ hoch. Wie lang ist die Mittellinie?`, l: R`$6 cm$`, w: R`$18:3$`, p: '18/3', min: .5 },
      { a: R`Ein Trapez hat $h=2 cm$ und $A=10 cm^2$. Die parallele Seite $a$ ist $6 cm$ lang. **Berechne** die Seite $c$.`, l: R`$c=4 cm$`, w: R`$a+c=20:2=10$`, p: '2*10/2-6', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'drachen', name: 'Drachen und Raute', saetze: [
    [
      { a: R`**Gib** die Flächenformel für einen Drachen mit den Diagonalen $e$ und $f$ **an**.`, l: R`$A=\frac{1}{2}\cdot e\cdot f$`, p: 'e*f/2', min: .5 },
      { a: R`Ein Drachen hat die Diagonalen $8 cm$ und $5 cm$. **Berechne** den Flächeninhalt.`, l: R`$20 cm^2$`, w: R`$\frac{1}{2}\cdot 40$`, p: '8*5/2', min: .5 },
      { a: R`Eine Raute hat die Seite $6 cm$. **Berechne** den Umfang.`, l: R`$24 cm$`, p: '4*6', min: .5 },
      { a: R`Eine Raute ist $12 cm^2$ groß, eine Diagonale ist $4 cm$ lang. **Berechne** die andere.`, l: R`$6 cm$`, w: R`$2\cdot 12:4$`, p: '2*12/4', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** den Flächeninhalt des Drachens (Angaben in cm).`, l: R`$24 cm^2$`, w: R`$\frac{1}{2}\cdot 8\cdot 6$`, p: '(5+3)*(2*3)/2', min: 1.5, afb: 2, bild: drachen(5, 8, 3, { 'AM<': '$5$', 'MC<': '$3$', 'DM<': '$3$' }) },
      { a: R`Welche Lage haben die Diagonalen eines Drachens zueinander?`, l: R`Sie stehen senkrecht aufeinander.`, min: .5 },
      { a: R`Ein Quadrat hat die Diagonale $6 cm$. **Berechne** den Flächeninhalt.`, l: R`$18 cm^2$`, w: R`$\frac{1}{2}\cdot 6\cdot 6$`, p: '6*6/2', min: 1 },
    ],
    [
      { a: R`Eine Raute hat die Seite $5 cm$ und die Höhe $4 cm$. **Berechne** den Flächeninhalt.`, l: R`$20 cm^2$`, w: 'Jede Raute ist ein Parallelogramm.', p: '5*4', min: 1, afb: 2 },
      { a: R`Eine Raute hat die Diagonalen $10 cm$ und $7 cm$. **Berechne** den Flächeninhalt.`, l: R`$35 cm^2$`, w: R`$\frac{1}{2}\cdot 70$`, p: '10*7/2', min: .5 },
      { a: R`Ein Drachen hat zwei Seiten von $3 cm$ und zwei Seiten von $7 cm$. **Berechne** den Umfang.`, l: R`$20 cm$`, p: '2*3+2*7', min: .5 },
      { a: R`Welche Aussage gilt für jede Raute?`, wahl: ['Die Diagonalen sind gleich lang.', 'Die Diagonalen halbieren sich.', 'Alle Winkel sind gleich groß.'], l: 'B: Die Diagonalen halbieren sich.', min: 1 },
    ],
  ] },
  { id: 'zusammengesetzt', name: 'Zusammengesetzte Figuren', saetze: [
    [
      { a: R`**Berechne** den Flächeninhalt der Figur (Angaben in cm).`, l: R`$24 cm^2$`, w: R`$6\cdot 3+\frac{1}{2}\cdot 6\cdot 2$`, p: '6*3+6*2/2', min: 1.5,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [6, 3], S: [3, 5], D: [0, 3], M: [3, 3] }, flaeche: 'ABCSD', linien: ['CD'], verdeckt: ['SM'], rechts: ['CMS'], texte: { AB: '$6$', BC: '$3$', 'SM<': '$2$' }, hoch: 4.8 } },
      { a: R`**Nenne** die zwei Wege, eine zusammengesetzte Fläche zu berechnen.`, l: R`zerlegen und addieren oder ergänzen und subtrahieren`, min: .5 },
      { a: R`Aus einem Rechteck mit $8 cm$ und $5 cm$ wird ein Dreieck mit $g=4 cm$ und $h=3 cm$ geschnitten. Wie groß ist der Rest?`, l: R`$34 cm^2$`, w: R`$40-6$`, p: '8*5-4*3/2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie groß ist die gefärbte Fläche im Rechteck? (Angaben in cm)`, l: R`$12 cm^2$`, w: R`$\frac{1}{2}\cdot 6\cdot 4$, die Hälfte des Rechtecks`, p: '6*4/2', min: 1,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [6, 4], D: [0, 4], S: [4, 4] }, flaeche: 'ABS', linien: ['BC', 'CD', 'DA'], texte: { AB: '$6$', BC: '$4$' }, hoch: 4.4 } },
      { a: R`Ein Quadrat und ein Dreieck mit $g=8 cm$ und $h=4 cm$ sind gleich groß. Wie lang ist die Quadratseite?`, l: R`$4 cm$`, w: R`$A=16 cm^2$`, p: 'sqrt(8*4/2)', min: 1.5, afb: 2 },
      { a: R`**Wandle** $3 m^2$ in $\text{dm}^2$ **um**.`, l: R`$300 dm^2$`, w: R`$1 m^2=100 dm^2$`, p: '3*100', min: .5 },
    ],
    [
      { a: R`Ein Parallelogramm und ein Dreieck haben dieselbe Grundseite und Höhe. Das Dreieck ist $9 cm^2$ groß. Wie groß ist das Parallelogramm?`, l: R`$18 cm^2$`, w: R`$2\cdot 9$`, p: '2*9', min: .5 },
      { a: R`Welche Figur hat den Flächeninhalt $A=\frac{1}{2}\cdot(a+c)\cdot h$?`, l: 'das Trapez', min: .5 },
      { a: R`Ein Rechteck mit $10 cm$ und $6 cm$ wird durch beide Diagonalen in vier Dreiecke zerlegt. Wie groß ist jedes Dreieck?`, l: R`$15 cm^2$`, w: R`Alle vier sind gleich groß: $60:4$`, p: '10*6/4', min: 1.5, afb: 2 },
      { a: R`Ein Dreieck und ein Rechteck haben dieselbe Grundseite und denselben Flächeninhalt. Das Rechteck ist $3 cm$ hoch. Wie hoch ist das Dreieck?`, l: R`$6 cm$`, w: R`doppelt so hoch: $2\cdot 3$`, p: '2*3', min: 1.5 },
    ],
  ] },
] });
})();

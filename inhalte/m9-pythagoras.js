/* Mathe 9 – Satzgruppe des Pythagoras. Datenformat: README.md */
'use strict';
(() => {
// Rechtwinkliges Dreieck: Katheten 4 und 3 Kästchen, rechter Winkel bei C
const drei = (texte, mehr) => ({ punkte: { C: [0, 0], B: [4, 0], A: [0, 3] }, flaeche: 'CBA', rechts: ['BCA'], texte, ...mehr });
const beweis = {
  punkte: { P: [0, 0], Q: [7, 0], R: [7, 7], S: [0, 7], E: [3, 0], F: [7, 3], G: [4, 7], H: [0, 4] },
  flaeche: 'EFGH', linien: ['PQ', 'QR', 'RS', 'SP'],
  texte: { PE: '$a$', EQ: '$b$', QF: '$a$', FR: '$b$', RG: '$a$', GS: '$b$', SH: '$a$', HP: '$b$', 'EF<': '$c$', 'FG<': '$c$', 'GH<': '$c$', 'HE<': '$c$' },
};
const quader = (b, h, masse) => ({
  punkte: { A: [0, 0], B: [b, 0], C: [b + 1.6, 1.1], D: [1.6, 1.1], E: [0, h], F: [b, h], G: [b + 1.6, h + 1.1], H: [1.6, h + 1.1] },
  linien: ['AB', 'BC', 'BF', 'AE', 'EF', 'FG', 'GH', 'HE', 'CG'], verdeckt: ['AD', 'DC', 'DH'], ...masse,
});

WARMUP.thema('m9-pythagoras', { unterthemen: [
  { id: 'begriffe', name: 'Katheten, Hypotenuse, Satz', saetze: [
    [
      { a: R`**Nenne** die Hypotenuse und die beiden Katheten.`, l: R`Hypotenuse $r$, Katheten $s$ und $t$`, min: .5,
        bild: { punkte: { C: [1.8, 2.4], A: [0, 0], B: [5, 0] }, drehen: 20, flaeche: 'ABC', rechts: ['ACB'], texte: { AB: '$r$', BC: '$s$', CA: '$t$' } } },
      { a: R`Ein Dreieck hat die Katheten $p$ und $q$ und die Hypotenuse $u$. **Gib** die Gleichung nach Pythagoras **an**.`, l: R`$p^2+q^2=u^2$`, min: .5 },
      { a: R`**Ergänze:** Die Hypotenuse liegt gegenüber vom …`, l: R`… rechten Winkel.`, w: 'Sie ist die längste Seite.', min: .5 },
      { a: R`Tom sagt: „In jedem Dreieck gilt $a^2+b^2=c^2$.“ Hat Tom recht?`, l: R`Nein, nur im rechtwinkligen Dreieck mit Hypotenuse $c$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** die Gleichung nach Pythagoras **an**.`, l: R`$x^2+z^2=y^2$`, min: .5, bild: drei({ CB: '$x$', BA: '$y$', AC: '$z$' }) },
      { a: R`Wie heißen die Seiten, die den rechten Winkel einschließen?`, l: 'Katheten', min: .5 },
      { a: R`In einem rechtwinkligen Dreieck gilt $k^2=m^2+n^2$. **Nenne** die Hypotenuse.`, l: R`$k$`, min: .5 },
      { a: R`Die Kathetenquadrate sind $9 cm^2$ und $16 cm^2$ groß. Wie groß ist das Hypotenusenquadrat?`, l: R`$25 cm^2$`, w: R`$9+16=25$`, p: '9+16', min: .5 },
    ],
    [
      { a: R`Welche Seite ist die Hypotenuse?`, l: R`$a$`, w: 'Sie liegt gegenüber vom rechten Winkel bei A.', min: .5,
        bild: { punkte: { A: [0, 0], B: [4, 0], C: [0, 3] }, flaeche: 'ABC', rechts: ['BAC'], ecken: 'ABC', texte: { BC: '$a$', CA: '$b$', AB: '$c$' } } },
      { a: R`Im Dreieck $ABC$ liegt der rechte Winkel bei $B$. **Gib** die Gleichung nach Pythagoras **an**.`, l: R`$a^2+c^2=b^2$`, min: 1 },
      { a: R`Das Hypotenusenquadrat ist $100 cm^2$ groß, ein Kathetenquadrat $36 cm^2$. Wie groß ist das andere?`, l: R`$64 cm^2$`, w: R`$100-36=64$`, p: '100-36', min: .5 },
      { a: R`Kann eine Kathete länger sein als die Hypotenuse? **Begründe** in einem Satz.`, l: R`Nein, die Hypotenuse ist immer die längste Seite.`, w: R`$c^2=a^2+b^2>a^2$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'seiten', name: 'Seiten berechnen', saetze: [
    [
      { a: R`**Berechne** $x$.`, l: R`$x=10 cm$`, w: R`$x^2=36+64=100$`, p: 'sqrt(8**2+6**2)', min: 1, bild: drei({ CB: '$8 cm$', AC: '$6 cm$', BA: '$x$' }) },
      { a: R`Hypotenuse $15 cm$, eine Kathete $9 cm$. **Berechne** die andere Kathete.`, l: R`$12 cm$`, w: R`$225-81=144$`, p: 'sqrt(15**2-9**2)', min: 1 },
      { a: R`Katheten $2 cm$ und $3 cm$. **Gib** die Hypotenuse als Wurzel **an**.`, l: R`$\sqrt{13} cm$`, w: R`$4+9=13$`, p: 'sqrt(2**2+3**2)', min: 1 },
      { a: R`Ben rechnet: Katheten $3 cm$ und $4 cm$, also Hypotenuse $7 cm$. **Nenne** seinen Fehler.`, l: R`Er addiert die Längen statt der Quadrate. Richtig: $5 cm$`, p: 'sqrt(3**2+4**2)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** $x$.`, l: R`$x=8 cm$`, w: R`$x^2=100-36=64$`, p: 'sqrt(10**2-6**2)', min: 1, bild: drei({ BA: '$10 cm$', AC: '$6 cm$', CB: '$x$' }) },
      { a: R`Hypotenuse $9 cm$, Katheten $4 cm$ und $x$. Welche Gleichung passt?`, wahl: [R`$x^2=9^2+4^2$`, R`$x^2=4^2-9^2$`, R`$x^2=9^2-4^2$`], l: R`C: $x^2=9^2-4^2$`, w: R`$x=\sqrt{65} cm$`, p: "'x^2=9^2-4^2'", min: 1 },
      { a: R`Ein Seil läuft von der Spitze eines $12 m$ hohen Mastes zu einem Punkt am Boden, $5 m$ neben dem Mast. Wie lang ist es?`, l: R`$13 m$`, w: R`$144+25=169$`, p: 'sqrt(12**2+5**2)', min: 1.5 },
    ],
    [
      { a: R`**Berechne** $x$.`, l: R`$x=15 cm$`, w: R`$x^2=81+144=225$`, p: 'sqrt(12**2+9**2)', min: 1, bild: drei({ CB: '$12 cm$', AC: '$9 cm$', BA: '$x$' }) },
      { a: R`Hypotenuse $6 cm$, eine Kathete $5 cm$. **Gib** die andere Kathete als Wurzel **an**.`, l: R`$\sqrt{11} cm$`, w: R`$36-25=11$`, p: 'sqrt(6**2-5**2)', min: 1 },
      { a: R`**Bestimme** die positive Lösung von $x^2+8^2=17^2$.`, l: R`$x=15$`, w: R`$289-64=225$`, p: 'max(loese(x**2+8**2-17**2,x))', min: 1 },
      { a: R`Hypotenuse $5 cm$, Kathete $4 cm$. Mia rechnet $\sqrt{25+16}$. **Korrigiere**.`, l: R`$\sqrt{25-16}=3$, also $3 cm$`, w: 'Kathete gesucht: subtrahieren', p: 'sqrt(5**2-4**2)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'beweis', name: 'Beweis', saetze: [
    [
      { a: R`**Gib** den Flächeninhalt des großen Quadrats als Term mit $a$ und $b$ **an**.`, l: R`$(a+b)^2$`, min: .5, bild: beweis },
      { a: R`**Löse** die Klammer **auf**: $(a+b)^2$`, l: R`$a^2+2ab+b^2$`, p: 'expand((a+b)**2)', min: .5 },
      { a: R`Vier rechtwinklige Dreiecke haben je die Katheten $a$ und $b$. **Gib** ihren gesamten Flächeninhalt **an**.`, l: R`$2ab$`, w: R`$4\cdot\frac{1}{2}ab$`, p: '4*a*b/2', min: 1 },
      { a: R`**Vereinfache:** $a^2+2ab+b^2=2ab+c^2$`, l: R`$a^2+b^2=c^2$`, w: R`auf beiden Seiten $-2ab$`, p: "'a^2+b^2=c^2'", min: .5 },
    ],
    [
      { a: R`Aus welchen Teilflächen besteht das große Quadrat?`, l: R`4 gleiche Dreiecke und ein Quadrat mit der Seite $c$`, min: .5, bild: beweis },
      { a: R`Ein rechtwinkliges Dreieck hat den Winkel $\alpha=35°$. **Gib** den dritten Winkel **an**.`, l: R`$\beta=55°$`, w: R`$\alpha+\beta=90°$`, p: '90-35', min: .5 },
      { a: R`Lea prüft den Satz an drei Dreiecken. Ist er damit bewiesen?`, l: R`Nein. Beispiele zeigen ihn nur für diese Dreiecke.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'figuren', name: 'Figuren und Koordinatensystem', saetze: [
    [
      { a: R`**Berechne** die Diagonale $d$ des Rechtecks.`, l: R`$d=10 cm$`, w: R`$64+36=100$`, p: 'sqrt(8**2+6**2)', min: 1,
        bild: { punkte: { A: [0, 0], B: [4, 0], C: [4, 3], D: [0, 3] }, flaeche: 'ABCD', linien: ['AC'], texte: { AB: '$8 cm$', BC: '$6 cm$', AC: '$d$' } } },
      { a: R`Ein Quadrat hat die Seite $5 cm$. **Gib** die Diagonale als Wurzelterm **an**.`, l: R`$5\sqrt{2} cm$`, w: R`$\sqrt{25+25}=\sqrt{50}$`, p: 'sqrt(5**2+5**2)', min: 1 },
      { a: R`**Berechne** den Abstand von $A(1|2)$ und $B(4|6)$.`, l: R`$5$`, w: R`$\sqrt{3^2+4^2}$`, p: 'sqrt((4-1)**2+(6-2)**2)', min: 1 },
    ],
    [
      { a: R`**Berechne** die Höhe $h$.`, l: R`$h=4 cm$`, w: R`$25-9=16$`, p: 'sqrt(5**2-(6/2)**2)', min: 1,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [3, 4], M: [3, 0] }, flaeche: 'ABC', linien: ['MC'], rechts: ['BMC'], texte: { AB: '$6 cm$', BC: '$5 cm$', CA: '$5 cm$', MC: '$h$' } } },
      { a: R`Ein gleichschenkliges Dreieck hat die Basis $16 cm$ und die Höhe $6 cm$. Wie lang ist ein Schenkel?`, l: R`$10 cm$`, w: R`$8^2+6^2=100$`, p: 'sqrt((16/2)**2+6**2)', min: 1.5, afb: 2 },
      { a: R`**Berechne** den Abstand von $P(-5|12)$ zum Ursprung.`, l: R`$13$`, w: R`$25+144=169$`, p: 'sqrt((-5)**2+12**2)', min: 1 },
    ],
    [
      { a: R`Die Diagonalen der Raute sind $8 cm$ und $6 cm$ lang. **Berechne** $s$.`, l: R`$s=5 cm$`, w: R`$4^2+3^2=25$`, p: 'sqrt((8/2)**2+(6/2)**2)', min: 1,
        bild: { punkte: { A: [0, 0], B: [4, -3], C: [8, 0], D: [4, 3], M: [4, 0] }, flaeche: 'ABCD', linien: ['AC', 'BD'], rechts: ['CMD'], texte: { CD: '$s$' } } },
      { a: R`Ein gleichseitiges Dreieck hat die Seite $2 cm$. **Gib** die Höhe als Wurzel **an**.`, l: R`$\sqrt{3} cm$`, w: R`$4-1=3$`, p: 'sqrt(2**2-1)', min: 1 },
      { a: R`Ein Rechteck hat die Diagonale $13 cm$ und eine Seite von $12 cm$. **Berechne** den Flächeninhalt.`, l: R`$60 cm^2$`, w: R`andere Seite $5 cm$`, p: '12*sqrt(13**2-12**2)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'koerper', name: 'Würfel und Quader', saetze: [
    [
      { a: R`**Berechne** die Diagonale $d$ der Grundfläche.`, l: R`$d=5 cm$`, w: R`$16+9=25$`, p: 'sqrt(4**2+3**2)', min: 1,
        bild: quader(4, 2.6, { rot: ['AC'], texte: { AB: '$4 cm$', BC: '$3 cm$', 'AC<': '$d$' } }) },
      { a: R`Ein Würfel hat die Kante $3 cm$. **Gib** die Flächendiagonale als Wurzelterm **an**.`, l: R`$3\sqrt{2} cm$`, w: R`$\sqrt{9+9}=\sqrt{18}$`, p: 'sqrt(3**2+3**2)', min: 1 },
      { a: R`Ein Quader hat die Kanten $a$, $b$ und $c$. **Gib** die Formel für die Raumdiagonale **an**.`, l: R`$\sqrt{a^2+b^2+c^2}$`, min: .5 },
    ],
    [
      { a: R`**Berechne** die Raumdiagonale $e$.`, l: R`$e=3 cm$`, w: R`$4+1+4=9$`, p: 'sqrt(2**2+1+2**2)', min: 1,
        bild: quader(3, 3, { rot: ['AG'], texte: { AB: '$2 cm$', BC: '$1 cm$', AE: '$2 cm$', 'AG<': '$e$' } }) },
      { a: R`Wie viele Raumdiagonalen hat ein Quader?`, l: '4', p: '4', min: .5 },
      { a: R`Eine Schachtel ist innen $12 cm$ lang, $4 cm$ breit und $3 cm$ hoch. Passt ein $14 cm$ langer, dünner Stab hinein?`, l: R`Nein, die Raumdiagonale ist nur $13 cm$ lang.`, w: R`$144+16+9=169$`, p: '(14<=sqrt(12**2+4**2+3**2), sqrt(12**2+4**2+3**2))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Diagonale $f$ der Vorderfläche.`, l: R`$f=13 cm$`, w: R`$144+25=169$`, p: 'sqrt(12**2+5**2)', min: 1,
        bild: quader(4.8, 2, { rot: ['AF'], texte: { AB: '$12 cm$', AE: '$5 cm$', AF: '$f$' } }) },
      { a: R`Ein Quader hat die Kanten $2 cm$, $3 cm$ und $6 cm$. **Berechne** die Raumdiagonale.`, l: R`$7 cm$`, w: R`$4+9+36=49$`, p: 'sqrt(2**2+3**2+6**2)', min: 1 },
      { a: R`Jan sagt: „Im Würfel sind Flächen- und Raumdiagonale gleich lang.“ Hat Jan recht?`, l: R`Nein, die Raumdiagonale ist länger.`, w: R`$a\sqrt{3}>a\sqrt{2}$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'umkehrung', name: 'Umkehrung', saetze: [
    [
      { a: R`Seiten $6 cm$, $8 cm$, $10 cm$: Ist das Dreieck rechtwinklig?`, l: 'Ja', w: R`$36+64=100$`, p: '6**2+8**2==10**2', min: 1 },
      { a: R`Seiten $4 cm$, $5 cm$, $6 cm$: Ist das Dreieck rechtwinklig?`, l: 'Nein', w: R`$16+25=41\neq 36$`, p: '4**2+5**2==6**2', min: 1 },
      { a: R`„Wenn $\gamma=90°$ ist, dann gilt $a^2+b^2=c^2$.“ **Gib** die Umkehrung **an**.`, l: R`Wenn $a^2+b^2=c^2$ gilt, dann ist $\gamma=90°$.`, min: 1 },
    ],
    [
      { a: R`Ein Dreieck hat die Seiten $a=13 cm$, $b=5 cm$, $c=12 cm$. Bei welcher Ecke liegt der rechte Winkel?`, l: R`bei $A$`, w: R`$5^2+12^2=13^2$, $A$ liegt gegenüber von $a$`, min: 1, afb: 2 },
      { a: R`Seiten $7 cm$, $8 cm$, $11 cm$: Ist das Dreieck rechtwinklig?`, l: 'Nein', w: R`$49+64=113\neq 121$`, p: '7**2+8**2==11**2', min: 1 },
      { a: R`Welches Tripel ist pythagoreisch?`, wahl: [R`$4; 5; 7$`, R`$8; 15; 17$`, R`$6; 7; 9$`], l: R`B: $8; 15; 17$`, w: R`$64+225=289$`, min: 1.5 },
    ],
    [
      { a: R`An einer Mauerecke werden $60 cm$ und $80 cm$ abgemessen. Die Endpunkte sind $1 m$ voneinander entfernt. Ist die Ecke rechtwinklig?`, l: 'Ja', w: R`$60^2+80^2=100^2$`, p: '60**2+80**2==100**2', min: 1.5 },
      { a: R`Alle Seiten des Dreiecks mit $3 cm$, $4 cm$, $5 cm$ werden verdreifacht. Ist es noch rechtwinklig?`, l: 'Ja', w: R`$9^2+12^2=15^2$`, p: '(3*3)**2+(3*4)**2==(3*5)**2', min: 1 },
      { a: R`Seiten $5$, $13$ und $12$. Paul prüft $5^2+13^2=12^2$ und sagt: „nicht rechtwinklig“. **Nenne** seinen Fehler.`, l: R`Die längste Seite muss allein stehen: $5^2+12^2=13^2$`, w: 'Das Dreieck ist rechtwinklig.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

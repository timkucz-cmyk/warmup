/* Mathe 9 – Prismen und Zylinder. Datenformat: README.md */
'use strict';
(() => {
// Liegendes Prisma, Grundfläche vorn: rechtwinkliges Dreieck ABC mit rechtem Winkel bei A
const dreieck = (texte) => ({
  punkte: { A: [0, 0], B: [4, 0], C: [0, 3], D: [2.6, 1.4], E: [6.6, 1.4], F: [2.6, 4.4] }, flaeche: 'ABC', rechts: ['BAC'],
  linien: ['BE', 'EF', 'FC'], verdeckt: ['AD', 'DE', 'DF'], texte, hoch: 5,
});
const quader = (b, h, texte) => ({
  punkte: { A: [0, 0], B: [b, 0], C: [b + 1.6, 1.1], D: [1.6, 1.1], E: [0, h], F: [b, h], G: [b + 1.6, h + 1.1], H: [1.6, h + 1.1] },
  linien: ['AB', 'BC', 'BF', 'AE', 'EF', 'FG', 'GH', 'HE', 'CG'], verdeckt: ['AD', 'DC', 'DH'], texte,
});
// Stehender Zylinder; Maßlinien: UV Radius oder Durchmesser (unten), WX Höhe (rechts)
const zylinder = (r, h, unten, hoehe, ganz) => {
  const b = { punkte: { A: [-r, 0], B: [r, 0], C: [r, h], D: [-r, h], M: [0, 0], U: [ganz ? -r : 0, -r * .3 - .4], V: [r, -r * .3 - .4], W: [r + .6, 0], X: [r + .6, h] }, linien: ['AD', 'BC', 'UV', 'WX'], verdeckt: [], dots: 'M', texte: { UV: unten, WX: hoehe }, hoch: 5.2 }, n = 24;
  for (const [k, y] of [['e', 0], ['f', h]]) {
    for (let i = 0; i < n; i++) b.punkte[k + i] = [r * Math.cos(2 * Math.PI * i / n), y + r * .3 * Math.sin(2 * Math.PI * i / n)];
    for (let i = 0; i < n; i++) (k === 'e' && i < n / 2 ? b.verdeckt : b.linien).push([k + i, k + (i + 1) % n]);
  }
  return b;
};
// Netz eines Zylinders: Rechteck ABCD mit zwei Kreisen
const netzZylinder = (texte) => ({ punkte: { A: [0, 0], B: [2 * Math.PI, 0], C: [2 * Math.PI, 3], D: [0, 3], M: [1.2, -1], N: [1.2, 4] }, linien: ['AB', 'BC', 'CD', 'DA'], kreise: [['M', 1], ['N', 1]], texte, hoch: 5.4 });
// Netz eines Prismas mit dreieckiger Grundfläche (Seiten 3, 4, 5)
const netzDreieck = { punkte: { A: [0, 0], B: [3, 0], C: [7, 0], D: [12, 0], E: [12, 4], F: [7, 4], G: [3, 4], H: [0, 4], I: [3, 7], J: [3, -3] }, linien: ['AB', 'BC', 'CD', 'DE', 'EF', 'FG', 'GH', 'HA', 'BG', 'CF', 'GI', 'IF', 'BJ', 'JC'], hoch: 5.4 };
// L-förmige Grundfläche
const winkel = { punkte: { A: [0, 0], B: [5, 0], C: [5, 2], D: [2, 2], E: [2, 4], F: [0, 4] }, flaeche: 'ABCDEF', texte: { AB: '$5 cm$', BC: '$2 cm$', EF: '$2 cm$', FA: '$4 cm$' } };

WARMUP.thema('m9-prismen', { unterthemen: [
  { id: 'netze', name: 'Prismen erkennen, Netze', saetze: [
    [
      { a: R`Zu welchem Körper gehört das Netz?`, l: 'Prisma mit dreieckiger Grundfläche', w: '2 Dreiecke, 3 Rechtecke', min: .5, bild: netzDreieck },
      { a: R`**Nenne** die Eigenschaften der Grund- und Deckfläche eines Prismas.`, l: 'Vielecke, parallel und deckungsgleich', min: 1 },
      { a: R`Ein gerades Prisma hat ein Sechseck als Grundfläche. Wie viele Flächen hat es insgesamt?`, l: R`$8$`, w: R`$6$ Rechtecke, Grund- und Deckfläche`, p: '6+2', min: 1 },
      { a: R`Ist jeder Quader ein Prisma? **Begründe** kurz.`, l: 'Ja, zwei gegenüberliegende Rechtecke sind Grund- und Deckfläche.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Form haben die Seitenflächen eines geraden Prismas?`, l: 'Rechtecke', min: .5 },
      { a: R`Welcher Körper ist **kein** Prisma?`, wahl: ['Würfel', 'Pyramide', 'Quader'], l: 'B: Pyramide', w: 'Sie hat keine Deckfläche, sondern eine Spitze.', min: .5 },
      { a: R`Ein Prisma hat ein Fünfeck als Grundfläche. Wie viele Ecken und Kanten hat es?`, l: R`$10$ Ecken, $15$ Kanten`, w: R`$2\cdot 5$ und $3\cdot 5$`, p: '(2*5,3*5)', min: 1.5, afb: 2 },
      { a: R`Was ist die Höhe eines Prismas?`, l: 'der Abstand von Grund- und Deckfläche', min: .5 },
    ],
    [
      { a: R`Das ist das Netz eines Zylinders mit dem Radius $r$. **Gib** die Länge $x$ **an**.`, l: R`$x=2\pi r$`, w: 'Umfang des Grundkreises', p: '2*pi*r', min: 1, bild: netzZylinder({ 'AB': '$x$', 'BC': '$h$' }) },
      { a: R`Ist ein Zylinder ein Prisma?`, l: 'Nein, seine Grundfläche ist ein Kreis und kein Vieleck.', min: .5 },
      { a: R`Ein gerades Prisma hat 7 Flächen. Welche Form hat die Grundfläche?`, l: 'Fünfeck', w: R`$7-2=5$ Seitenflächen`, min: 1, afb: 2 },
      { a: R`Ein Prisma liegt auf einer seiner Seitenflächen. Woran erkennst du die Grundfläche?`, l: 'an den zwei parallelen, deckungsgleichen Vielecken', min: 1 },
    ],
  ] },
  { id: 'v-prisma', name: 'Prisma: Volumen', saetze: [
    [
      { a: R`**Gib** die Formel für das Volumen eines Prismas **an**.`, l: R`$V=G\cdot h$`, p: 'G*h', min: .5 },
      { a: R`**Berechne** das Volumen des Prismas.`, l: R`$V=60 cm^3$`, w: R`$G=\frac{1}{2}\cdot 4\cdot 3=6$, $6\cdot 10=60$`, p: 'B(1,2)*4*3*10', min: 1.5, bild: dreieck({ AB: '$4 cm$', CA: '$3 cm$', BE: '$10 cm$' }) },
      { a: R`Ein Prisma hat die Grundfläche $15 cm^2$ und die Höhe $6 cm$. **Berechne** das Volumen.`, l: R`$90 cm^3$`, p: '15*6', min: .5 },
      { a: R`Die Höhe eines Prismas wird verdreifacht, die Grundfläche bleibt gleich. Wie ändert sich das Volumen?`, l: 'Es verdreifacht sich.', min: .5 },
    ],
    [
      { a: R`Die Figur ist die Grundfläche eines Prismas. **Berechne** ihren Flächeninhalt.`, l: R`$G=14 cm^2$`, w: R`$5\cdot 2+2\cdot 2$`, p: '5*2+2*(4-2)', min: 1.5, afb: 2, bild: winkel },
      { a: R`Ein Prisma hat $G=16 cm^2$ und $h=10 cm$. **Berechne** das Volumen.`, l: R`$160 cm^3$`, p: '16*10', min: .5 },
      { a: R`**Wandle** $2000 cm^3$ in Liter **um**.`, l: R`$2 l$`, w: R`$1 l=1000 cm^3$`, p: '2000/1000', min: .5 },
      { a: R`Welche Einheit passt zum Volumen: $cm$, $cm^2$ oder $cm^3$?`, l: R`$cm^3$`, p: "'cm^3'", min: .5 },
    ],
    [
      { a: R`Die Grundfläche eines Prismas ist ein Dreieck mit $g=6 cm$ und $h_g=4 cm$. Das Prisma ist $5 cm$ hoch. **Berechne** $V$.`, l: R`$V=60 cm^3$`, w: R`$G=12 cm^2$`, p: 'B(1,2)*6*4*5', min: 1.5 },
      { a: R`Dreiecksprisma: Dreieck mit $g=8 cm$ und $h_g=3 cm$, Höhe des Prismas $10 cm$. Yusuf rechnet $V=8\cdot 3\cdot 10 cm^3$. **Korrigiere**.`, l: R`$V=\frac{1}{2}\cdot 8\cdot 3\cdot 10 cm^3=120 cm^3$`, w: R`Beim Dreieck fehlt der Faktor $\frac{1}{2}$.`, p: 'B(1,2)*8*3*10', min: 1.5, afb: 2 },
      { a: R`Ein Quader hat die Kanten $2 cm$, $5 cm$ und $7 cm$. **Berechne** das Volumen.`, l: R`$70 cm^3$`, p: '2*5*7', min: .5 },
    ],
  ] },
  { id: 'o-prisma', name: 'Prisma: Oberfläche', saetze: [
    [
      { a: R`**Gib** die Formel für die Oberfläche eines Prismas mit Grundfläche $G$ und Mantelfläche $M$ **an**.`, l: R`$O=2\cdot G+M$`, p: '2*G+M', min: .5 },
      { a: R`Die Grundfläche eines Prismas hat den Umfang $12 cm$, die Höhe ist $5 cm$. **Berechne** die Mantelfläche.`, l: R`$M=60 cm^2$`, w: R`$M=u\cdot h$`, p: '12*5', min: .5 },
      { a: R`**Berechne** die Oberfläche des Quaders.`, l: R`$O=62 cm^2$`, w: R`$2\cdot(15+10+6)$`, p: '2*(5*3+5*2+3*2)', min: 1.5, afb: 2, bild: quader(5, 3, { AB: '$5 cm$', BC: '$2 cm$', AE: '$3 cm$' }) },
      { a: R`Aus welchen Flächen besteht der Mantel eines geraden Prismas?`, l: 'aus allen Seitenflächen (Rechtecken)', min: .5 },
    ],
    [
      { a: R`Ein Prisma hat $G=6 cm^2$ und $M=48 cm^2$. **Berechne** die Oberfläche.`, l: R`$60 cm^2$`, w: R`$2\cdot 6+48$`, p: '2*6+48', min: .5 },
      { a: R`Ein Würfel hat die Kantenlänge $4 cm$. **Berechne** die Oberfläche.`, l: R`$96 cm^2$`, w: R`$6\cdot 16$`, p: '6*4**2', min: 1 },
      { a: R`Ein Dreieck mit den Seiten $3 cm$, $4 cm$, $5 cm$ ist die Grundfläche eines $10 cm$ hohen Prismas. **Berechne** die Mantelfläche.`, l: R`$120 cm^2$`, w: R`$(3+4+5)\cdot 10$`, p: '(3+4+5)*10', min: 1 },
      { a: R`Ein Prisma hat $G=10 cm^2$, $M=70 cm^2$. Elif rechnet $O=10+70=80 cm^2$. **Korrigiere**.`, l: R`$O=2\cdot 10+70=90 cm^2$`, w: 'Die Deckfläche fehlt.', p: '2*10+70', min: 1, afb: 2 },
    ],
    [
      { a: R`Die längste Dreiecksseite ist $10 cm$ lang. **Berechne** die Mantelfläche des Prismas.`, l: R`$M=240 cm^2$`, w: R`$(6+8+10)\cdot 10$`, p: '(8+6+10)*10', min: 1, bild: dreieck({ AB: '$8 cm$', CA: '$6 cm$', BE: '$10 cm$' }) },
      { a: R`Volumen oder Oberfläche: Wie viel Papier braucht man, um ein Paket einzupacken?`, l: 'Oberfläche', min: .5 },
      { a: R`Alle Kanten eines Würfels werden verdoppelt. Auf das Wievielfache wächst die Oberfläche?`, l: 'auf das Vierfache', w: R`$6\cdot(2a)^2=4\cdot 6a^2$`, min: 1, afb: 2 },
      { a: R`Ein Prisma hat ein Quadrat mit $a=3 cm$ als Grundfläche und die Höhe $10 cm$. **Berechne** die Mantelfläche.`, l: R`$120 cm^2$`, w: R`$4\cdot 3\cdot 10$`, p: '4*3*10', min: 1 },
    ],
  ] },
  { id: 'v-zylinder', name: 'Zylinder: Volumen', saetze: [
    [
      { a: R`**Gib** die Formel für das Volumen eines Zylinders **an**.`, l: R`$V=\pi\cdot r^2\cdot h$`, p: 'pi*r**2*h', min: .5 },
      { a: R`**Berechne** das Volumen. Lass $\pi$ stehen.`, l: R`$45\pi cm^3$`, w: R`$\pi\cdot 9\cdot 5$`, p: 'pi*3**2*5', min: 1, bild: zylinder(3, 5, '$r=3 cm$', '$h=5 cm$') },
      { a: R`Ein Zylinder hat die Grundfläche $20 cm^2$ und die Höhe $8 cm$. **Berechne** das Volumen.`, l: R`$160 cm^3$`, w: R`$V=G\cdot h$`, p: '20*8', min: .5 },
      { a: R`Der Radius eines Zylinders wird verdoppelt, die Höhe bleibt. Auf das Wievielfache wächst das Volumen?`, l: 'auf das Vierfache', w: R`$\pi(2r)^2h=4\pi r^2h$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** das Volumen. Lass $\pi$ stehen.`, l: R`$40\pi cm^3$`, w: R`$r=2 cm$, $\pi\cdot 4\cdot 10$`, p: 'pi*(4/2)**2*10', min: 1, afb: 2, bild: zylinder(1.2, 6, '$d=4 cm$', '$h=10 cm$', true) },
      { a: R`Ein Zylinder hat $r=10 cm$ und $h=10 cm$. **Überschlage** das Volumen mit $\pi\approx 3$ in Litern.`, l: R`$\approx 3 l$`, w: R`$3\cdot 100\cdot 10=3000$, also $3000 cm^3$`, p: '3*10**2*10/1000', min: 1.5 },
      { a: R`Was haben die Volumenformeln von Prisma und Zylinder gemeinsam?`, l: R`Grundfläche mal Höhe: $V=G\cdot h$`, min: .5 },
    ],
    [
      { a: R`Zwei Gläser: A mit $r=3 cm$, $h=8 cm$ und B mit $r=4 cm$, $h=4 cm$. In welches passt mehr?`, l: R`in A: $72\pi>64\pi$`, w: R`$9\cdot 8=72$, $16\cdot 4=64$`, p: '(pi*3**2*8,pi*4**2*4)', min: 1.5, afb: 2 },
      { a: R`Zylinder mit $r=5 cm$ und $h=2 cm$: Welche Rechnung ergibt das Volumen in $cm^3$?`, wahl: [R`$\pi\cdot 2^2\cdot 5$`, R`$2\pi\cdot 5\cdot 2$`, R`$\pi\cdot 5^2\cdot 2$`], l: R`C: $\pi\cdot 5^2\cdot 2$`, w: R`$50\pi cm^3$`, p: 'pi*5**2*2', min: 1 },
      { a: R`Welche Form hat die Grundfläche eines Zylinders?`, l: 'Kreis', min: .5 },
      { a: R`Ein Zylinder hat $r=1 m$ und $h=7 m$. **Berechne** das Volumen. Lass $\pi$ stehen.`, l: R`$7\pi m^3$`, p: 'pi*1**2*7', min: .5 },
    ],
  ] },
  { id: 'o-zylinder', name: 'Zylinder: Oberfläche', saetze: [
    [
      { a: R`Welche Form hat der abgerollte Mantel eines Zylinders?`, l: 'Rechteck', w: R`Seiten $2\pi r$ und $h$`, min: .5 },
      { a: R`**Berechne** die Mantelfläche. Lass $\pi$ stehen.`, l: R`$24\pi cm^2$`, w: R`$2\pi\cdot 2\cdot 6$`, p: '2*pi*2*6', min: 1, bild: zylinder(1.6, 4.8, '$r=2 cm$', '$h=6 cm$') },
      { a: R`**Gib** die Formel für die Oberfläche eines Zylinders **an**.`, l: R`$O=2\pi r^2+2\pi rh$`, w: 'zwei Kreise und der Mantel', p: '2*pi*r**2+2*pi*r*h', min: 1 },
      { a: R`Eine Dose ist oben offen. Aus welchen Flächen besteht sie außen?`, l: 'ein Kreis (Boden) und der Mantel', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** die Formel für die Mantelfläche eines Zylinders **an**.`, l: R`$M=2\cdot\pi\cdot r\cdot h$`, p: '2*pi*r*h', min: .5 },
      { a: R`Ein Zylinder hat $G=9\pi cm^2$ und $M=30\pi cm^2$. **Berechne** die Oberfläche.`, l: R`$48\pi cm^2$`, w: R`$2\cdot 9\pi+30\pi$`, p: '2*9*pi+30*pi', min: 1 },
      { a: R`Ein Dosenetikett läuft einmal um die Dose ($d=7 cm$). **Überschlage** seine Länge mit $\pi\approx 3$.`, l: R`$\approx 21 cm$`, w: R`$u=\pi\cdot d$`, p: '3*7', min: .5 },
      { a: R`Zylinder mit $r=1 cm$, $h=4 cm$: Luca gibt als Oberfläche $8\pi cm^2$ an. **Korrigiere**.`, l: R`$O=8\pi+2\pi=10\pi cm^2$`, w: R`$8\pi cm^2$ ist nur der Mantel.`, p: '2*pi*1*4+2*pi*1**2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Das Netz gehört zu einem Zylinder mit $r=2 cm$. **Berechne** $x$. Lass $\pi$ stehen.`, l: R`$x=4\pi cm$`, w: R`$x=2\pi r$`, p: '2*pi*2', min: 1, bild: netzZylinder({ 'AB': '$x$' }) },
      { a: R`Mantel oder Oberfläche: Eine Litfaßsäule wird ringsum beklebt. Welche Fläche braucht man?`, l: 'Mantelfläche', min: .5 },
      { a: R`Die Höhe eines Zylinders wird verdoppelt, der Radius bleibt gleich. Verdoppelt sich die Oberfläche?`, l: 'Nein, nur der Mantel verdoppelt sich, die Kreise bleiben gleich.', min: 1, afb: 2 },
      { a: R`Ein Zylinder hat $r=5 cm$ und $h=10 cm$. **Berechne** die Mantelfläche. Lass $\pi$ stehen.`, l: R`$100\pi cm^2$`, w: R`$2\pi\cdot 5\cdot 10$`, p: '2*pi*5*10', min: .5 },
    ],
  ] },
  { id: 'rueckwaerts', name: 'Größen rückwärts berechnen', saetze: [
    [
      { a: R`Ein Prisma hat $V=72 cm^3$ und $G=9 cm^2$. **Berechne** die Höhe.`, l: R`$h=8 cm$`, w: R`$h=V:G$`, p: '72/9', min: .5 },
      { a: R`**Stelle** $V=\pi r^2h$ nach $h$ **um**.`, l: R`$h=\frac{V}{\pi r^2}$`, p: "'h=\\\\frac{V}{\\\\pi r^2}'", min: 1 },
      { a: R`Ein Zylinder hat $V=36\pi cm^3$ und $h=4 cm$. **Berechne** den Radius.`, l: R`$r=3 cm$`, w: R`$r^2=36:4=9$`, p: 'sqrt(36*pi/(pi*4))', min: 1, afb: 2 },
      { a: R`Ein Würfel hat das Volumen $64 cm^3$. Wie lang ist eine Kante?`, l: R`$4 cm$`, w: R`$4\cdot 4\cdot 4=64$`, p: '64**B(1,3)', min: .5 },
    ],
    [
      { a: R`Ein Zylinder hat $r=5 cm$ und $V=100\pi cm^3$. **Berechne** die Höhe.`, l: R`$h=4 cm$`, w: R`$100\pi:25\pi$`, p: '100*pi/(pi*5**2)', min: 1 },
      { a: R`Ein Prisma hat die Mantelfläche $80 cm^2$ und die Höhe $5 cm$. **Berechne** den Umfang der Grundfläche.`, l: R`$16 cm$`, w: R`$u=M:h$`, p: '80/5', min: .5 },
      { a: R`Ein Prisma hat $O=100 cm^2$ und $G=20 cm^2$. **Berechne** die Mantelfläche.`, l: R`$60 cm^2$`, w: R`$100-2\cdot 20$`, p: '100-2*20', min: 1, afb: 2 },
      { a: R`**Stelle** $V=G\cdot h$ nach $G$ **um**.`, l: R`$G=\frac{V}{h}$`, p: "'G=\\\\frac{V}{h}'", min: .5 },
    ],
    [
      { a: R`Der Quader hat das Volumen $60 cm^3$. **Berechne** $x$.`, l: R`$x=4 cm$`, w: R`$60:(5\cdot 3)$`, p: '60/(5*3)', min: 1, bild: quader(5, 4, { AB: '$5 cm$', BC: '$3 cm$', AE: '$x$' }) },
      { a: R`Ein Zylinder hat $M=30\pi cm^2$ und $h=5 cm$. **Berechne** den Radius.`, l: R`$r=3 cm$`, w: R`$2\pi r=6\pi$`, p: '30*pi/(2*pi*5)', min: 1.5, afb: 2 },
      { a: R`In ein Becken mit $2 m^2$ Grundfläche fließen $600 l$ Wasser. Wie hoch steht es?`, l: R`$0,3 m=30 cm$`, w: R`$600 l=0,6 m^3$`, p: '600/1000/2', min: 1.5 },
    ],
  ] },
] });
})();

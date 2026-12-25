/* Mathe 10 – Körper: Pyramide, Kegel, Kugel. Datenformat: README.md */
'use strict';
(() => {
// Ellipse als Streckenzug: vorn (unten) durchgezogen, hinten gestrichelt; alles: auch hinten durchgezogen
const ellipse = (b, k, [x, y], rx, ry, alles) => {
  const n = 24;
  for (let i = 0; i < n; i++) b.punkte[k + i] = [x + rx * Math.cos(2 * Math.PI * i / n), y + ry * Math.sin(2 * Math.PI * i / n)];
  for (let i = 0; i < n; i++) (i < n / 2 && !alles ? b.verdeckt : b.linien).push([k + i, k + (i + 1) % n]);
  return b;
};
// Höhen stehen als Maßlinie UV neben dem Körper
const pyramide = (texte, mehr) => ({
  punkte: { A: [0, 0], B: [4, 0], C: [5.6, 1.3], D: [1.6, 1.3], M: [2.8, .65], S: [2.8, 4.8], N: [4.8, .65], U: [7.1, .65], V: [7.1, 4.8], I: [3.42, .95], J: [3.42, 1.15] },
  linien: ['AB', 'BC', 'SA', 'SB', 'SC', 'UV'], verdeckt: ['AD', 'DC', 'SD', 'SM'], texte, ...mehr, hoch: 5.2,
});
const kegel = (r, h, texte, mass) => ellipse({ punkte: { M: [0, 0], R: [r, 0], S: [0, h], L: [-r, 0], U: [-r - .8, 0], V: [-r - .8, h] }, linien: ['SL', 'SR', ...mass], verdeckt: ['MS', 'MR'], texte, hoch: 5 }, 'e', [0, 0], r, r * .3);
const kugel = (texte) => ellipse({ punkte: { M: [0, 0], R: [1, 0], L: [-1, 0], U: [-1, -1.25], V: [1, -1.25] }, kreise: [['M', 1]], linien: ['UV'], verdeckt: [], dots: 'M', texte, hoch: 5 }, 'e', [0, 0], 1, .28);
const silo = () => {
  const b = { punkte: { L: [-3, 0], R: [3, 0], P: [-3, 5], Q: [3, 5], S: [0, 7], M: [0, 0], T: [0, 5], U: [4, 5], V: [4, 7], W: [4, 0] }, linien: ['LP', 'RQ', 'SP', 'SQ', 'UV', 'WU'], verdeckt: ['MR', 'TS'], texte: { 'MR<': '$3 m$', WU: '$5 m$', UV: '$2 m$' }, hoch: 6 };
  ellipse(b, 'e', [0, 0], 3, 1.1); return ellipse(b, 'f', [0, 5], 3, 1.1);
};
const haus = {
  punkte: { A: [0, 0], B: [4, 0], C: [5.6, 1.3], D: [1.6, 1.3], E: [0, 3], F: [4, 3], G: [5.6, 4.3], H: [1.6, 4.3], M: [2.8, 3.65], S: [2.8, 6.2] },
  linien: ['AB', 'BC', 'AE', 'BF', 'CG', 'EF', 'FG', 'SE', 'SF', 'SG'], verdeckt: ['AD', 'DC', 'DH', 'EH', 'HG', 'SH', 'SM'], texte: { AB: '$6 m$', BC: '$6 m$', AE: '$5 m$' }, hoch: 6,
};

WARMUP.thema('m10-koerper', { unterthemen: [
  { id: 'pyramide-v', name: 'Pyramide: Volumen', saetze: [
    [
      { a: R`**Gib** die Formel für das Volumen einer Pyramide **an**.`, l: R`$V=\frac{1}{3}\cdot G\cdot h$`, p: 'G*h/3', min: .5 },
      { a: R`Die Pyramide hat eine quadratische Grundfläche. **Berechne** ihr Volumen.`, l: R`$V=60 cm^3$`, w: R`$\frac{1}{3}\cdot 36\cdot 5$`, p: '6**2*5/3', min: 1.5, bild: pyramide({ AB: '$6 cm$', BC: '$6 cm$', UV: '$5 cm$' }) },
      { a: R`Ein Prisma hat das Volumen $90 cm^3$. Welches Volumen hat eine Pyramide mit gleicher Grundfläche und Höhe?`, l: R`$30 cm^3$`, w: R`$90:3$`, p: '90/3', min: .5 },
      { a: R`Pyramide mit $G=12 cm^2$ und $h=5 cm$: Ali rechnet $V=60 cm^3$. **Korrigiere**.`, l: R`$V=20 cm^3$`, w: R`Der Faktor $\frac{1}{3}$ fehlt.`, p: '12*5/3', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** das Volumen einer Pyramide mit $G=21 cm^2$ und $h=4 cm$.`, l: R`$28 cm^3$`, w: R`$21:3=7$, $7\cdot 4=28$`, p: '21*4/3', min: 1 },
      { a: R`Was ist die Höhe einer Pyramide?`, l: 'der Abstand der Spitze von der Grundfläche (senkrecht gemessen)', min: .5 },
      { a: R`Die Höhe einer Pyramide wird verdoppelt, die Grundfläche bleibt gleich. Wie ändert sich das Volumen?`, l: 'Es verdoppelt sich.', min: .5 },
      { a: R`Eine Pyramide hat $V=50 cm^3$ und $G=30 cm^2$. **Berechne** ihre Höhe.`, l: R`$h=5 cm$`, w: R`$50\cdot 3=150$, $150:30=5$`, p: '50*3/30', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie viele gleich große Pyramiden füllen ein Prisma mit gleicher Grundfläche und Höhe?`, l: R`$3$`, min: .5 },
      { a: R`Eine Pyramide hat als Grundfläche ein Rechteck mit $3 cm$ und $4 cm$ und die Höhe $10 cm$. **Berechne** das Volumen.`, l: R`$40 cm^3$`, w: R`$\frac{1}{3}\cdot 12\cdot 10$`, p: '3*4*10/3', min: 1 },
      { a: R`Bei einer quadratischen Pyramide wird die Grundkante verdoppelt, die Höhe bleibt gleich. Wie wächst das Volumen?`, wahl: [R`auf das $2$-Fache`, R`auf das $4$-Fache`, R`auf das $8$-Fache`], l: R`B: auf das $4$-Fache`, w: R`$(2a)^2=4a^2$`, p: '2**2', min: 1, afb: 2 },
      { a: R`In einem Würfel mit der Kante $6 cm$ steht eine Pyramide mit derselben Grundfläche und Höhe. **Berechne** ihr Volumen.`, l: R`$72 cm^3$`, w: R`$216:3$`, p: '6**3/3', min: 1 },
    ],
  ] },
  { id: 'pyramide-o', name: 'Pyramide: Oberfläche', saetze: [
    [
      { a: R`Aus welchen zwei Teilen besteht die Oberfläche einer Pyramide?`, l: R`Grundfläche und Mantel: $O=G+M$`, min: .5 },
      { a: R`Welche Form haben die vier Seitenflächen einer geraden quadratischen Pyramide?`, l: 'gleichschenklige Dreiecke', min: .5 },
      { a: R`Quadratische Pyramide mit Grundkante $6 cm$ und Seitenflächenhöhe $5 cm$: **Berechne** den Mantel.`, l: R`$M=60 cm^2$`, w: R`$4\cdot\frac{1}{2}\cdot 6\cdot 5$`, p: '4*6*5/2', min: 1 },
      { a: R`Eine quadratische Pyramide hat die Grundkante $5 cm$ und den Mantel $40 cm^2$. **Berechne** die Oberfläche.`, l: R`$O=65 cm^2$`, w: R`$25+40$`, p: '5**2+40', min: 1 },
    ],
    [
      { a: R`Die quadratische Pyramide ist $4 cm$ hoch. **Berechne** die rot gezeichnete Höhe $x$ der Seitenfläche.`, l: R`$x=5 cm$`, w: R`$x^2=4^2+3^2$, halbe Grundkante $3 cm$`, p: 'sqrt(4**2+(6/2)**2)', min: 1.5, afb: 2, bild: pyramide({ AB: '$6 cm$', UV: '$4 cm$', 'IJ<': '$x$' }, { rot: ['SN'] }) },
      { a: R`Was ist in einer geraden quadratischen Pyramide länger: die Körperhöhe oder die Höhe einer Seitenfläche?`, l: 'die Höhe der Seitenfläche', w: 'Sie ist Hypotenuse, die Körperhöhe Kathete.', min: .5 },
      { a: R`Eine Seitenfläche hat die Grundseite $10 cm$ und die Höhe $8 cm$. **Berechne** ihren Flächeninhalt.`, l: R`$40 cm^2$`, w: R`$\frac{1}{2}\cdot 10\cdot 8$`, p: '10*8/2', min: .5 },
      { a: R`Wie viele Kanten hat eine quadratische Pyramide?`, l: R`$8$`, w: R`$4$ Grundkanten und $4$ Seitenkanten`, p: '4+4', min: .5 },
    ],
    [
      { a: R`Aus wie vielen Flächen besteht das Netz einer quadratischen Pyramide?`, l: R`$5$`, w: R`$1$ Quadrat und $4$ Dreiecke`, p: '1+4', min: .5 },
      { a: R`Quadratische Pyramide, Grundkante $a$, Seitenflächenhöhe $h_s$: Zoe schreibt $O=a^2+4\cdot a\cdot h_s$. **Korrigiere**.`, l: R`$O=a^2+2\cdot a\cdot h_s$`, w: R`$4\cdot\frac{1}{2}=2$`, p: "r'a^2+2\\cdot a\\cdot h_s'", min: 1, afb: 2 },
      { a: R`Alle vier Flächen eines Tetraeders sind je $5 cm^2$ groß. **Gib** die Oberfläche **an**.`, l: R`$20 cm^2$`, p: '4*5', min: .5 },
      { a: R`Ein Turmdach ist eine quadratische Pyramide: Grundkante $8 m$, Höhe der Dachflächen $5 m$. Wie viel Quadratmeter werden gedeckt?`, l: R`$80 m^2$`, w: R`nur der Mantel: $4\cdot\frac{1}{2}\cdot 8\cdot 5$`, p: '4*8*5/2', min: 1.5 },
    ],
  ] },
  { id: 'kegel', name: 'Kegel', saetze: [
    [
      { a: R`**Gib** die Formel für das Volumen eines Kegels **an**.`, l: R`$V=\frac{1}{3}\pi r^2\cdot h$`, p: 'pi*r**2*h/3', min: .5 },
      { a: R`**Berechne** das Volumen. Lass $\pi$ stehen.`, l: R`$V=12\pi cm^3$`, w: R`$\frac{1}{3}\pi\cdot 9\cdot 4$`, p: 'pi*3**2*4/3', min: 1.5, bild: kegel(3, 4, { 'MR<': '$3 cm$', UV: '$4 cm$' }, ['UV']) },
      { a: R`Ein Kegel hat den Radius $3 cm$ und die Mantellinie $5 cm$. **Berechne** den Mantel. Lass $\pi$ stehen.`, l: R`$M=15\pi cm^2$`, w: R`$M=\pi\cdot r\cdot s$`, p: 'pi*3*5', min: 1 },
      { a: R`Welcher Körper hat bei gleichem Radius und gleicher Höhe das dreifache Volumen eines Kegels?`, l: 'der Zylinder', min: .5 },
    ],
    [
      { a: R`Welche der Strecken $x$, $y$, $z$ ist die Mantellinie?`, l: R`$z$`, w: R`$x$ ist der Radius, $y$ die Höhe.`, min: .5, bild: kegel(3, 4.4, { 'MR<': '$x$', MS: '$y$', SR: '$z$' }, []) },
      { a: R`**Ergänze** für Radius $r$, Höhe $h$ und Mantellinie $s$ eines Kegels: $s^2=\ldots$`, l: R`$r^2+h^2$`, w: 'Pythagoras', p: 'r**2+h**2', min: .5 },
      { a: R`Kegel mit $r=2 cm$ und $s=6 cm$: **Berechne** die Oberfläche. Lass $\pi$ stehen.`, l: R`$O=16\pi cm^2$`, w: R`$\pi\cdot 2^2+\pi\cdot 2\cdot 6=4\pi+12\pi$`, p: 'pi*2**2+pi*2*6', min: 1.5, afb: 2 },
      { a: R`Ein Zylinder hat das Volumen $45\pi cm^3$. **Gib** das Volumen des Kegels mit gleichem Radius und gleicher Höhe **an**.`, l: R`$15\pi cm^3$`, w: R`$45:3$`, p: '45*pi/3', min: .5 },
    ],
    [
      { a: R`Welche Form hat der abgewickelte Mantel eines Kegels?`, wahl: ['Dreieck', 'Kreisausschnitt', 'Halbkreisring'], l: 'B: Kreisausschnitt', min: .5 },
      { a: R`**Berechne** das Volumen eines Kegels mit $r=5 cm$ und $h=6 cm$. Lass $\pi$ stehen.`, l: R`$50\pi cm^3$`, w: R`$\frac{1}{3}\pi\cdot 25\cdot 6$`, p: 'pi*5**2*6/3', min: 1 },
      { a: R`Ein Kegel hat den Radius $6 cm$ und die Mantellinie $10 cm$. **Berechne** seine Höhe.`, l: R`$h=8 cm$`, w: R`$100-36=64$`, p: 'sqrt(10**2-6**2)', min: 1 },
      { a: R`Der Radius eines Kegels wird verdoppelt, die Höhe bleibt gleich. Auf das Wievielfache wächst das Volumen?`, l: R`auf das $4$-Fache`, w: R`$(2r)^2=4r^2$`, p: '2**2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'kugel', name: 'Kugel', saetze: [
    [
      { a: R`**Gib** die Formel für das Volumen einer Kugel **an**.`, l: R`$V=\frac{4}{3}\pi r^3$`, p: '4*pi*r**3/3', min: .5 },
      { a: R`**Berechne** das Volumen einer Kugel mit $r=3 cm$. Lass $\pi$ stehen.`, l: R`$36\pi cm^3$`, w: R`$\frac{4}{3}\pi\cdot 27$`, p: '4*pi*3**3/3', min: 1 },
      { a: R`**Berechne** die Oberfläche einer Kugel mit $r=5 cm$. Lass $\pi$ stehen.`, l: R`$100\pi cm^2$`, w: R`$4\pi\cdot 25$`, p: '4*pi*5**2', min: 1 },
      { a: R`Der Radius einer Kugel wird verdoppelt. Auf das Wievielfache wächst ihre Oberfläche?`, l: R`auf das $4$-Fache`, w: R`$(2r)^2=4r^2$`, p: '2**2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Oberfläche der Kugel. Lass $\pi$ stehen.`, l: R`$O=64\pi cm^2$`, w: R`$r=4 cm$, $4\pi\cdot 16$`, p: '4*pi*(8/2)**2', min: 1.5, afb: 2, bild: kugel({ UV: '$8 cm$' }) },
      { a: R`Wie viele Kreisflächen mit dem Radius $r$ sind so groß wie die Oberfläche einer Kugel mit dem Radius $r$?`, l: R`$4$`, w: R`$O=4\cdot\pi r^2$`, p: '4', min: .5 },
      { a: R`**Berechne** das Volumen einer Halbkugel mit $r=3 cm$. Lass $\pi$ stehen.`, l: R`$18\pi cm^3$`, w: R`$\frac{1}{2}\cdot 36\pi$`, p: '4*pi*3**3/3/2', min: 1 },
      { a: R`Eine Kugel hat den Durchmesser $11 cm$. **Gib** den Radius **an**.`, l: R`$5,5 cm$`, p: '11/2', min: .5 },
    ],
    [
      { a: R`Welche Formel gehört zum Volumen einer Kugel: $4\pi r^2$ oder $\frac{4}{3}\pi r^3$?`, l: R`$\frac{4}{3}\pi r^3$`, w: R`Volumen: Länge hoch $3$`, p: '4*pi*r**3/3', min: .5 },
      { a: R`Eine Kugel hat die Oberfläche $36\pi cm^2$. **Bestimme** ihren Radius.`, l: R`$r=3 cm$`, w: R`$4r^2=36$, $r^2=9$`, p: 'sqrt(36/4)', min: 1 },
      { a: R`Der Radius einer Kugel wird verdreifacht. Auf das Wievielfache wächst ihr Volumen?`, l: R`auf das $27$-Fache`, w: R`$3^3$`, p: '3**3', min: .5 },
      { a: R`Eine massive Halbkugel hat den Radius $1 cm$. **Berechne** ihre Oberfläche. Lass $\pi$ stehen.`, l: R`$3\pi cm^2$`, w: R`halbe Kugel $2\pi$, Schnittkreis $\pi$`, p: '4*pi*1**2/2+pi*1**2', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'zusammen', name: 'Cavalieri, zusammengesetzte Körper', saetze: [
    [
      { a: R`Zwei Körper haben in jeder Höhe gleich große Querschnittsflächen. Was folgt nach Cavalieri?`, l: 'Sie haben das gleiche Volumen.', min: .5 },
      { a: R`**Berechne** das Volumen eines schiefen Prismas mit $G=8 cm^2$ und $h=5 cm$.`, l: R`$40 cm^3$`, w: 'wie beim geraden Prisma', p: '8*5', min: .5 },
      { a: R`Ein Silo besteht aus Zylinder und Kegel. **Berechne** das Volumen. Lass $\pi$ stehen.`, l: R`$V=51\pi m^3$`, w: R`$9\pi\cdot 5+\frac{1}{3}\cdot 9\pi\cdot 2=45\pi+6\pi$`, p: 'pi*3**2*5+pi*3**2*2/3', min: 1.5, afb: 2, bild: silo() },
      { a: R`Ein gerader Münzstapel wird schräg verschoben. Ändert sich sein Volumen?`, l: 'Nein, die Querschnitte bleiben gleich.', min: .5 },
    ],
    [
      { a: R`Auf dem Quader sitzt eine $4 m$ hohe Pyramide. **Berechne** das Gesamtvolumen.`, l: R`$V=228 m^3$`, w: R`$36\cdot 5+\frac{1}{3}\cdot 36\cdot 4=180+48$`, p: '6*6*5+6*6*4/3', min: 1.5, bild: haus },
      { a: R`Aus einem Zylinder mit $V=60 cm^3$ wird ein Kegel mit gleicher Grundfläche und Höhe gebohrt. Wie viel bleibt übrig?`, l: R`$40 cm^3$`, w: R`$60-60:3$`, p: '60-60/3', min: 1 },
      { a: R`Haben zwei Körper mit gleicher Grundfläche und gleicher Höhe immer das gleiche Volumen?`, l: 'Nein, z. B. Prisma und Pyramide.', w: 'Die Querschnitte müssen in jeder Höhe gleich groß sein.', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine schiefe Pyramide hat $G=9 cm^2$ und $h=8 cm$. **Berechne** das Volumen.`, l: R`$24 cm^3$`, w: R`$\frac{1}{3}\cdot 9\cdot 8$`, p: '9*8/3', min: .5 },
      { a: R`Eine Pyramide steht passend auf einem Würfel. Zählt die gemeinsame Quadratfläche zur Oberfläche des Körpers?`, l: 'Nein, sie liegt im Inneren.', min: .5 },
      { a: R`Auf einem Zylinder mit $r=3 cm$ und $h=4 cm$ sitzt eine Halbkugel mit gleichem Radius. **Berechne** das Volumen. Lass $\pi$ stehen.`, l: R`$54\pi cm^3$`, w: R`$9\pi\cdot 4+\frac{2}{3}\pi\cdot 27=36\pi+18\pi$`, p: 'pi*3**2*4+2*pi*3**3/3', min: 1.5, afb: 2 },
      { a: R`**Berechne** das Volumen eines Zylinders mit $r=2 cm$ und $h=5 cm$. Lass $\pi$ stehen.`, l: R`$20\pi cm^3$`, w: R`$\pi\cdot 4\cdot 5$`, p: 'pi*2**2*5', min: 1 },
    ],
  ] },
] });
})();

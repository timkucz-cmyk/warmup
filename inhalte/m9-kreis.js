/* Mathe 9 – Kreis. Datenformat: README.md */
'use strict';
(() => {
// Kreis mit eingezeichnetem Radius MR oder Durchmesser LR
const kreis = (r, linie, text) => ({ punkte: { M: [0, 0], R: [r, 0], L: [-r, 0] }, kreise: [['M', r]], dots: 'M', linien: [linie], texte: { [linie]: text } });
// Punkte eines Bogens um den Ursprung oder um [mx, my], Winkel in Grad
const bogen = (b, k, r, von, bis, mx = 0, my = 0) => {
  const namen = [], n = 36;
  for (let i = 0; i <= n; i++) { const w = (von + (bis - von) * i / n) * Math.PI / 180; b.punkte[k + i] = [mx + r * Math.cos(w), my + r * Math.sin(w)]; namen.push(k + i); }
  return namen;
};
// Kreisausschnitt mit Mittelpunkt M, Winkel w, Radius unten beschriftet
const ausschnitt = (w, radius, winkel) => {
  const b = { punkte: { M: [0, 0], A: [4, 0], E: [4 * Math.cos(w * Math.PI / 180), 4 * Math.sin(w * Math.PI / 180)] }, dots: 'M', texte: { MA: radius }, winkel: { AME: winkel } };
  b.flaeche = ['M', ...bogen(b, 'b', 4, 0, w)]; return b;
};
// Zwei Kreise um M
const ring = (r, s, texte) => ({ punkte: { M: [0, 0], R: [r * Math.cos(2.5), r * Math.sin(2.5)], S: [s, 0] }, kreise: [['M', r], ['M', s]], dots: 'M', linien: ['MR', 'MS'], texte, hoch: 5.4 });
// Rechteck mit aufgesetztem Halbkreis
const fenster = (b, h, texte) => {
  const z = { punkte: { A: [0, 0], B: [b, 0], C: [b, h], D: [0, h] }, verdeckt: ['DC'], texte, hoch: 5.2 };
  z.flaeche = ['A', 'B', ...bogen(z, 'b', b / 2, 0, 180, b / 2, h)]; return z;
};
// Quadrat mit einbeschriebenem Kreis
const imQuadrat = (text) => ({ punkte: { A: [0, 0], B: [4, 0], C: [4, 4], D: [0, 4], M: [2, 2] }, kreise: [['M', 2]], linien: ['AB', 'BC', 'CD', 'DA'], dots: 'M', texte: { AB: text } });

WARMUP.thema('m9-kreis', { unterthemen: [
  { id: 'umfang', name: 'Umfang', saetze: [
    [
      { a: R`**Gib** eine Formel für den Umfang eines Kreises **an**.`, l: R`$u=2\cdot\pi\cdot r$ (oder $u=\pi\cdot d$)`, p: '2*pi*r', min: .5 },
      { a: R`**Berechne** den Umfang. Lass $\pi$ stehen.`, l: R`$8\pi cm$`, w: R`$2\cdot\pi\cdot 4$`, p: '2*pi*4', min: .5, bild: kreis(2, 'MR', '$4 cm$') },
      { a: R`Ein Rad hat den Durchmesser $70 cm$. **Überschlage** mit $\pi\approx 3$, wie weit es bei einer Umdrehung rollt.`, l: R`$\approx 210 cm$`, w: R`$3\cdot 70$`, p: '3*70', min: 1 },
      { a: R`Der Radius eines Kreises wird verdoppelt. Wie ändert sich der Umfang?`, l: 'Er verdoppelt sich.', w: R`$2\pi\cdot 2r=2\cdot 2\pi r$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Verhältnis gibt die Zahl $\pi$ an?`, l: R`Umfang zu Durchmesser: $\pi=\frac{u}{d}$`, min: .5 },
      { a: R`**Berechne** den Umfang. Lass $\pi$ stehen.`, l: R`$12\pi cm$`, w: R`$\pi\cdot d$`, p: 'pi*12', min: .5, bild: kreis(2, 'LR', '$12 cm$') },
      { a: R`Ein Kreis hat den Radius $5 m$. **Überschlage** den Umfang mit $\pi\approx 3$.`, l: R`$\approx 30 m$`, w: R`$2\cdot 3\cdot 5$`, p: '2*3*5', min: .5 },
      { a: R`Ein Kreis hat den Durchmesser $6 cm$. Ole rechnet $u=2\cdot\pi\cdot 6 cm$. **Korrigiere**.`, l: R`$u=\pi\cdot 6 cm=6\pi cm$`, w: R`$6 cm$ ist der Durchmesser, nicht der Radius.`, p: 'pi*6', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** $\pi$ auf zwei Nachkommastellen gerundet **an**.`, l: R`$\pi\approx 3,14$`, p: 'pi', min: .5 },
      { a: R`Welcher Wert passt zum Umfang eines Kreises mit $d=10 cm$?`, wahl: [R`$\approx 31 cm$`, R`$\approx 63 cm$`, R`$\approx 79 cm$`], l: R`A: $\approx 31 cm$`, w: R`$\pi\cdot 10\approx 31,4$`, p: 'pi*10', min: 1 },
      { a: R`Wie lang ist ein Halbkreisbogen mit dem Radius $3 cm$? Lass $\pi$ stehen.`, l: R`$3\pi cm$`, w: R`$\frac{1}{2}\cdot 2\pi\cdot 3$`, p: '2*pi*3/2', min: 1 },
      { a: R`Ist $\pi$ eine rationale Zahl?`, l: 'Nein, unendlich viele Nachkommastellen ohne Periode', min: .5 },
    ],
  ] },
  { id: 'flaeche', name: 'Flächeninhalt', saetze: [
    [
      { a: R`**Gib** die Formel für den Flächeninhalt eines Kreises **an**.`, l: R`$A=\pi\cdot r^2$`, p: 'pi*r**2', min: .5 },
      { a: R`**Berechne** den Flächeninhalt. Lass $\pi$ stehen.`, l: R`$25\pi cm^2$`, w: R`$\pi\cdot 5^2$`, p: 'pi*5**2', min: .5, bild: kreis(2, 'MR', '$5 cm$') },
      { a: R`Ein Kreis hat den Durchmesser $8 cm$. **Berechne** den Flächeninhalt. Lass $\pi$ stehen.`, l: R`$16\pi cm^2$`, w: R`$r=4 cm$`, p: 'pi*(8/2)**2', min: 1 },
      { a: R`Der Radius eines Kreises wird verdoppelt. Wie ändert sich der Flächeninhalt?`, l: 'Er vervierfacht sich.', w: R`$\pi(2r)^2=4\pi r^2$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Ein runder Tisch hat den Radius $1 m$. Wie groß ist die Tischplatte ungefähr ($\pi\approx 3$)?`, l: R`$\approx 3 m^2$`, p: '3*1**2', min: .5 },
      { a: R`Welche Formel gehört zur Fläche, welche zum Umfang: $2\pi r$ und $\pi r^2$?`, l: R`Umfang $2\pi r$, Fläche $\pi r^2$`, w: R`$r^2$ passt zu $cm^2$.`, min: .5 },
      { a: R`Ein Kreis hat den Radius $3 cm$. Tara rechnet $A=\pi\cdot 3\cdot 2=6\pi cm^2$. **Korrigiere**.`, l: R`$A=\pi\cdot 3^2=9\pi cm^2$`, p: 'pi*3**2', min: 1, afb: 2 },
      { a: R`**Berechne** den Flächeninhalt eines Halbkreises mit $r=6 cm$. Lass $\pi$ stehen.`, l: R`$18\pi cm^2$`, w: R`$36\pi:2$`, p: 'pi*6**2/2', min: 1 },
    ],
    [
      { a: R`Ein Kreis hat den Radius $10 cm$. **Berechne** Umfang und Flächeninhalt. Lass $\pi$ stehen.`, l: R`$u=20\pi cm$, $A=100\pi cm^2$`, p: '(2*pi*10,pi*10**2)', min: 1 },
      { a: R`Ein Kreis hat den Radius $0,5 m$. **Berechne** den Flächeninhalt. Lass $\pi$ stehen.`, l: R`$0,25\pi m^2$`, p: 'pi*0.5**2', min: .5 },
      { a: R`Eine Pizza hat $20 cm$ Durchmesser, eine andere $40 cm$. Wie viele kleine Pizzen haben zusammen die Fläche der großen?`, l: R`$4$`, w: R`$400\pi:100\pi$`, p: '(40/2)**2/(20/2)**2', min: 1.5, afb: 2 },
      { a: R`**Überschlage** mit $\pi\approx 3$ den Flächeninhalt eines Kreises mit $r=4 cm$.`, l: R`$\approx 48 cm^2$`, w: R`$3\cdot 16$`, p: '3*4**2', min: .5 },
    ],
  ] },
  { id: 'rueckwaerts', name: 'Radius berechnen', saetze: [
    [
      { a: R`Ein Kreis hat den Umfang $14\pi cm$. **Berechne** den Radius.`, l: R`$r=7 cm$`, w: R`$2\pi r=14\pi$`, p: '14*pi/(2*pi)', min: .5 },
      { a: R`Ein Kreis hat den Flächeninhalt $36\pi cm^2$. **Berechne** den Radius.`, l: R`$r=6 cm$`, w: R`$r^2=36$`, p: 'sqrt(36*pi/pi)', min: .5 },
      { a: R`**Stelle** $u=2\pi r$ nach $r$ **um**.`, l: R`$r=\frac{u}{2\pi}$`, p: 'u/(2*pi)', min: 1 },
      { a: R`Ein Kreis hat den Umfang $10\pi cm$. **Berechne** seinen Flächeninhalt.`, l: R`$25\pi cm^2$`, w: R`$r=5 cm$`, p: 'pi*(10*pi/(2*pi))**2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Ein Baumstamm hat den Umfang $150 cm$. **Überschlage** den Durchmesser mit $\pi\approx 3$.`, l: R`$\approx 50 cm$`, w: R`$d=u:\pi$`, p: '150/3', min: 1 },
      { a: R`**Stelle** $A=\pi r^2$ nach $r$ **um**.`, l: R`$r=\sqrt{\frac{A}{\pi}}$`, p: "'r=\\\\sqrt{\\\\frac{A}{\\\\pi}}'", min: 1 },
      { a: R`Ein Kreis hat den Flächeninhalt $49\pi cm^2$. Ben sagt: „Der Radius ist $24,5 cm$.“ **Korrigiere**.`, l: R`$r=\sqrt{49} cm=7 cm$`, w: 'Wurzel ziehen, nicht halbieren', p: 'sqrt(49)', min: 1, afb: 2 },
      { a: R`Ein Kreis hat den Umfang $9\pi cm$. **Gib** den Durchmesser **an**.`, l: R`$d=9 cm$`, w: R`$u=\pi\cdot d$`, p: '9*pi/pi', min: .5 },
    ],
    [
      { a: R`Wie groß ist der Radius $r$ des Kreises?`, l: R`$r=4 cm$`, w: R`Durchmesser gleich Quadratseite`, p: '8/2', min: .5, bild: imQuadrat('$8 cm$') },
      { a: R`Ein Kreis hat den Flächeninhalt $5\pi cm^2$. **Gib** den Radius als Wurzel **an**.`, l: R`$r=\sqrt{5} cm$`, p: 'sqrt(5)', min: .5 },
      { a: R`Ein runder Teich hat etwa $27 m^2$ Fläche. **Überschlage** den Radius mit $\pi\approx 3$.`, l: R`$\approx 3 m$`, w: R`$r^2\approx 27:3=9$`, p: 'sqrt(27/3)', min: 1, afb: 2 },
      { a: R`Ein Kreis hat den Umfang $\pi cm$. **Berechne** den Radius.`, l: R`$0,5 cm$`, w: R`$d=1 cm$`, p: 'pi/(2*pi)', min: 1 },
    ],
  ] },
  { id: 'ausschnitt', name: 'Kreisbogen und Ausschnitt', saetze: [
    [
      { a: R`Welcher Anteil des Vollkreises gehört zum Mittelpunktswinkel $60°$?`, l: R`$\frac{1}{6}$`, w: R`$\frac{60°}{360°}$`, p: 'B(60,360)', min: .5 },
      { a: R`**Berechne** den Flächeninhalt des Ausschnitts. Lass $\pi$ stehen.`, l: R`$4\pi cm^2$`, w: R`$\frac{1}{4}\cdot 16\pi$`, p: 'pi*4**2*B(90,360)', min: 1, bild: ausschnitt(90, '$4 cm$', '$90°$') },
      { a: R`Ein Kreis hat den Umfang $24\pi cm$. Wie lang ist der Bogen zum Winkel $60°$?`, l: R`$4\pi cm$`, w: R`$24\pi:6$`, p: '24*pi*B(60,360)', min: 1 },
      { a: R`Der Mittelpunktswinkel wird verdoppelt, der Radius bleibt gleich. Wie ändert sich die Bogenlänge?`, l: 'Sie verdoppelt sich.', w: 'Winkel und Bogenlänge sind proportional.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Länge des Bogens. Lass $\pi$ stehen.`, l: R`$2\pi cm$`, w: R`$\frac{1}{6}\cdot 12\pi$`, p: '2*pi*6*B(60,360)', min: 1, bild: ausschnitt(60, '$6 cm$', '$60°$') },
      { a: R`**Gib** die Formel für die Bogenlänge $b$ zum Winkel $\alpha$ **an**.`, l: R`$b=\frac{\alpha}{360°}\cdot 2\pi r$`, p: 'alpha/360*2*pi*r', min: .5 },
      { a: R`Ein Kreis hat den Flächeninhalt $30 cm^2$. Wie groß ist ein Ausschnitt mit dem Winkel $120°$?`, l: R`$10 cm^2$`, w: R`$\frac{1}{3}\cdot 30$`, p: '30*B(120,360)', min: 1 },
      { a: R`Ein Ausschnitt ist $\frac{3}{8}$ des Kreises. **Berechne** den Mittelpunktswinkel.`, l: R`$135°$`, w: R`$3\cdot 45°$`, p: '360*B(3,8)', min: 1 },
    ],
    [
      { a: R`Eine Pizza wird in 12 gleiche Stücke geschnitten. Wie groß ist der Winkel an der Spitze?`, l: R`$30°$`, w: R`$360°:12$`, p: '360/12', min: .5 },
      { a: R`Welche Teile begrenzen einen Kreisausschnitt?`, l: 'zwei Radien und ein Kreisbogen', min: .5 },
      { a: R`Ein Viertelkreis hat den Radius $r=2 cm$. Jana sagt: „Sein Umfang ist $\pi cm$.“ **Korrigiere**.`, l: R`$u=(\pi+4) cm$`, w: 'Die beiden Radien gehören dazu.', p: '2*pi*2/4+2*2', min: 1.5, afb: 2 },
      { a: R`Ein Bogen ist $3\pi cm$ lang, der ganze Umfang $12\pi cm$. **Berechne** den Mittelpunktswinkel.`, l: R`$90°$`, w: R`$\frac{3}{12}=\frac{1}{4}$`, p: '360*B(3,12)', min: 1 },
    ],
    [
      { a: R`**Berechne** den Flächeninhalt des Ausschnitts. Lass $\pi$ stehen.`, l: R`$3\pi cm^2$`, w: R`$\frac{1}{3}\cdot 9\pi$`, p: 'pi*3**2*B(120,360)', min: 1, bild: ausschnitt(120, '$3 cm$', '$120°$') },
      { a: R`Die Spitze eines $10 cm$ langen Minutenzeigers bewegt sich 30 Minuten lang. Wie lang ist ihr Weg? Lass $\pi$ stehen.`, l: R`$10\pi cm$`, w: 'halber Umfang', p: '2*pi*10*B(30,60)', min: 1, afb: 2 },
      { a: R`Zu welchem Winkel gehört ein Zehntel des Kreises?`, l: R`$36°$`, p: '360/10', min: .5 },
      { a: R`Welche Rechnung passt zur Fläche eines Ausschnitts mit $r=5 cm$ und $\alpha=72°$?`, wahl: [R`$\frac{72}{360}\cdot 10\pi$`, R`$\frac{72}{180}\cdot 25\pi$`, R`$\frac{72}{360}\cdot 25\pi$`], l: R`C: $\frac{72}{360}\cdot 25\pi$`, w: R`$\frac{1}{5}\cdot 25\pi=5\pi$`, p: 'pi*5**2*B(72,360)', min: 1 },
    ],
  ] },
  { id: 'figuren', name: 'Kreisring und Figuren', saetze: [
    [
      { a: R`**Berechne** den Flächeninhalt des Kreisrings zwischen den Kreisen. Lass $\pi$ stehen.`, l: R`$16\pi cm^2$`, w: R`$25\pi-9\pi$`, p: 'pi*(5**2-3**2)', min: 1, bild: ring(3, 5, { 'MR': '$3 cm$', 'MS': '$5 cm$' }) },
      { a: R`**Beschreibe**, wie man den Flächeninhalt eines Kreisrings berechnet.`, l: 'Fläche des großen Kreises minus Fläche des kleinen Kreises', min: .5 },
      { a: R`Ein Kreisring hat die Radien $6 cm$ und $4 cm$. Malik rechnet $A=\pi\cdot(6-4)^2$. **Korrigiere**.`, l: R`$A=\pi\cdot(6^2-4^2)=20\pi cm^2$`, w: 'erst quadrieren, dann subtrahieren', p: 'pi*(6**2-4**2)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Die Figur besteht aus einem Rechteck und einem Halbkreis. **Gib** den Radius des Halbkreises **an**.`, l: R`$2 m$`, w: R`halbe Breite`, p: '4/2', min: .5, bild: fenster(4, 3, { AB: '$4 m$', BC: '$3 m$' }) },
      { a: R`Ein Rechteck ($4 m$ breit, $3 m$ hoch) trägt oben über die ganze Breite einen Halbkreis. **Berechne** die Gesamtfläche.`, l: R`$(12+2\pi) m^2$`, w: R`$4\cdot 3+\frac{1}{2}\cdot\pi\cdot 2^2$`, p: '4*3+pi*(4/2)**2/2', min: 1.5, afb: 2 },
      { a: R`Zwei Halbkreise mit $r=5 cm$ werden aneinandergesetzt. **Gib** den Flächeninhalt der Figur **an**. Lass $\pi$ stehen.`, l: R`$25\pi cm^2$`, w: 'Es entsteht ein ganzer Kreis.', p: 'pi*5**2', min: 1 },
    ],
    [
      { a: R`Der Kreis passt genau in das Quadrat. **Gib** den Flächeninhalt der Ecken außerhalb des Kreises **an**. Lass $\pi$ stehen.`, l: R`$(100-25\pi) cm^2$`, w: 'Quadrat minus Kreis', p: '10**2-pi*(10/2)**2', min: 1.5, afb: 2, bild: imQuadrat('$10 cm$') },
      { a: R`Der äußere Kreis hat die Fläche $50 cm^2$, der innere $20 cm^2$. Wie groß ist der Kreisring?`, l: R`$30 cm^2$`, p: '50-20', min: .5 },
      { a: R`Eine Laufbahn besteht aus zwei Geraden von je $100 m$ und zwei Halbkreisen, zusammen $200 m$. Wie lang ist eine Runde?`, l: R`$400 m$`, p: '2*100+200', min: .5 },
      { a: R`Welche Figur hat den größeren Flächeninhalt: ein Quadrat mit Seite $4 cm$ oder ein Kreis mit Durchmesser $4 cm$?`, l: 'das Quadrat', w: R`Der Kreis passt ins Quadrat, $4\pi<16$.`, min: 1 },
    ],
  ] },
] });
})();

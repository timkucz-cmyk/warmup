/* Mathe 7 – Winkelbeziehungen. Datenformat: README.md */
'use strict';
(() => {
const g = Math.PI / 180;
// Zwei Geraden schneiden sich in S unter dem Winkel w: BSC = ASD = w, CSA = DSB = 180° - w
const kreuz = (w, winkel) => {
  const [x, y] = [3 * Math.cos(w * g), 3 * Math.sin(w * g)];
  return { punkte: { S: [0, 0], A: [-3.6, 0], B: [3.6, 0], C: [x, y], D: [-x, -y] }, linien: ['AB', 'CD'], winkel, hoch: 4.4 };
};
// Parallelen g (unten) und h (oben), Schnittgerade unter dem Winkel w. Unten P, oben Q.
// BPQ und DQT sind Stufenwinkel (w), BPQ und CQP Wechselwinkel (w)
const parallel = (w, winkel) => {
  const k = 1 / Math.tan(w * g), h = 2.4, m = h * k / 2;
  return { punkte: { P: [0, 0], Q: [h * k, h], A: [m - 4, 0], B: [m + 4, 0], C: [m - 4, h], D: [m + 4, h], S: [-1.3 * k, -1.3], T: [(h + 1.3) * k, h + 1.3] },
    linien: ['AB', 'CD', 'ST'], namen: { B: '$g$', D: '$h$' }, winkel, hoch: 4.8, breit: 8 };
};
// Dreieck mit den Winkeln a bei A und b bei B
const dreieck = (a, b, mehr) => {
  const l = 5 * Math.sin(b * g) / Math.sin((a + b) * g);
  return { punkte: { A: [0, 0], B: [5, 0], C: [l * Math.cos(a * g), l * Math.sin(a * g)] }, flaeche: 'ABC', ecken: 'ABC', ...mehr };
};
// Halbkreis des Thales: Durchmesser AB, C auf dem Kreis, Winkel a bei A
const thales = (a, mehr) => ({ punkte: { A: [-3, 0], B: [3, 0], M: [0, 0], C: [3 * Math.cos(2 * a * g), 3 * Math.sin(2 * a * g)] },
  flaeche: 'ABC', kreise: [['M', 3]], dots: 'M', ecken: 'ABC', namen: { M: '$M$' }, ...mehr });

WARMUP.thema('m7-winkel', { unterthemen: [
  { id: 'neben-scheitel', name: 'Neben- und Scheitelwinkel', saetze: [
    [
      { a: R`**Bestimme** $\alpha$ und $\beta$.`, l: R`$\alpha=130°$; $\beta=50°$`, w: 'Nebenwinkel und Scheitelwinkel', p: '(180-50,50)', min: 1,
        bild: kreuz(50, { BSC: '$50°$', CSA: '$\\alpha$', ASD: '$\\beta$' }) },
      { a: R`Wie groß sind zwei Nebenwinkel zusammen?`, l: R`$180°$`, min: .5 },
      { a: R`Was gilt für zwei Scheitelwinkel?`, l: 'Sie sind gleich groß.', min: .5 },
      { a: R`Ein Winkel ist $4$-mal so groß wie sein Nebenwinkel. **Bestimme** den kleineren Winkel.`, l: R`$36°$`, w: R`$180°:5$`, p: '180/(4+1)', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Winkel ist $72°$ groß. **Berechne** seinen Nebenwinkel.`, l: R`$108°$`, p: '180-72', min: .5 },
      { a: R`Zwei Geraden schneiden sich. Ein Winkel ist $35°$ groß. **Gib** die drei anderen **an**.`, l: R`$145°$; $35°$; $145°$`, p: '(180-35,35)', min: 1 },
      { a: R`Zwei Nebenwinkel sind gleich groß. Wie groß sind sie?`, l: R`$90°$`, p: '180/2', min: .5 },
      { a: R`Karim sagt: „Zwei Winkel, die zusammen $180°$ ergeben, sind immer Nebenwinkel.“ Hat Karim recht?`, l: 'Nein, sie müssen auch nebeneinander an einer Geraden liegen.', w: 'gemeinsamer Scheitel und gemeinsamer Schenkel', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** den Scheitelwinkel und einen Nebenwinkel von $\alpha$.`, l: R`Scheitelwinkel $\gamma$, Nebenwinkel $\beta$ (oder $\delta$)`, min: .5,
        bild: kreuz(65, { BSC: '$\\alpha$', CSA: '$\\beta$', ASD: '$\\gamma$', DSB: '$\\delta$' }) },
      { a: R`Ein Winkel ist $118°$ groß. Wie groß ist sein Scheitelwinkel?`, l: R`$118°$`, p: '118', min: .5 },
      { a: R`Zwei Scheitelwinkel sind zusammen $140°$ groß. **Berechne** einen der Nebenwinkel.`, l: R`$110°$`, w: R`$140°:2=70°$, dann $180°-70°$`, p: '180-140/2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'stufen-wechsel', name: 'Stufen- und Wechselwinkel', saetze: [
    [
      { a: R`$g$ und $h$ sind parallel. **Bestimme** $\alpha$ und nenne die Winkelart.`, l: R`$\alpha=60°$ (Stufenwinkel)`, p: '60', min: .5,
        bild: parallel(60, { BPQ: '$60°$', DQT: '$\\alpha$' }) },
      { a: R`Was gilt für Wechselwinkel an parallelen Geraden?`, l: 'Sie sind gleich groß.', min: .5 },
      { a: R`Stufenwinkel an zwei Geraden sind $71°$ und $73°$ groß. Sind die Geraden parallel?`, l: 'Nein, sonst wären die Stufenwinkel gleich groß.', p: '71==73', min: 1 },
      { a: R`Eine Gerade schneidet zwei Parallelen. Ein Schnittwinkel ist $40°$ groß. Welche Winkelgrößen kommen sonst noch vor?`, l: R`nur noch $140°$`, w: 'Stufen-, Wechsel- und Nebenwinkel', p: '180-40', min: 1, afb: 2 },
    ],
    [
      { a: R`$g$ und $h$ sind parallel. **Bestimme** $\alpha$ und nenne die Winkelart.`, l: R`$\alpha=55°$ (Wechselwinkel)`, p: '55', min: .5,
        bild: parallel(55, { BPQ: '$55°$', CQP: '$\\alpha$' }) },
      { a: R`Unter welcher Bedingung sind Stufenwinkel gleich groß?`, l: 'wenn die beiden geschnittenen Geraden parallel sind', min: .5 },
      { a: R`Ein Winkel an zwei Parallelen ist $125°$ groß. Wie groß ist der Nebenwinkel seines Stufenwinkels?`, l: R`$55°$`, w: R`$180°-125°$`, p: '180-125', min: 1, afb: 2 },
      { a: R`Welche Winkel sind auch ohne parallele Geraden immer gleich groß?`, wahl: ['Stufenwinkel', 'Wechselwinkel', 'Scheitelwinkel'], l: 'C: Scheitelwinkel', min: 1 },
    ],
    [
      { a: R`$g$ und $h$ sind parallel. **Berechne** $\alpha$.`, l: R`$\alpha=110°$`, w: R`Stufenwinkel $70°$, dann Nebenwinkel`, p: '180-70', min: 1, afb: 2,
        bild: parallel(70, { BPQ: '$70°$', CQT: '$\\alpha$' }) },
      { a: R`Wechselwinkel an zwei Geraden sind beide $48°$ groß. Was folgt für die Geraden?`, l: 'Sie sind parallel.', min: .5 },
      { a: R`**Ergänze:** Stufenwinkel an parallelen Geraden sind …`, l: '… gleich groß.', min: .5 },
      { a: R`Ein Winkel an zwei Parallelen ist $90°$ groß. Wie groß ist sein Wechselwinkel?`, l: R`$90°$`, p: '90', min: .5 },
    ],
  ] },
  { id: 'dreieck', name: 'Winkelsumme im Dreieck', saetze: [
    [
      { a: R`**Berechne** $\gamma$.`, l: R`$\gamma=80°$`, w: R`$180°-60°-40°$`, p: '180-60-40', min: .5,
        bild: dreieck(60, 40, { winkel: { BAC: '$60°$', CBA: '$40°$', ACB: '$\\gamma$' } }) },
      { a: R`**Gib** die Winkelsumme im Dreieck **an**.`, l: R`$180°$`, min: .5 },
      { a: R`Ein rechtwinkliges Dreieck hat einen Winkel von $28°$. **Berechne** den dritten Winkel.`, l: R`$62°$`, w: R`$90°-28°$`, p: '90-28', min: .5 },
      { a: R`Kann ein Dreieck zwei stumpfe Winkel haben? **Begründe** kurz.`, l: R`Nein, zwei stumpfe Winkel sind zusammen schon größer als $180°$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei Winkel eines Dreiecks sind $35°$ und $85°$ groß. **Berechne** den dritten.`, l: R`$60°$`, w: R`$180°-120°$`, p: '180-35-85', min: .5 },
      { a: R`Gibt es ein Dreieck mit den Winkeln $50°$, $60°$ und $80°$?`, l: R`Nein, die Summe wäre $190°$.`, p: '50+60+80==180', min: .5 },
      { a: R`Alle drei Winkel eines Dreiecks sind gleich groß. Wie groß ist jeder?`, l: R`$60°$`, w: R`$180°:3$`, p: '180/3', min: .5 },
      { a: R`In einem Dreieck ist $\beta$ doppelt so groß wie $\alpha$ und $\gamma=90°$. **Berechne** $\alpha$.`, l: R`$\alpha=30°$`, w: R`$3\cdot\alpha=90°$`, p: '(180-90)/3', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** den Außenwinkel $\delta$.`, l: R`$\delta=120°$`, w: R`dritter Winkel $60°$, dann Nebenwinkel`, p: '50+70', min: 1.5, afb: 2,
        bild: (() => { const b = dreieck(50, 60, { winkel: { BAC: '$50°$', ACB: '$70°$', DBC: '$\\delta$' } }); b.punkte.D = [7, 0]; b.linien = ['BD']; b.ecken = ''; return b; })() },
      { a: R`Ein Dreieck hat einen Winkel von $130°$. Wie groß sind die beiden anderen zusammen?`, l: R`$50°$`, p: '180-130', min: .5 },
      { a: R`Lina zerschneidet ein Papierdreieck und legt die drei Ecken aneinander. Welcher Winkel entsteht?`, l: R`ein gestreckter Winkel, $180°$`, min: .5 },
      { a: R`Ein Dreieck hat die Winkel $\alpha=45°$ und $\beta=45°$. **Berechne** $\gamma$.`, l: R`$\gamma=90°$`, p: '180-45-45', min: .5 },
    ],
  ] },
  { id: 'vielecke', name: 'Vierecke und Vielecke', saetze: [
    [
      { a: R`**Gib** die Winkelsumme im Viereck **an**.`, l: R`$360°$`, min: .5 },
      { a: R`**Berechne** $\delta$.`, l: R`$\delta=110°$`, w: R`$360°-90°-90°-70°$`, p: '360-90-90-70', min: 1,
        bild: { punkte: { A: [0, 0], B: [4 + 3 * Math.tan(20 * g), 0], C: [4, 3], D: [0, 3] }, flaeche: 'ABCD', rechts: ['BAD', 'ADC'], winkel: { ABC: '$70°$', BCD: '$\\delta$' } } },
      { a: R`In wie viele Dreiecke zerlegen die Diagonalen von einer Ecke aus ein Fünfeck?`, l: R`in $3$ Dreiecke`, p: '5-2', min: .5 },
      { a: R`**Berechne** die Winkelsumme im Fünfeck.`, l: R`$540°$`, w: R`$3\cdot 180°$`, p: '(5-2)*180', min: 1, afb: 2 },
    ],
    [
      { a: R`Drei Winkel eines Vierecks sind $80°$, $100°$ und $60°$ groß. **Berechne** den vierten.`, l: R`$120°$`, w: R`$360°-240°$`, p: '360-80-100-60', min: 1 },
      { a: R`**Gib** eine Formel für die Winkelsumme im $n$-Eck **an**.`, l: R`$(n-2)\cdot 180°$`, min: .5 },
      { a: R`**Berechne** die Winkelsumme im Sechseck.`, l: R`$720°$`, w: R`$4\cdot 180°$`, p: '(6-2)*180', min: .5 },
      { a: R`Ein Parallelogramm hat einen Winkel von $65°$. **Gib** die drei anderen Winkel **an**.`, l: R`$115°$; $65°$; $115°$`, w: R`Nachbarwinkel ergeben $180°$.`, p: '(180-65,65)', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie groß ist jeder Winkel im regelmäßigen Sechseck?`, l: R`$120°$`, w: R`$720°:6$`, p: '(6-2)*180/6', min: 1,
        bild: { punkte: Object.fromEntries([...'ABCDEF'].map((k, i) => [k, [2 * Math.cos(i * 60 * g), 2 * Math.sin(i * 60 * g)]])), flaeche: 'ABCDEF', winkel: { FAB: '$\\alpha$' } } },
      { a: R`Warum ist die Winkelsumme im Viereck $360°$? **Begründe** kurz.`, l: R`Eine Diagonale zerlegt es in $2$ Dreiecke mit je $180°$.`, min: 1, afb: 2 },
      { a: R`Ein Vieleck hat die Winkelsumme $900°$. In wie viele Dreiecke lässt es sich von einer Ecke aus zerlegen?`, l: R`in $5$ Dreiecke`, w: R`$900°:180°$, also ein Siebeneck`, p: '900/180', min: 1 },
    ],
  ] },
  { id: 'basiswinkel', name: 'Basiswinkelsatz', saetze: [
    [
      { a: R`**Berechne** $\gamma$.`, l: R`$\gamma=40°$`, w: R`$180°-2\cdot 70°$`, p: '180-2*70', min: 1,
        bild: dreieck(70, 70, { winkel: { BAC: '$70°$', ACB: '$\\gamma$' }, texte: { BC: '$s$', CA: '$s$' } }) },
      { a: R`Was besagt der Basiswinkelsatz?`, l: 'Im gleichschenkligen Dreieck sind die Basiswinkel gleich groß.', min: .5 },
      { a: R`Ein gleichschenkliges Dreieck hat an der Spitze einen Winkel von $100°$. **Berechne** die Basiswinkel.`, l: R`je $40°$`, w: R`$80°:2$`, p: '(180-100)/2', min: 1 },
      { a: R`Ein gleichschenkliges Dreieck hat einen Winkel von $50°$. Wie groß kann der Winkel an der Spitze sein? **Gib** beide Fälle **an**.`, l: R`$50°$ oder $80°$`, w: R`$180°-2\cdot 50°=80°$`, p: '(50,180-2*50)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie groß sind die Winkel im gleichseitigen Dreieck?`, l: R`je $60°$`, p: '180/3', min: .5 },
      { a: R`In einem Dreieck ist $\alpha=\beta=65°$. Welche beiden Seiten sind gleich lang?`, l: R`$a$ und $b$`, w: R`$c$ ist die Basis.`, min: 1 },
      { a: R`Ein gleichschenkliges Dreieck ist rechtwinklig. Wie groß sind die Basiswinkel?`, l: R`je $45°$`, w: R`$(180°-90°):2$`, p: '(180-90)/2', min: 1 },
      { a: R`Kann ein Basiswinkel $95°$ groß sein? **Begründe** kurz.`, l: R`Nein, beide zusammen wären mit $190°$ zu groß.`, p: '2*95<180', min: 1, afb: 2 },
    ],
    [
      { a: R`In einem Dreieck gilt $a=b$. Welche Winkel sind gleich groß?`, wahl: [R`$\alpha$ und $\gamma$`, R`$\alpha$ und $\beta$`, R`$\beta$ und $\gamma$`], l: R`B: $\alpha$ und $\beta$`, w: R`$c$ ist die Basis.`, min: 1 },
      { a: R`**Berechne** $\alpha$.`, l: R`$\alpha=75°$`, w: R`$(180°-30°):2$`, p: '(180-30)/2', min: 1,
        bild: dreieck(75, 75, { winkel: { BAC: '$\\alpha$', ACB: '$30°$' }, texte: { BC: '$s$', CA: '$s$' } }) },
      { a: R`**Ergänze:** Die beiden gleich langen Seiten eines gleichschenkligen Dreiecks heißen …`, l: '… Schenkel.', min: .5 },
      { a: R`Ein Dreieck hat die Winkel $40°$ und $70°$. Ist es gleichschenklig? **Begründe** kurz.`, l: R`Ja, der dritte Winkel ist auch $70°$.`, p: '180-40-70==70', min: 1, afb: 2 },
    ],
  ] },
  { id: 'thales', name: 'Satz des Thales', saetze: [
    [
      { a: R`$C$ liegt auf dem Kreis über dem Durchmesser $AB$. **Berechne** $\beta$.`, l: R`$\beta=55°$`, w: R`$\gamma=90°$, also $90°-35°$`, p: '180-90-35', min: 1,
        bild: thales(35, { winkel: { BAC: '$35°$', CBA: '$\\beta$' } }) },
      { a: R`**Ergänze:** Liegt $C$ auf dem Kreis über dem Durchmesser $AB$, dann ist der Winkel bei $C$ …`, l: R`… $90°$ groß.`, min: .5 },
      { a: R`Ein Dreieck $ABC$ hat bei $C$ einen rechten Winkel. Wo liegt der Mittelpunkt des Thaleskreises?`, l: R`in der Mitte der Seite $AB$`, min: .5 },
      { a: R`$C$ liegt **innerhalb** des Thaleskreises über $AB$. Ist der Winkel bei $C$ kleiner oder größer als $90°$?`, l: R`größer als $90°$`, min: 1, afb: 2 },
    ],
    [
      { a: R`$AB$ ist $10 cm$ lang. Wie groß ist der Radius des Thaleskreises über $AB$?`, l: R`$5 cm$`, p: '10/2', min: .5 },
      { a: R`$C$ liegt auf dem Thaleskreis über $AB$, und es gilt $\alpha=20°$. **Berechne** $\beta$.`, l: R`$\beta=70°$`, w: R`$\gamma=90°$`, p: '180-90-20', min: 1 },
      { a: R`Ein Dreieck hat $\alpha=52°$ und $\beta=38°$. Liegt $C$ auf dem Thaleskreis über $AB$?`, l: R`Ja, denn $\gamma=90°$.`, w: R`$180°-52°-38°$`, p: '180-52-38==90', min: 1, afb: 2 },
      { a: R`Welche Seite eines rechtwinkligen Dreiecks ist der Durchmesser des Thaleskreises?`, l: 'die Seite gegenüber vom rechten Winkel', w: 'die längste Seite', min: .5 },
    ],
    [
      { a: R`$M$ ist der Mittelpunkt des Kreises. **Berechne** $\varepsilon$.`, l: R`$\varepsilon=50°$`, w: R`$MC=MA$, also gleiche Basiswinkel`, p: '50', min: 1, afb: 2,
        bild: thales(50, { hoch: 6.6, linien: ['MC'], winkel: { BAC: '$50°$', ACM: '$\\epsilon$' } }) },
      { a: R`Welche Aussage passt zum Satz des Thales?`, wahl: ['Jedes Dreieck im Kreis ist rechtwinklig.', R`Über einem Durchmesser entsteht ein rechter Winkel.`, 'Jeder Kreis hat einen rechten Winkel im Mittelpunkt.'], l: 'B: Über einem Durchmesser entsteht ein rechter Winkel.', min: 1 },
      { a: R`Ein Dreieck auf dem Thaleskreis ist gleichschenklig. Wie groß sind die beiden spitzen Winkel?`, l: R`je $45°$`, w: R`$90°:2$`, p: '90/2', min: 1 },
    ],
  ] },
] });
})();

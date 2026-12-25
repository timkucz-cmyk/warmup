/* Physik 9 – Optik. Datenformat: README.md */
'use strict';
(() => {
const S = (w, r = 3) => [r * Math.sin(w * Math.PI / 180), r * Math.cos(w * Math.PI / 180)];
// Grenzfläche AB mit Lot; Strahl von oben links unter a, unten rechts weiter unter b (Winkel zum Lot)
const brechung = (a, b, oben, unten, winkel) => {
  const [x, y] = S(a), [u, v] = S(b);
  return { punkte: { A: [-3.6, 0], B: [3.6, 0], O: [0, 0], L: [0, 3], K: [0, -3], P: [-x, y], Q: [u, -v], T: [2.5, .5], U: [-2.5, -.5] },
    linien: ['AB'], verdeckt: ['LK'], pfeile: ['PO', 'OQ'], winkel, namen: { T: oben, U: unten }, breit: 6.5, hoch: 5.4 };
};
// Sammellinse UV in der Mitte, optische Achse AB, Brennpunkte bei -f und f (M und N nur Beschriftung)
const linse = (f, punkte, mehr = {}) => ({
  dots: 'EF', breit: 9, hoch: 4.4, ...mehr,
  punkte: { A: [-6, 0], B: [6, 0], U: [0, -2.3], V: [0, 2.3], E: [-f, 0], F: [f, 0], M: [-f + .7, -.6], N: [f - .7, .6], ...punkte },
  linien: ['UV', ...(mehr.linien || [])], verdeckt: ['AB'],
});
WARMUP.thema('p9-optik', { unterthemen: [
  { id: 'brechung', name: 'Brechung', saetze: [
    [
      { a: R`Was passiert mit einem Lichtstrahl, der schräg von Luft in Wasser übergeht?`, l: 'Er ändert seine Richtung, er wird zum Lot hin gebrochen.', min: .5 },
      { a: R`**Nenne** den Einfallswinkel und den Brechungswinkel.`, l: R`Einfallswinkel $\alpha$, Brechungswinkel $\beta$`, w: 'Beide misst man zum Lot.', min: .5, bild: brechung(50, 35, 'Luft', 'Wasser', { POL: R`$\alpha$`, QOK: R`$\beta$` }) },
      { a: R`Ein Lichtstrahl trifft senkrecht auf eine Glasscheibe. Wird er gebrochen?`, l: 'Nein, er geht geradeaus weiter.', w: R`Einfallswinkel $0°$`, min: .5 },
      { a: R`Ein Strahl trifft unter $30°$ zur Wasseroberfläche auf Wasser. Wie groß ist der Einfallswinkel?`, l: R`$60°$`, w: R`gemessen zum Lot: $90°-30°$`, p: '90-30', min: 1, afb: 2 },
    ],
    [
      { a: R`Wohin wird Licht gebrochen, das von Glas in Luft übergeht?`, l: 'vom Lot weg', min: .5 },
      { a: R`Warum wird Licht an der Grenze zwischen Luft und Glas gebrochen?`, l: 'Licht ist in Glas langsamer als in Luft.', min: 1 },
      { a: R`Licht geht unter dem Einfallswinkel $45°$ von Luft in Glas. Welcher Brechungswinkel ist möglich?`, wahl: [R`$28°$`, R`$45°$`, R`$70°$`], l: R`A: $28°$`, w: 'zum Lot hin, also kleiner', min: 1 },
      { a: R`Ein Becken mit Wasser wirkt flacher, als es ist. Woran liegt das?`, l: 'Licht vom Boden wird an der Oberfläche vom Lot weg gebrochen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Oben ist Luft. Ist der Stoff unten optisch dichter oder dünner als Luft?`, l: 'optisch dichter', w: 'Der Strahl wird zum Lot hin gebrochen.', min: 1, bild: brechung(60, 35, 'Luft', '?', {}) },
      { a: R`Was ist das Lot?`, l: 'eine Hilfslinie orthogonal zur Grenzfläche im Auftreffpunkt', min: .5 },
      { a: R`Der Einfallswinkel wird größer. Wie ändert sich der Brechungswinkel?`, l: 'Er wird auch größer.', min: .5 },
      { a: R`Ein Speerfischer sieht einen Fisch schräg unter Wasser. Muss er höher oder tiefer zielen, als er den Fisch sieht?`, l: 'tiefer', w: 'Der Fisch erscheint durch die Brechung angehoben.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'totalreflexion', name: 'Totalreflexion', saetze: [
    [
      { a: R`Was bedeutet Totalreflexion?`, l: 'Das Licht wird an der Grenzfläche vollständig reflektiert.', min: .5 },
      { a: R`Bei welchem Übergang ist Totalreflexion möglich?`, wahl: ['Luft zu Glas', 'Glas zu Luft', 'Luft zu Wasser'], l: 'B: Glas zu Luft', w: 'vom optisch dichteren zum dünneren Stoff', min: 1 },
      { a: R`Der Grenzwinkel von Glas zu Luft ist $42°$. Was passiert bei einem Einfallswinkel von $50°$ im Glas?`, l: 'Totalreflexion', w: R`$50°>42°$`, min: .5 },
      { a: R`Wie bleibt das Licht in einer Glasfaser, obwohl sie gebogen ist?`, l: 'Es wird an der Wand immer wieder total reflektiert.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie groß ist der Brechungswinkel, wenn der Einfallswinkel gleich dem Grenzwinkel ist?`, l: R`$90°$`, w: 'Der Strahl läuft an der Grenzfläche entlang.', min: .5 },
      { a: R`Der Grenzwinkel von Wasser zu Luft ist etwa $49°$. Tritt Licht bei einem Einfallswinkel von $30°$ aus dem Wasser aus?`, l: R`Ja, denn $30°$ ist kleiner als der Grenzwinkel.`, p: '30<49', min: 1 },
      { a: R`**Nenne** zwei Anwendungen der Totalreflexion.`, l: 'z. B. Glasfaserkabel, Endoskop, Reflektor, Prismenfernglas', min: .5 },
      { a: R`Mia sagt: „Von Luft in Wasser gibt es Totalreflexion, wenn der Winkel groß genug ist.“ Hat Mia recht?`, l: 'Nein, nur beim Übergang in den optisch dünneren Stoff.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'linsen', name: 'Linsen und Brennpunkt', saetze: [
    [
      { a: R`Was macht eine Sammellinse mit parallelem Licht?`, l: 'Sie bündelt es im Brennpunkt.', min: .5 },
      { a: R`Der Strahl läuft parallel zur optischen Achse. Durch welchen Punkt geht er hinter der Sammellinse?`, l: R`durch den Brennpunkt $F$`, min: .5, bild: linse(2.5, { P: [-5, 1.4], Q: [0, 1.4] }, { pfeile: ['PQ'], namen: { N: '$F$', M: "$F'$" } }) },
      { a: R`Wie heißt der Abstand zwischen Linse und Brennpunkt?`, l: R`Brennweite $f$`, min: .5 },
      { a: R`Welche Linse hat die kleinere Brennweite, eine stark oder eine schwach gewölbte?`, l: 'die stark gewölbte', w: 'Sie bricht das Licht stärker.', min: .5 },
    ],
    [
      { a: R`Woran erkennt man eine Sammellinse an ihrer Form?`, l: 'Sie ist in der Mitte dicker als am Rand.', min: .5 },
      { a: R`Wie läuft ein Strahl weiter, der genau durch den Mittelpunkt einer dünnen Linse geht?`, l: 'geradeaus, ohne Richtungsänderung', min: .5 },
      { a: R`Was macht eine Zerstreuungslinse mit parallelem Licht?`, l: 'Sie weitet es auf, die Strahlen laufen auseinander.', min: .5 },
      { a: R`Eine Lupe bündelt Sonnenlicht $8 cm$ hinter der Linse in einem Punkt. **Gib** die Brennweite **an** und **begründe**.`, l: R`$f=8 cm$, denn Sonnenlicht ist praktisch parallel.`, p: '8*cm', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Strahl geht vor der Linse durch den Brennpunkt $F'$. Wie läuft er hinter der Sammellinse?`, l: 'parallel zur optischen Achse', min: 1, bild: linse(2.5, { P: [-5, 1], Q: [0, -1] }, { pfeile: ['PQ'], namen: { M: "$F'$" }, dots: 'E' }) },
      { a: R`Eine Linse hat die Brennweite $f=0,5 m$. **Berechne** die Brechkraft $D=\frac{1}{f}$ in Dioptrien ($f$ in Metern).`, l: R`$D=2$ Dioptrien`, w: R`$1:0,5=2$`, p: '1/0.5', min: 1 },
      { a: R`Wo muss eine kleine Lampe stehen, damit eine Sammellinse paralleles Licht erzeugt?`, l: 'im Brennpunkt', w: 'Der Lichtweg ist umkehrbar.', min: 1, afb: 2 },
      { a: R`Sammellinse oder Zerstreuungslinse? **Ordne** zu: Lupe, Türspion (außen).`, l: 'Lupe: Sammellinse; Türspion außen: Zerstreuungslinse', min: 1 },
    ],
  ] },
  { id: 'bilder', name: 'Bilder konstruieren', saetze: [
    [
      { a: R`**Nenne** die drei besonderen Strahlen bei der Bildkonstruktion.`, l: 'Parallelstrahl, Mittelpunktstrahl, Brennpunktstrahl', min: .5 },
      { a: R`Welche zwei besonderen Strahlen sind hier gezeichnet?`, l: 'Parallelstrahl und Mittelpunktstrahl', min: 1,
        bild: linse(2, { G: [-4, 0], H: [-4, 1.6], Q: [0, 1.6], I: [4, -1.6], J: [4, 0] }, { linien: ['HQ', 'QI', 'HI'], pfeile: ['GH', 'JI'], namen: { M: "$F'$", N: '$F$' } }) },
      { a: R`Wie viele Strahlen braucht man mindestens, um einen Bildpunkt zu konstruieren?`, l: 'zwei', w: 'Ihr Schnittpunkt ist der Bildpunkt.', min: .5 },
      { a: R`Was ist der Unterschied zwischen einem reellen und einem virtuellen Bild?`, l: 'Ein reelles Bild kann man auf einem Schirm auffangen.', min: 1 },
    ],
    [
      { a: R`Ein Gegenstand steht genau in der doppelten Brennweite vor einer Sammellinse. Wie groß ist das Bild?`, l: 'genauso groß wie der Gegenstand, aber umgekehrt', min: 1 },
      { a: R`Ein Gegenstand steht weit außerhalb der doppelten Brennweite. **Beschreibe** das Bild.`, l: 'reell, umgekehrt, verkleinert', min: 1 },
      { a: R`Wo muss ein Gegenstand stehen, damit eine Sammellinse als Lupe wirkt?`, l: 'innerhalb der einfachen Brennweite', min: .5 },
      { a: R`Die untere Hälfte einer Linse wird abgedeckt. Was passiert mit dem Bild auf dem Schirm?`, wahl: ['Eine Hälfte des Bildes fehlt.', 'Das Bild verschwindet.', 'Das ganze Bild bleibt, es wird dunkler.'], l: 'C: Das ganze Bild bleibt, es wird dunkler.', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Gegenstand steht links. Ist das Bild vergrößert oder verkleinert, aufrecht oder umgekehrt?`, l: 'vergrößert und umgekehrt', min: 1,
        bild: linse(2, { G: [-3, 0], H: [-3, 1], Q: [0, 1], I: [6, -2], J: [6, 0] }, { linien: ['HQ', 'QI', 'HI'], pfeile: ['GH', 'JI'], namen: { M: "$F'$", N: '$F$' } }) },
      { a: R`Wie sieht das Bild aus, das man durch eine Lupe sieht?`, l: 'aufrecht, vergrößert, virtuell', min: .5 },
      { a: R`Eine Linse hat die Brennweite $5 cm$. Ab welchem Abstand ist das Bild eines Gegenstands verkleinert?`, l: R`ab mehr als $10 cm$`, w: 'doppelte Brennweite', p: '2*5*cm', min: 1 },
      { a: R`Der Gegenstand rückt von weit weg näher an die Linse, bleibt aber außerhalb der Brennweite. Was passiert mit dem Bild?`, l: 'Es wird größer und rückt weiter von der Linse weg.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'auge', name: 'Auge, Brille, Geräte', saetze: [
    [
      { a: R`Auf welchem Teil des Auges entsteht das Bild?`, l: 'auf der Netzhaut', min: .5 },
      { a: R`Wie stellt sich das Auge auf nahe Gegenstände ein?`, l: 'Die Augenlinse wölbt sich stärker.', w: 'Akkommodation', min: .5 },
      { a: R`Bei Kurzsichtigkeit entsteht das scharfe Bild vor der Netzhaut. Welche Linse hilft?`, l: 'eine Zerstreuungslinse', min: 1 },
      { a: R`Das Bild auf der Netzhaut steht auf dem Kopf. Warum sehen wir trotzdem richtig herum?`, l: 'Das Gehirn verarbeitet das Bild passend.', min: 1 },
    ],
    [
      { a: R`Welche Aufgabe hat die Iris mit der Pupille?`, l: 'Sie regelt, wie viel Licht ins Auge fällt.', min: .5 },
      { a: R`Was sieht ein kurzsichtiger Mensch ohne Brille unscharf: nahe oder ferne Gegenstände?`, l: 'ferne Gegenstände', min: .5 },
      { a: R`Welche Linse braucht ein weitsichtiger Mensch? **Begründe** kurz.`, l: 'eine Sammellinse, das Licht wird im Auge zu schwach gebündelt', min: 1 },
      { a: R`Auf einem Brillenrezept steht $-2,5$ Dioptrien. Ist die Person kurzsichtig oder weitsichtig?`, l: 'kurzsichtig', w: 'negativ: Zerstreuungslinse', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Teil der Kamera entspricht der Netzhaut im Auge?`, l: 'der Bildsensor (früher der Film)', min: .5 },
      { a: R`Wie stellt eine Kamera scharf und wie das Auge?`, l: 'Kamera: Linse wird verschoben; Auge: Linse ändert ihre Form', min: 1 },
      { a: R`Wie heißen die beiden Linsen in einem Mikroskop?`, l: 'Objektiv und Okular', min: .5 },
      { a: R`Im Alter wird die Augenlinse weniger elastisch. Was sieht man dann schlecht?`, l: 'nahe Gegenstände, z. B. kleine Schrift', w: 'Die Linse wölbt sich nicht mehr genug.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'farben', name: 'Farben', saetze: [
    [
      { a: R`Was passiert mit weißem Licht in einem Prisma?`, l: 'Es wird in die Spektralfarben zerlegt.', min: .5 },
      { a: R`**Nenne** die sechs Spektralfarben der Reihe nach, beginnend mit Rot.`, l: 'Rot, Orange, Gelb, Grün, Blau, Violett', min: .5 },
      { a: R`Welches Licht wird im Prisma stärker gebrochen, rotes oder violettes?`, l: 'violettes', min: .5 },
      { a: R`Ein T-Shirt sieht im weißen Licht rot aus. Was macht es mit dem Licht?`, l: 'Es streut rotes Licht und absorbiert die anderen Farben.', min: 1, afb: 2 },
    ],
    [
      { a: R`Aus welchen drei Farben mischt ein Bildschirm alle anderen?`, l: 'Rot, Grün, Blau', min: .5 },
      { a: R`Rotes und grünes Licht treffen auf dieselbe Stelle einer weißen Wand. Welche Farbe sieht man?`, l: 'Gelb', w: 'additive Farbmischung', min: .5 },
      { a: R`Welche Farbe entsteht, wenn sich rotes, grünes und blaues Licht gleich stark überlagern?`, l: 'Weiß', min: .5 },
      { a: R`Eine grüne Paprika wird nur mit rotem Licht beleuchtet. Wie sieht sie aus?`, l: 'fast schwarz', w: 'Sie absorbiert rotes Licht.', min: 1, afb: 2 },
    ],
    [
      { a: R`Additive oder subtraktive Farbmischung? **Ordne** zu: Bildschirm, Farbdrucker.`, l: 'Bildschirm: additiv; Farbdrucker: subtraktiv', min: 1 },
      { a: R`Wie entsteht ein Regenbogen?`, l: 'Sonnenlicht wird in Regentropfen gebrochen, reflektiert und zerlegt.', min: 1 },
      { a: R`Was lässt ein roter Farbfilter durch?`, l: 'nur rotes Licht', w: 'Andere Farben absorbiert er.', min: .5 },
      { a: R`Weißes Licht fällt erst durch einen roten, dann durch einen blauen Filter. Was sieht man dahinter?`, l: 'fast nichts, es ist dunkel', w: 'Der blaue Filter absorbiert das rote Licht.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

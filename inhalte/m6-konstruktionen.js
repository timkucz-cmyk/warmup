/* Mathe 6 – Winkel, Kreis, Konstruktionen. Datenformat: README.md */
'use strict';
(() => {
const pol = (r, w) => [r * Math.cos(w * Math.PI / 180), r * Math.sin(w * Math.PI / 180)];
// Winkel mit Scheitel S, Schenkel SA (waagerecht) und SB
const winkel = (w, mehr) => ({ punkte: { S: [0, 0], A: [4, 0], B: pol(4, w) }, linien: ['SA', 'SB'], hoch: 3.8, ...mehr });
// Kreis mit Durchmesser AB, Radius MC, Sehne DE
const kreis = { punkte: { M: [0, 0], A: [-3, 0], B: [3, 0], C: pol(3, 60), D: pol(3, 100), E: pol(3, 150) }, kreise: [['M', 3]], linien: ['AB', 'MC', 'DE'], dots: 'M', ecken: 'ABCDE', namen: { M: '$M$' }, hoch: 5 };
// Kreis mit Tangente im Punkt B
const tangente = (mehr) => ({ punkte: { M: [0, 0], B: [0, -2], P: [-3, -2], Q: [3.5, -2] }, kreise: [['M', 2]], linien: ['PQ', 'MB'], dots: 'MB', namen: { M: '$M$', B: '$B$', Q: '$t$' }, ...mehr });
// Mittelsenkrechte m der Strecke AB mit Punkt P
const mittel = (mehr) => ({ punkte: { A: [0, 0], B: [6, 0], F: [3, 0], P: [3, 4], G: [3, 5], H: [3, -1], Z: [3.9, 3.7] }, linien: ['AB', 'GH'], verdeckt: ['AP', 'BP'], dots: 'ABP', rechts: [['B', 'F', 'P']], hoch: 5.4, ...mehr });
WARMUP.thema('m6-konstruktionen', { unterthemen: [
  { id: 'arten', name: 'Winkelarten und Messen', saetze: [
    [
      { a: R`Wie heißt ein Winkel, der kleiner als $90°$ ist?`, l: 'spitzer Winkel', min: .5 },
      { a: R`Wie groß ist ein gestreckter Winkel?`, l: R`$180°$`, w: 'Die Schenkel bilden eine Gerade.', min: .5 },
      { a: R`Welche Größe hat der Winkel ungefähr?`, wahl: [R`$50°$`, R`$90°$`, R`$130°$`], l: R`C: $130°$`, w: 'Er ist stumpf.', min: 1, bild: winkel(130, { winkel: { ASB: '$\\alpha$' } }) },
      { a: R`**Ordne** die Winkel $35°$, $90°$ und $210°$ den Winkelarten zu.`, l: R`$35°$ spitz, $90°$ recht, $210°$ überstumpf`, min: 1 },
    ],
    [
      { a: R`Zwischen welchen Größen liegt ein stumpfer Winkel?`, l: R`zwischen $90°$ und $180°$`, min: .5 },
      { a: R`Wie groß ist ein Vollwinkel?`, l: R`$360°$`, min: .5 },
      { a: R`Welchen Winkel überstreicht der Minutenzeiger einer Uhr in $15 min$?`, l: R`$90°$`, w: R`ein Viertel von $360°$`, p: '360*15/60', min: 1 },
      { a: R`Zoe misst einen **spitzen** Winkel und liest $140°$ ab. Welche Größe hat er wirklich?`, l: R`$40°$`, w: R`falsche Skala abgelesen, $180°-140°$`, p: '180-140', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Winkelart ist $\alpha$?`, l: 'spitzer Winkel', w: R`kleiner als $90°$`, min: .5, bild: winkel(40, { winkel: { ASB: '$\\alpha$' } }) },
      { a: R`Wo legst du beim Messen die Mitte des Geodreiecks (Nullpunkt) an?`, l: 'am Scheitel des Winkels', min: .5 },
      { a: R`Ein rechter Winkel wird in drei gleich große Winkel geteilt. Wie groß ist jeder?`, l: R`$30°$`, w: R`$90°:3$`, p: '90/3', min: 1 },
      { a: R`Der eine Winkel zwischen zwei Schenkeln ist $100°$ groß. Wie groß ist der überstumpfe Winkel auf der anderen Seite?`, l: R`$260°$`, w: R`$360°-100°$`, p: '360-100', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Winkelart hat die Größe $91°$?`, wahl: ['rechter Winkel', 'stumpfer Winkel', 'spitzer Winkel'], l: 'B: stumpfer Winkel', w: R`größer als $90°$, kleiner als $180°$`, min: .5 },
      { a: R`Wie groß ist der kleinere Winkel zwischen den Uhrzeigern um $4$ Uhr?`, l: R`$120°$`, w: R`$360°:12=30°$, dann mal $4$`, p: '4*360/12', min: 1 },
      { a: R`Wird ein Winkel größer, wenn man seine Schenkel länger zeichnet?`, l: 'Nein, nur die Öffnung zählt.', min: .5 },
      { a: R`Wie viele rechte Winkel ergeben zusammen einen Vollwinkel?`, l: R`$4$`, w: R`$360°:90°$`, p: '360/90', min: .5 },
    ],
  ] },
  { id: 'bezeichnen', name: 'Winkel bezeichnen', saetze: [
    [
      { a: R`**Gib** den Winkel $\alpha$ mit drei Punkten **an**.`, l: R`Winkel $ASB$`, w: R`Scheitel in der Mitte, gegen den Uhrzeigersinn von $A$ nach $B$`, p: "'ASB'", min: .5, bild: winkel(55, { winkel: { ASB: '$\\alpha$' }, ecken: 'ASB' }) },
      { a: R`Wie heißt der gemeinsame Anfangspunkt der beiden Schenkel?`, l: 'Scheitel (Scheitelpunkt)', min: .5 },
      { a: R`Welcher Punkt ist der Scheitel des Winkels $PQR$?`, l: R`$Q$`, w: 'der mittlere Buchstabe', min: .5 },
      { a: R`Welcher griechische Buchstabe ist das: $\beta$?`, l: 'Beta', min: .5 },
    ],
    [
      { a: R`**Gib** den Winkel $\beta$ mit drei Punkten **an**.`, l: R`Winkel $BSC$`, w: R`Scheitel $S$, gegen den Uhrzeigersinn von $B$ nach $C$`, p: "'BSC'", min: 1,
        bild: { punkte: { S: [0, 0], A: [4.5, 0], B: pol(4.5, 50), C: pol(4.5, 105) }, linien: ['SA', 'SB', 'SC'], winkel: { ASB: '$\\alpha$', BSC: '$\\beta$' }, ecken: 'ASBC', hoch: 4.6 } },
      { a: R`Welche zwei Strecken sind die Schenkel des Winkels $ACB$ im Dreieck $ABC$?`, l: R`$CA$ und $CB$`, w: R`Scheitel ist $C$.`, min: 1 },
      { a: R`Bei welchem Eckpunkt liegt im Dreieck $ABC$ üblicherweise der Winkel $\alpha$?`, l: R`bei $A$`, w: R`$\beta$ bei $B$, $\gamma$ bei $C$`, min: .5 },
    ],
    [
      { a: R`Im Dreieck $ABC$ ist ein Winkel markiert. Welcher ist es?`, wahl: [R`Winkel $CBA$`, R`Winkel $BAC$`, R`Winkel $ACB$`], l: R`A: Winkel $CBA$`, w: R`Scheitel $B$, gegen den Uhrzeigersinn von $C$ nach $A$`, min: 1,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [2, 3.4] }, flaeche: 'ABC', ecken: 'ABC', winkel: { CBA: '$\\beta$' } } },
      { a: R`Ida nennt einen Winkel mit dem Scheitel $T$ „Winkel $TUV$“. Er geht gegen den Uhrzeigersinn von $U$ nach $V$. **Korrigiere**.`, l: R`Winkel $UTV$`, w: 'Der Scheitel gehört in die Mitte.', p: "'UTV'", min: 1, afb: 2 },
      { a: R`Aus welchen Teilen besteht ein Winkel?`, l: 'aus einem Scheitel und zwei Schenkeln', min: .5 },
      { a: R`Der Winkel $ASB$ ist $70°$ groß. $SC$ teilt ihn, der Winkel $ASC$ ist $25°$ groß. Wie groß ist der Winkel $CSB$?`, l: R`$45°$`, w: R`$70°-25°$`, p: '70-25', min: 1 },
    ],
  ] },
  { id: 'kreis', name: 'Kreis', saetze: [
    [
      { a: R`Welche Strecke ist ein Durchmesser?`, l: R`$AB$`, w: R`Sie geht durch den Mittelpunkt $M$.`, min: .5, bild: kreis },
      { a: R`Ein Kreis hat den Radius $3,5 cm$. Wie groß ist der Durchmesser?`, l: R`$7 cm$`, w: R`$2\cdot 3,5$`, p: '2*3.5', min: .5 },
      { a: R`Was haben alle Punkte einer Kreislinie gemeinsam?`, l: 'Sie sind gleich weit vom Mittelpunkt entfernt.', min: 1 },
      { a: R`Ein Kreis hat den Durchmesser $11 cm$. Wie weit stellst du den Zirkel ein?`, l: R`$5,5 cm$`, w: 'Der Zirkel braucht den Radius.', p: '11/2', min: 1 },
    ],
    [
      { a: R`**Nenne** alle eingezeichneten Radien.`, l: R`$MA$, $MB$ und $MC$`, w: 'vom Mittelpunkt zur Kreislinie', min: 1, bild: kreis },
      { a: R`Wie heißt eine Strecke, die zwei Punkte der Kreislinie verbindet?`, l: 'Sehne', min: .5 },
      { a: R`Ein Kreis um $M$ hat den Radius $4 cm$. $P$ ist $3 cm$ von $M$ entfernt. Wo liegt $P$?`, wahl: ['auf der Kreislinie', 'außerhalb des Kreises', 'innerhalb des Kreises'], l: 'C: innerhalb des Kreises', w: R`$3 cm<4 cm$`, min: 1 },
      { a: R`Kann eine Sehne länger sein als der Durchmesser?`, l: 'Nein, der Durchmesser ist die längste Sehne.', min: .5, afb: 2 },
    ],
    [
      { a: R`**Ergänze**: Der Durchmesser ist … so lang wie der Radius.`, l: 'doppelt', min: .5 },
      { a: R`Ein Rad hat den Durchmesser $70 cm$. Wie groß ist der Radius?`, l: R`$35 cm$`, w: R`$70:2$`, p: '70/2', min: .5 },
      { a: R`Eine Ziege ist mit einem $4 m$ langen Seil an einem Pflock angebunden. Welche Form hat ihre Weidefläche?`, l: R`Kreis mit Radius $4 m$`, w: 'Der Pflock ist der Mittelpunkt.', min: 1 },
      { a: R`Zwei Kreise mit den Radien $2 cm$ und $3 cm$ berühren sich von außen. Wie weit sind die Mittelpunkte entfernt?`, l: R`$5 cm$`, w: R`$2+3$`, p: '2+3', min: 1, afb: 2,
        bild: { punkte: { M: [0, 0], N: [5, 0] }, kreise: [['M', 2], ['N', 3]], linien: ['MN'], dots: 'MN', hoch: 4.6 } },
    ],
  ] },
  { id: 'konstruieren', name: 'Mittelsenkrechte, Halbierende, Lot', saetze: [
    [
      { a: R`$P$ liegt auf der Mittelsenkrechten von $AB$. Wie lang ist $PB$?`, l: R`$5 cm$`, w: R`$P$ ist von $A$ und $B$ gleich weit entfernt.`, p: '5', min: 1, bild: mittel({ texte: { AP: '$5 cm$', BP: '$?$' }, namen: { A: '$A$', B: '$B$', Z: '$P$' } }) },
      { a: R`Welchen Winkel bildet die Mittelsenkrechte mit der Strecke?`, l: R`$90°$`, min: .5 },
      { a: R`Die Strecke $AB$ ist $9 cm$ lang. Wie weit ist $A$ vom Schnittpunkt mit der Mittelsenkrechten entfernt?`, l: R`$4,5 cm$`, w: R`$9:2$`, p: '9/2', min: .5 },
      { a: R`Welche zwei Werkzeuge brauchst du für eine Konstruktion?`, l: 'Zirkel und Lineal', min: .5 },
    ],
    [
      { a: R`Die Winkelhalbierende $w$ teilt den Winkel. Wie groß ist der **ganze** Winkel?`, l: R`$70°$`, w: R`$2\cdot 35°$`, p: '2*35', min: .5,
        bild: { punkte: { S: [0, 0], A: [5, 0], W: pol(5.4, 35), B: pol(5, 70) }, linien: ['SA', 'SB'], rot: ['SW'], winkel: { ASW: '$35°$' }, namen: { W: '$w$' }, hoch: 4.8 } },
      { a: R`Was gilt für jeden Punkt auf der Winkelhalbierenden?`, l: 'Er ist von beiden Schenkeln gleich weit entfernt.', min: 1 },
      { a: R`Ein Winkel von $130°$ wird halbiert. Wie groß sind die beiden Winkel?`, l: R`je $65°$`, w: R`$130°:2$`, p: '130/2', min: .5 },
      { a: R`Mit welcher Konstruktion findest du die Mitte einer Strecke?`, wahl: ['Mittelsenkrechte', 'Tangente', 'Winkelhalbierende'], l: 'A: Mittelsenkrechte', min: .5 },
    ],
    [
      { a: R`Welche Strecke gibt den Abstand von $P$ zur Geraden $g$ an?`, l: R`$PF$`, w: R`Sie steht senkrecht auf $g$.`, min: .5,
        bild: { punkte: { P: [2.5, 3], E: [.5, 0], F: [2.5, 0], G: [5, 0], X: [-.6, 0], Y: [6.4, 0], K: [.95, -.45], L: [4.55, -.45] }, linien: ['XY', 'PE', 'PF', 'PG'], rechts: [['G', 'F', 'P']], dots: 'P', namen: { P: '$P$', K: '$E$', F: '$F$', L: '$G$', Y: '$g$' } } },
      { a: R`Was ist ein Lot auf eine Gerade?`, l: 'eine Gerade, die senkrecht auf ihr steht', min: 1 },
      { a: R`Ein Punkt ist von $A$ und $B$ gleich weit entfernt. Auf welcher Linie liegt er?`, l: R`auf der Mittelsenkrechten von $AB$`, min: .5 },
      { a: R`Wie heißt der Punkt, in dem das Lot die Gerade trifft?`, l: 'Lotfußpunkt', min: .5 },
    ],
    [
      { a: R`Du zeichnest für die Mittelsenkrechte Kreise um $A$ und $B$. Was muss bei beiden gleich sein?`, l: 'der Radius', w: 'Die Zirkelspanne bleibt gleich.', min: .5 },
      { a: R`$AB$ ist $8 cm$ lang. Noah nimmt für die Mittelsenkrechte den Radius $3 cm$. Warum klappt das nicht?`, l: R`Die Kreise schneiden sich nicht, $3+3<8$.`, w: R`Der Radius muss größer als $4 cm$ sein.`, min: 1, afb: 2 },
      { a: R`Eine Winkelhalbierende erzeugt zwei Winkel von je $48°$. Wie groß war der Winkel vorher?`, l: R`$96°$`, w: R`$2\cdot 48°$`, p: '2*48', min: .5 },
      { a: R`Ein Brunnen soll von zwei Häusern gleich weit entfernt sein. Welche Konstruktion hilft?`, wahl: ['Winkelhalbierende', 'Mittelsenkrechte', 'Tangente'], l: 'B: Mittelsenkrechte', min: 1 },
    ],
  ] },
  { id: 'tangente', name: 'Tangente', saetze: [
    [
      { a: R`Wie groß ist der Winkel zwischen der Tangente $t$ und der Strecke $MB$?`, l: R`$90°$`, w: 'Die Tangente steht senkrecht auf dem Radius.', min: .5, bild: tangente() },
      { a: R`Wie viele gemeinsame Punkte haben ein Kreis und seine Tangente?`, l: R`genau einen`, min: .5 },
      { a: R`Wie heißt der gemeinsame Punkt von Kreis und Tangente?`, l: 'Berührpunkt', min: .5 },
      { a: R`Ein Kreis hat den Radius $6 cm$. Wie weit ist eine Tangente vom Mittelpunkt entfernt?`, l: R`$6 cm$`, w: 'Der Abstand ist genau der Radius.', p: '6', min: 1 },
    ],
    [
      { a: R`Welche Gerade ist eine Tangente des Kreises?`, l: R`$h$`, w: 'Sie berührt den Kreis in genau einem Punkt.', min: .5,
        bild: { punkte: { M: [0, 0], A: [-3.4, .8], B: [3.4, .8], C: [-3.4, -2], D: [3.4, -2], E: [-3.4, -3], F: [3.4, -3] }, kreise: [['M', 2]], linien: ['AB', 'CD', 'EF'], dots: 'M', namen: { B: '$g$', D: '$h$', F: '$k$' }, hoch: 5.4 } },
      { a: R`Wie heißt eine Gerade, die einen Kreis in zwei Punkten schneidet?`, l: 'Sekante', min: .5 },
      { a: R`Ein Kreis hat den Durchmesser $10 cm$. Eine Gerade ist $7 cm$ vom Mittelpunkt entfernt. Wie viele gemeinsame Punkte gibt es?`, l: R`keinen, denn der Radius ist nur $5 cm$`, p: "'keinen'", min: 1, afb: 2 },
      { a: R`Welche Strecke zeichnest du zuerst, um die Tangente im Punkt $B$ zu konstruieren?`, l: R`den Radius $MB$`, w: R`Die Tangente ist die Senkrechte dazu in $B$.`, min: 1 },
    ],
    [
      { a: R`Was ist eine Tangente?`, wahl: ['eine Gerade durch den Mittelpunkt', 'eine Strecke im Kreis', 'eine Gerade, die den Kreis berührt'], l: 'C: eine Gerade, die den Kreis berührt', min: 1 },
      { a: R`Zwei Tangenten berühren den Kreis an den beiden Enden eines Durchmessers. Wie liegen sie zueinander?`, l: 'parallel', w: 'Beide stehen senkrecht auf dem Durchmesser.', min: 1, afb: 2 },
      { a: R`Eine Tangente ist $4,5 cm$ vom Mittelpunkt entfernt. Wie groß ist der Durchmesser des Kreises?`, l: R`$9 cm$`, w: R`Radius $4,5 cm$`, p: '2*4.5', min: 1 },
    ],
  ] },
] });
})();

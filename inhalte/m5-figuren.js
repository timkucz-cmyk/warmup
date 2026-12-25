/* Mathe 5 – Ebene Figuren. Datenformat: README.md */
'use strict';
(() => {
const gitter = (x, y, punkte, linien = []) => ({ graph: { x: [0, x], y: [0, y], punkte, linien } });

WARMUP.thema('m5-figuren', { unterthemen: [
  { id: 'gerade', name: 'Punkt, Strecke, Gerade', saetze: [
    [
      { a: R`Wie viele Endpunkte hat eine Strecke?`, l: 'zwei', min: .5 },
      { a: R`Was ist eine Gerade?`, l: 'eine gerade Linie ohne Anfang und ohne Ende', min: .5 },
      { a: R`Welche Linie hat einen Anfang, aber kein Ende?`, wahl: ['Strecke', 'Strahl', 'Gerade'], l: 'B: Strahl', w: 'anderer Name: Halbgerade', min: .5 },
      { a: R`Lina sagt: „Die Gerade $g$ ist $8 cm$ lang.“ Kann das stimmen?`, l: 'Nein, eine Gerade hat keine Länge, sie hört nie auf.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** alle Strecken in der Figur, die am Punkt $B$ enden.`, l: R`$\overline{AB}$, $\overline{BC}$ und $\overline{BD}$`, min: 1, bild: { punkte: { A: [0, 0], B: [5, 0], C: [5, 3], D: [0, 3] }, linien: ['AB', 'BC', 'CD', 'DA', 'BD'], dots: 'ABCD', ecken: 'ABCD' } },
      { a: R`Mit welchen Buchstaben bezeichnet man Punkte, mit welchen Geraden?`, l: 'Punkte: große Buchstaben; Geraden: kleine Buchstaben', min: .5 },
      { a: R`Wie viele Geraden kann man durch zwei verschiedene Punkte zeichnen?`, l: 'genau eine', min: .5 },
      { a: R`Wie viele Geraden kann man durch einen einzigen Punkt zeichnen?`, l: 'unendlich viele', min: .5 },
    ],
    [
      { a: R`Was ist die kürzeste Verbindung zwischen zwei Punkten?`, l: 'die Strecke zwischen den Punkten', min: .5 },
      { a: R`Strecke, Strahl oder Gerade? **Ordne** zu.`, l: R`$a$: Strecke, $b$: Strahl, $c$: Gerade`, min: 1, bild: { tabelle: [['Linie', '$a$', '$b$', '$c$'], ['Endpunkte', '2', '1', '0']] } },
      { a: R`Die Strecke $\overline{AB}$ ist $7 cm$ lang. $M$ liegt genau in der Mitte. Wie lang ist $\overline{AM}$?`, l: R`$3,5 cm$`, w: R`$7 cm=70 mm$, die Hälfte ist $35 mm$.`, p: '7/2', min: 1 },
      { a: R`Drei Punkte liegen nicht auf einer Linie. Wie viele Strecken kann man zwischen ihnen zeichnen?`, l: 'drei', w: 'Es entsteht ein Dreieck.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'parallel', name: 'Parallel, orthogonal, Abstand', saetze: [
    [
      { a: R`Welche zwei Geraden sind parallel? Welche sind orthogonal?`, l: R`$g$ und $h$ sind parallel, $k$ ist orthogonal zu beiden.`, min: 1,
        bild: { punkte: { A: [0, 0], B: [6, 0], C: [0, 2], D: [6, 2], E: [3.5, -1], F: [3.5, 3], P: [3.5, 2], Q: [3.5, 0] }, linien: ['AB', 'CD', 'EF'], rechts: ['BQP', 'DPF'], namen: { A: '$g$', C: '$h$', F: '$k$' } } },
      { a: R`Welchen Winkel bilden zwei orthogonale Geraden?`, l: R`einen rechten Winkel ($90°$)`, min: .5 },
      { a: R`Was gilt für den Abstand von zwei parallelen Geraden?`, l: 'Er ist überall gleich.', min: .5 },
      { a: R`Wie schreibt man kurz „$g$ ist parallel zu $h$“?`, l: R`$g\parallel h$`, min: .5 },
    ],
    [
      { a: R`Was bedeutet $g\perp h$?`, l: R`$g$ und $h$ sind orthogonal, sie bilden einen rechten Winkel.`, min: .5 },
      { a: R`Welche Strecke zeigt den Abstand von $P$ zur Geraden $g$?`, l: R`die Strecke $\overline{PB}$`, w: 'Sie ist orthogonal zur Geraden.', min: 1,
        bild: { punkte: { S: [-.6, 0], T: [6.6, 0], A: [.8, 0], B: [3, 0], C: [5.6, 0], P: [3, 3] }, linien: ['ST', 'PA', 'PB', 'PC'], rechts: ['CBP'], dots: 'ABCP', ecken: 'ABCP', namen: { T: '$g$' } } },
      { a: R`Mit welchem Gerät zeichnest du parallele und orthogonale Geraden?`, l: 'mit dem Geodreieck', min: .5 },
      { a: R`$g$ ist parallel zu $h$. $k$ ist orthogonal zu $g$. Wie liegen $k$ und $h$ zueinander?`, l: 'Sie sind orthogonal.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie oft schneiden sich zwei verschiedene parallele Geraden?`, l: 'nie', min: .5 },
      { a: R`**Nenne** etwas im Klassenraum, das parallele Kanten hat.`, l: 'z. B. Tafel, Tisch, Tür, Fenster, Buch', min: .5 },
      { a: R`Wie misst man den Abstand eines Punktes von einer Geraden?`, l: 'auf der orthogonalen Strecke vom Punkt zur Geraden', min: 1 },
      { a: R`Zwei Linien auf einem Blatt schneiden sich nicht. Sind die Geraden dazu sicher parallel?`, l: 'Nein, sie könnten sich außerhalb des Blattes schneiden.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'koordinaten', name: 'Koordinatensystem', saetze: [
    [
      { a: R`**Gib** die Koordinaten der Punkte $A$, $B$ und $C$ **an**.`, l: R`$A(2|1)$, $B(5|3)$, $C(0|4)$`, p: '(V(2,1), V(5,3), V(0,4))', min: 1, bild: gitter(7, 5, { A: [2, 1], B: [5, 3], C: [0, 4] }) },
      { a: R`Wie heißt der Punkt $(0|0)$?`, l: 'Ursprung (Nullpunkt)', min: .5 },
      { a: R`Welche Zahl in $P(3|7)$ sagt, wie weit du nach oben gehst?`, l: R`die $7$ (y-Koordinate)`, min: .5 },
      { a: R`Tom geht für $P(2|5)$ zuerst $5$ nach rechts und dann $2$ nach oben. **Nenne** seinen Fehler.`, l: R`Er vertauscht die Zahlen: zuerst $2$ nach rechts, dann $5$ nach oben.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wie heißen die beiden Achsen im Koordinatensystem?`, l: 'x-Achse (nach rechts) und y-Achse (nach oben)', min: .5 },
      { a: R`$A$, $B$ und $C$ sind Ecken eines Rechtecks. **Gib** die vierte Ecke $D$ **an**.`, l: R`$D(1|4)$`, p: 'V(1,4)', min: 1, bild: gitter(7, 5, { A: [1, 1], B: [6, 1], C: [6, 4] }) },
      { a: R`Auf welcher Achse liegt der Punkt $Q(0|6)$?`, l: 'auf der y-Achse', w: R`Man geht $0$ nach rechts.`, min: .5 },
      { a: R`Du startest bei $P(3|2)$ und gehst $4$ nach rechts. Wo bist du?`, l: R`bei $(7|2)$`, p: 'V(3+4,2)', min: 1 },
    ],
    [
      { a: R`Wie weit sind die Punkte $A(2|3)$ und $B(8|3)$ voneinander entfernt?`, l: R`$6$ Einheiten`, w: R`$8-2=6$`, p: '8-2', min: 1 },
      { a: R`Welcher Punkt liegt auf der x-Achse?`, wahl: [R`$(4|0)$`, R`$(0|4)$`, R`$(4|4)$`], l: R`A: $(4|0)$`, w: R`Die y-Koordinate ist $0$.`, min: .5 },
      { a: R`**Gib** den Mittelpunkt der Strecke $\overline{AB}$ **an**.`, l: R`$M(4|2)$`, p: 'V((1+7)/2,2)', min: 1, bild: gitter(8, 4, { A: [1, 2], B: [7, 2] }, [[[1, 2], [7, 2]]]) },
      { a: R`$A(1|1)$, $B(4|1)$ und $C(4|4)$ sind Ecken eines Quadrats. **Bestimme** die vierte Ecke $D$.`, l: R`$D(1|4)$`, p: 'V(1,4)', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Zahl steht bei einem Punkt zuerst: x-Koordinate oder y-Koordinate?`, l: 'die x-Koordinate', w: 'wie im Alphabet: x vor y', min: .5 },
      { a: R`Welcher Punkt liegt höher: $P(9|2)$ oder $Q(1|5)$?`, l: R`$Q$, denn $5>2$.`, min: .5 },
      { a: R`Du gehst von $A$ nach $B$. Wie viele Schritte gehst du nach rechts und wie viele nach oben?`, l: R`$4$ nach rechts und $3$ nach oben`, p: '(5-1, 4-1)', min: 1, bild: gitter(7, 5, { A: [1, 1], B: [5, 4] }) },
      { a: R`Bei allen Punkten einer Geraden ist die x-Koordinate $3$. Wie liegt die Gerade zur y-Achse?`, l: 'parallel', min: 1, afb: 2 },
    ],
  ] },
  { id: 'vielecke', name: 'Vielecke', saetze: [
    [
      { a: R`Wie viele Ecken und Seiten hat ein Sechseck?`, l: R`$6$ Ecken und $6$ Seiten`, min: .5 },
      { a: R`Welche Eigenschaften hat jedes Rechteck?`, l: 'vier rechte Winkel, gegenüberliegende Seiten gleich lang und parallel', min: 1 },
      { a: R`Welches Viereck hat vier gleich lange Seiten und vier rechte Winkel?`, l: 'das Quadrat', min: .5 },
      { a: R`Ist jedes Quadrat auch ein Rechteck? **Begründe**.`, l: 'Ja, denn es hat vier rechte Winkel.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie heißt dieses Viereck?`, l: 'Parallelogramm', w: 'Gegenüberliegende Seiten sind parallel.', min: .5, bild: { punkte: { A: [0, 0], B: [5, 0], C: [6.5, 2.5], D: [1.5, 2.5] }, flaeche: 'ABCD', ecken: 'ABCD' } },
      { a: R`Was ist eine Diagonale in einem Viereck?`, l: 'die Strecke zwischen zwei gegenüberliegenden Ecken', min: .5 },
      { a: R`Wie viele Diagonalen hat ein Dreieck?`, l: 'keine', w: 'Alle Ecken sind Nachbarn.', min: .5 },
      { a: R`Ein Viereck hat vier gleich lange Seiten, aber keine rechten Winkel. Wie heißt es?`, l: 'Raute', min: .5 },
    ],
    [
      { a: R`Wie viele Diagonalen hat das Fünfeck?`, l: 'fünf', min: 1, bild: { punkte: Object.fromEntries([...'ABCDE'].map((k, i) => [k, [2 * Math.cos((i * 72 - 126) * Math.PI / 180), 2 * Math.sin((i * 72 - 126) * Math.PI / 180)]])), flaeche: 'ABCDE', ecken: 'ABCDE' } },
      { a: R`Welche Figur ist kein Vieleck?`, wahl: ['Dreieck', 'Trapez', 'Kreis'], l: 'C: Kreis', w: 'Vielecke haben gerade Seiten.', min: .5 },
      { a: R`Ein Rechteck hat eine Seite von $4 cm$ und eine von $7 cm$. Wie lang sind die beiden anderen Seiten?`, l: R`$4 cm$ und $7 cm$`, p: '(4, 7)', min: .5 },
      { a: R`Sam sagt: „Jede Raute ist ein Quadrat.“ Hat Sam recht?`, l: 'Nein, eine Raute muss keine rechten Winkel haben.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'massstab', name: 'Maßstab', saetze: [
    [
      { a: R`Was bedeutet der Maßstab $1:100$?`, l: R`$1 cm$ in der Zeichnung ist in Wirklichkeit $100 cm$.`, min: .5 },
      { a: R`Ein Plan hat den Maßstab $1:100$. Ein Zimmer ist im Plan $5 cm$ lang. Wie lang ist es wirklich?`, l: R`$5 m$`, w: R`$5\cdot 100 cm=500 cm$`, p: '5*100/100', min: 1 },
      { a: R`Eine Strecke ist $300 cm$ lang. Du zeichnest sie im Maßstab $1:100$. Wie lang wird sie?`, l: R`$3 cm$`, p: '300/100', min: .5 },
      { a: R`Vergrößert oder verkleinert der Maßstab $10:1$?`, l: 'Er vergrößert, alles wird zehnmal so lang.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Modellauto hat den Maßstab $1:50$. Es ist $8 cm$ lang. Wie lang ist das echte Auto?`, l: R`$400 cm=4 m$`, p: '8*50', min: 1 },
      { a: R`Welcher Plan zeigt ein Haus größer: $1:100$ oder $1:500$?`, l: R`$1:100$`, w: R`Bei $1:500$ wird stärker verkleinert.`, min: 1 },
      { a: R`Ein Käfer ist $2 cm$ lang. Im Buch ist er im Maßstab $5:1$ gezeichnet. Wie lang ist das Bild?`, l: R`$10 cm$`, p: '2*5', min: 1 },
      { a: R`**Ergänze:** Beim Maßstab $1:1$ ist die Zeichnung … wie das Original.`, l: '… genauso groß …', min: .5 },
    ],
    [
      { a: R`Karte im Maßstab $1:1000$: Wie viele Meter sind $1 cm$ auf der Karte in Wirklichkeit?`, l: R`$10 m$`, w: R`$1000 cm=10 m$`, p: '1000/100', min: 1 },
      { a: R`Auf einem Plan im Maßstab $1:1000$ ist ein Weg $6 cm$ lang. Wie lang ist er wirklich?`, l: R`$60 m$`, w: R`$6\cdot 10 m$`, p: '6*1000/100', min: 1 },
      { a: R`Ein Baum ist $12 m$ hoch und in der Zeichnung $12 cm$. **Gib** den Maßstab **an**.`, l: R`$1:100$`, w: R`$12 m=1200 cm$`, p: '12/(12*100)', min: 1.5, afb: 2 },
    ],
  ] },
] });
})();

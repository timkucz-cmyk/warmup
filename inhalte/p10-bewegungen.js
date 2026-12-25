/* Physik 10 – Bewegungen. Datenformat: README.md */
'use strict';
(() => {
const ts = (x, ex, y, ey, linien, punkte) => ({ graph: { x: [0, x], y: [0, y], ex, ey, linien, punkte, nx: '$t$ in s', ny: '$s$ in m' } });
const tv = (x, ex, y, ey, linien, punkte) => ({ graph: { x: [0, x], y: [0, y], ex, ey, linien, punkte, nx: '$t$ in s', ny: '$v$ in m/s' } });

WARMUP.thema('p10-bewegungen', { unterthemen: [
  { id: 'geschwindigkeit', name: 'Geschwindigkeit, Umrechnen', saetze: [
    [
      { a: R`**Gib** die Gleichung für die Geschwindigkeit bei gleichförmiger Bewegung **an**.`, l: R`$v=\frac{s}{t}$`, min: .5 },
      { a: R`Ein Läufer schafft $100 m$ in $20 s$. **Berechne** seine mittlere Geschwindigkeit.`, l: R`$5 m/s$`, p: '100*m/(20*s)', min: .5 },
      { a: R`**Wandle** $10 m/s$ in $\text{km/h}$ **um**.`, l: R`$36 km/h$`, w: R`mal $3,6$`, p: '10*m/s', min: .5 },
      { a: R`Aylin rechnet $72 km/h$ um und erhält $259,2 m/s$. **Korrigiere**.`, l: R`$20 m/s$`, w: R`$72:3,6$, nicht mal $3,6$`, p: '72*km/h', min: 1, afb: 2 },
    ],
    [
      { a: R`Mit welcher Zahl rechnet man Geschwindigkeiten von $\text{m/s}$ in $\text{km/h}$ um?`, l: R`mal $3,6$`, p: '3600/1000', min: .5 },
      { a: R`Ein Zug fährt $240 km$ in $2 h$. **Berechne** die mittlere Geschwindigkeit.`, l: R`$120 km/h$`, p: '240*km/(2*h)', min: .5 },
      { a: R`Was ist schneller: $15 m/s$ oder $50 km/h$?`, l: R`$15 m/s$`, w: R`$15 m/s=54 km/h$`, p: 'max(15*3600/1000,50)*km/h', min: 1 },
      { a: R`Ein Auto fährt $50 km/h$ laut Tacho, für die ganze Fahrt im Mittel $30 km/h$. Wie nennt man die beiden Geschwindigkeiten?`, l: R`Tacho: Momentangeschwindigkeit, im Mittel: Durchschnittsgeschwindigkeit`, min: 1 },
    ],
    [
      { a: R`Welche Geschwindigkeit passt zu einer Fußgängerin?`, wahl: [R`$1,5 m/s$`, R`$15 m/s$`, R`$15 km/h$`], l: R`A: $1,5 m/s$`, w: R`Das sind $5,4 km/h$.`, min: 1 },
      { a: R`**Wandle** $90 km/h$ in $\text{m/s}$ **um**.`, l: R`$25 m/s$`, w: R`$90:3,6$`, p: '90*km/h', min: 1 },
      { a: R`Eine Radfahrt dauert $30 min$ und ist $9 km$ lang. **Berechne** die mittlere Geschwindigkeit in $\text{km/h}$.`, l: R`$18 km/h$`, w: R`$30 min=0,5 h$`, p: '9*km/(30*min)', min: 1 },
      { a: R`Wann nennt man eine geradlinige Bewegung gleichförmig?`, l: 'wenn die Geschwindigkeit konstant ist', min: .5 },
    ],
  ] },
  { id: 'ts', name: 't-s-Diagramme', saetze: [
    [
      { a: R`**Bestimme** die Geschwindigkeit aus dem Diagramm.`, l: R`$v=2 m/s$`, w: R`z. B. $\frac{8 m}{4 s}$`, p: '8*m/(4*s)', min: 1, bild: ts(6, 1, 12, 2, [[[0, 0], [6, 12]]], { P: [4, 8] }) },
      { a: R`Was gibt die Steigung im t-s-Diagramm an?`, l: 'die Geschwindigkeit', min: .5 },
      { a: R`Wie sieht der Graph im t-s-Diagramm aus, wenn ein Körper steht?`, l: 'waagerecht (parallel zur t-Achse)', min: .5 },
      { a: R`Zwei Geraden im t-s-Diagramm schneiden sich. Was bedeutet der Schnittpunkt?`, l: 'Die Körper sind zur gleichen Zeit am gleichen Ort.', min: 1, afb: 2 },
    ],
    [
      { a: R`In welchem Abschnitt steht der Körper?`, l: R`von $4 s$ bis $7 s$`, w: 'Der Ort ändert sich dort nicht.', min: .5, bild: ts(10, 1, 6, 1, [[[0, 0], [4, 4], [7, 4], [9, 0]]]) },
      { a: R`Der Graph im t-s-Diagramm fällt. Was bedeutet das für die Bewegung?`, l: 'Der Körper bewegt sich zurück zum Bezugspunkt.', w: 'negative Geschwindigkeit', min: .5 },
      { a: R`Ein Körper ist nach $2 s$ bei $3 m$ und nach $6 s$ bei $11 m$. **Berechne** die Geschwindigkeit.`, l: R`$v=2 m/s$`, w: R`$\frac{8 m}{4 s}$`, p: '(11*m-3*m)/(6*s-2*s)', min: 1 },
      { a: R`Noah sagt: „Der Graph im t-s-Diagramm zeigt die Form der Straße.“ **Korrigiere**.`, l: R`Er zeigt, zu welcher Zeit der Körper an welchem Ort ist.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Körper ist schneller? **Begründe** mit dem Diagramm.`, l: R`A, seine Gerade ist steiler.`, min: .5, bild: ts(10, 1, 12, 2, [[[0, 0], [5, 10]], [[0, 0], [10, 10]]], { A: [5, 10], B: [10, 10] }) },
      { a: R`Ein Körper bewegt sich mit $3 m/s$, Start bei $s=0$. Durch welchen Punkt geht sein Graph bei $t=4 s$?`, l: R`$s=12 m$`, w: R`$3 m/s\cdot 4 s$`, p: '3*m/s*4*s', min: 1 },
      { a: R`Eine Gerade im t-s-Diagramm beginnt bei $s=5 m$. Was bedeutet das?`, l: R`Der Körper startet $5 m$ vom Bezugspunkt entfernt.`, min: .5 },
      { a: R`Wie erkennt man im t-s-Diagramm, dass ein Körper schneller wird?`, l: 'Der Graph wird immer steiler (gekrümmt).', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gesetz', name: 'Bewegungsgesetz', saetze: [
    [
      { a: R`**Gib** das Zeit-Weg-Gesetz der gleichförmigen Bewegung mit Start bei $s=0$ **an**.`, l: R`$s=v\cdot t$`, min: .5 },
      { a: R`Ein Auto fährt $20 s$ lang mit $15 m/s$. **Berechne** den Weg.`, l: R`$300 m$`, p: '15*m/s*20*s', min: .5 },
      { a: R`Ein Zug fährt mit $80 km/h$. Wie lange braucht er für $200 km$?`, l: R`$2,5 h$`, w: R`$t=\frac{s}{v}$`, p: '200*km/(80*km/h)', min: 1 },
      { a: R`Schall legt in Luft etwa $340 m$ pro Sekunde zurück. Der Donner kommt $3 s$ nach dem Blitz. Wie weit ist das Gewitter etwa entfernt?`, l: R`$s=1020 m$, also etwa $1 km$`, w: R`$340 m/s\cdot 3 s$`, p: '340*m/s*3*s', min: 1, afb: 2 },
    ],
    [
      { a: R`**Stelle** $v=\frac{s}{t}$ nach $t$ **um**.`, l: R`$t=\frac{s}{v}$`, min: .5 },
      { a: R`Eine Bewegung hat das Gesetz $s=4 m/s\cdot t+10 m$. **Gib** Startort und Geschwindigkeit **an**.`, l: R`Start bei $10 m$, Geschwindigkeit $4 m/s$`, p: '(10*m,4*m/s)', min: .5 },
      { a: R`Ein Körper startet bei $s=10 m$ und bewegt sich mit $4 m/s$. Wo ist er nach $5 s$?`, l: R`bei $30 m$`, w: R`$4 m/s\cdot 5 s+10 m$`, p: '4*m/s*5*s+10*m', min: 1 },
      { a: R`Zwei Radfahrer fahren aus $60 km$ Entfernung aufeinander zu, einer mit $20 km/h$, einer mit $10 km/h$. Wann treffen sie sich?`, l: R`nach $2 h$`, w: R`Sie nähern sich mit $30 km/h$.`, p: '60*km/(20*km/h+10*km/h)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Ergänze:** Bei der gleichförmigen Bewegung gehört zur doppelten Zeit der … Weg.`, l: '… doppelte …', w: R`$s$ ist proportional zu $t$.`, min: .5 },
      { a: R`Ein Körper bewegt sich gleichförmig. **Bestimme** den fehlenden Weg.`, l: R`$35 m$`, w: R`$v=5 m/s$`, p: '10/2*7*m', min: 1, bild: { tabelle: [['$t$ in s', '2', '4', '7'], ['$s$ in m', '10', '20', '?']] } },
      { a: R`Ein Schiff legt in $6 min$ den Weg $3 km$ zurück. Wie weit kommt es mit gleicher Geschwindigkeit in $1 h$?`, l: R`$30 km$`, w: R`$1 h=10\cdot 6 min$`, p: '3*km/6*60', min: 1 },
      { a: R`Finn rechnet: „$30 km/h$ in $10 min$, also $30\cdot 10=300 km$.“ **Korrigiere**.`, l: R`$10 min=\frac{1}{6} h$, also $5 km$`, p: '30*km/h*10*min', min: 1, afb: 2 },
    ],
  ] },
  { id: 'beschleunigt', name: 'Beschleunigte Bewegung', saetze: [
    [
      { a: R`Was gibt die Beschleunigung an?`, l: 'wie stark sich die Geschwindigkeit pro Zeit ändert', min: .5 },
      { a: R`**Gib** Formelzeichen und Einheit der Beschleunigung **an**.`, l: R`Formelzeichen $a$, Einheit $\text{m/s}^2$`, min: .5 },
      { a: R`Ein Auto beschleunigt in $5 s$ gleichmäßig aus dem Stand auf $20 m/s$. **Berechne** die Beschleunigung.`, l: R`$a=4 m/s^2$`, w: R`$a=\frac{\Delta v}{\Delta t}$`, p: '20*m/s/(5*s)', min: 1 },
      { a: R`**Erkläre** in einem Satz, was $a=3 m/s^2$ bedeutet.`, l: R`Die Geschwindigkeit nimmt jede Sekunde um $3 m/s$ zu.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** die Gleichung für die Beschleunigung **an**.`, l: R`$a=\frac{\Delta v}{\Delta t}$`, min: .5 },
      { a: R`Ein Roller startet aus dem Stand mit $a=2 m/s^2$. Wie schnell ist er nach $4 s$?`, l: R`$v=8 m/s$`, w: R`$v=a\cdot t$`, p: '2*m/s**2*4*s', min: .5 },
      { a: R`Ein Auto bremst in $4 s$ von $20 m/s$ bis zum Stand. **Berechne** die Beschleunigung.`, l: R`$a=-5 m/s^2$`, w: R`$\Delta v=-20 m/s$`, p: '-20*m/s/(4*s)', min: 1 },
      { a: R`Ein Flugzeug fliegt konstant mit $900 km/h$ geradeaus. Wie groß ist seine Beschleunigung?`, l: R`$0 m/s^2$`, w: 'Die Geschwindigkeit ändert sich nicht.', p: '(900-900)*m/s**2', min: 1, afb: 2 },
    ],
    [
      { a: R`Ist die Bewegung gleichmäßig beschleunigt? **Prüfe** mit den Messwerten.`, l: R`Ja, $v$ nimmt jede Sekunde um $3 m/s$ zu.`, p: '3-0==6-3 and 6-3==9-6', min: 1, bild: { tabelle: [['$t$ in s', '0', '1', '2', '3'], ['$v$ in m/s', '0', '3', '6', '9']] } },
      { a: R`Ein Körper beschleunigt mit $2 m/s^2$ von $5 m/s$ auf $11 m/s$. Wie lange dauert das?`, l: R`$3 s$`, w: R`$\Delta v=6 m/s$`, p: '(11*m/s-5*m/s)/(2*m/s**2)', min: 1 },
      { a: R`**Nenne** eine Bewegung aus dem Alltag, die nahezu gleichmäßig beschleunigt ist.`, l: 'z. B. ein Stein im freien Fall', min: .5 },
      { a: R`Ein Zug beschleunigt aus dem Stand mit $0,5 m/s^2$. Nach welcher Zeit fährt er $10 m/s$?`, l: R`nach $20 s$`, w: R`$t=\frac{v}{a}$`, p: '10*m/s/(0.5*m/s**2)', min: 1 },
    ],
  ] },
  { id: 'tv', name: 't-v-Diagramme', saetze: [
    [
      { a: R`**Berechne** die Beschleunigung aus dem Diagramm.`, l: R`$a=2 m/s^2$`, w: R`z. B. $\frac{6 m/s}{3 s}$`, p: '6*m/s/(3*s)', min: 1, bild: tv(6, 1, 12, 2, [[[0, 0], [5, 10]]], { P: [3, 6] }) },
      { a: R`Was gibt die Steigung im t-v-Diagramm an?`, l: 'die Beschleunigung', min: .5 },
      { a: R`Wie sieht der Graph einer gleichförmigen Bewegung im t-v-Diagramm aus?`, l: 'waagerechte Gerade (parallel zur t-Achse)', min: .5 },
      { a: R`Was gibt die Fläche unter dem Graphen im t-v-Diagramm an?`, l: 'den zurückgelegten Weg', w: R`$v\cdot t$ hat die Einheit m.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** den Weg, den der Körper in den ersten $5 s$ zurücklegt.`, l: R`$s=20 m$`, w: R`Fläche: $4 m/s\cdot 5 s$`, p: '4*m/s*5*s', min: 1, bild: tv(8, 1, 6, 1, [[[0, 4], [7, 4]]]) },
      { a: R`Der Graph im t-v-Diagramm fällt bis auf null. Was macht der Körper?`, l: 'Er bremst bis zum Stand.', min: .5 },
      { a: R`Ein Graph im t-v-Diagramm verläuft waagerecht bei $v=6 m/s$. Wie groß ist die Beschleunigung?`, l: R`$0 m/s^2$`, p: '(6-6)*m/s**2', min: .5 },
      { a: R`Pia sieht im t-v-Diagramm eine waagerechte Gerade bei $v=3 m/s$ und sagt: „Der Körper steht.“ **Korrigiere**.`, l: R`Er bewegt sich gleichförmig mit $3 m/s$.`, w: 'Achsen beachten: t-v, nicht t-s', min: 1, afb: 2 },
    ],
    [
      { a: R`In welchem Zeitraum beschleunigt der Körper, in welchem bremst er?`, l: R`beschleunigt: $0 s$ bis $2 s$, bremst: $6 s$ bis $10 s$`, min: 1, bild: tv(10, 1, 12, 2, [[[0, 0], [2, 8], [6, 8], [10, 0]]]) },
      { a: R`Ein Körper wird in $4 s$ gleichmäßig von $0 m/s$ auf $10 m/s$ schneller. Welchen Weg legt er dabei zurück?`, l: R`$20 m$`, w: R`Dreiecksfläche: $\frac{1}{2}\cdot 4 s\cdot 10 m/s$`, p: '4*s*10*m/s/2', min: 1.5, afb: 2 },
      { a: R`Zwei Geraden im t-v-Diagramm beginnen im Ursprung. Eine ist steiler. Was weißt du über diesen Körper?`, l: 'Er hat die größere Beschleunigung.', min: .5 },
    ],
  ] },
  { id: 'kraft', name: 'Kraft und Bewegungsänderung', saetze: [
    [
      { a: R`**Ergänze:** Wirkt auf einen Körper keine Gesamtkraft, dann …`, l: '… bleibt er in Ruhe oder bewegt sich gleichförmig geradeaus.', min: .5 },
      { a: R`**Gib** den Zusammenhang zwischen Kraft, Masse und Beschleunigung **an**.`, l: R`$F=m\cdot a$`, min: .5 },
      { a: R`Ein Wagen mit $2 kg$ soll mit $3 m/s^2$ beschleunigt werden. **Berechne** die nötige Kraft.`, l: R`$F=6 N$`, p: '2*kg*3*m/s**2', min: .5 },
      { a: R`Ein Auto fährt konstant $50 km/h$ geradeaus. Wie groß ist die Gesamtkraft auf das Auto? **Begründe**.`, l: R`$0 N$, Antriebskraft und Reibungskräfte gleichen sich aus.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Auf welche drei Arten kann eine Kraft die Bewegung eines Körpers ändern?`, l: 'schneller machen, bremsen, die Richtung ändern', min: .5 },
      { a: R`**Berechne** die Beschleunigung, die der Wagen mit der Masse $5 kg$ erfährt.`, l: R`$a=2 m/s^2$`, w: R`$F=15 N-5 N=10 N$`, p: '(15*N-5*N)/(5*kg)', min: 1.5, afb: 2,
        bild: { punkte: { A: [0, 0], B: [2, 0], C: [2, 1.2], D: [0, 1.2], L: [0, .6], R: [2, .6], F: [5, .6], G: [-1, .6] }, linien: ['AB', 'BC', 'CD', 'DA'], pfeile: ['RF', 'LG'], texte: { 'RF<': '15 N', 'LG': '5 N' } } },
      { a: R`Gleiche Kraft, doppelte Masse: Wie ändert sich die Beschleunigung?`, l: 'Sie halbiert sich.', w: R`$a=\frac{F}{m}$`, min: .5 },
      { a: R`Welche Masse wird durch die Kraft $20 N$ mit $4 m/s^2$ beschleunigt?`, l: R`$5 kg$`, w: R`$m=\frac{F}{a}$`, p: '20*N/(4*m/s**2)', min: 1 },
    ],
    [
      { a: R`Ein Bus bremst stark. Warum fallen stehende Fahrgäste nach vorn?`, l: 'Wegen ihrer Trägheit bewegen sie sich zunächst weiter.', min: 1 },
      { a: R`Ein Puck gleitet reibungsfrei über Eis. Emil sagt: „Er braucht eine Kraft, um in Bewegung zu bleiben.“ **Korrigiere**.`, l: 'Ohne Gesamtkraft gleitet er mit konstanter Geschwindigkeit weiter.', min: 1, afb: 2 },
      { a: R`Ein Auto mit $1000 kg$ bremst mit $5 m/s^2$. Wie groß ist die Bremskraft?`, l: R`$5000 N$`, p: '1000*kg*5*m/s**2', min: .5 },
      { a: R`Welche Einheit ist gleich $1 kg\cdot 1 m/s^2$?`, l: R`$1 N$ (Newton)`, p: '1*kg*1*m/s**2', min: .5 },
    ],
  ] },
] });
})();

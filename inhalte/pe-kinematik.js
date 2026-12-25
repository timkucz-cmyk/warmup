/* Physik E – Kinematik. Datenformat: README.md */
'use strict';
(() => {
const gr = (nx, ny) => (x, ex, y, ey, mehr) => ({ graph: { x: [0, x], y: [0, y], ex, ey, nx, ny, ...mehr } });
const ts = gr('$t$ in s', '$s$ in m'), tv = gr('$t$ in s', '$v$ in m/s'), xy = gr('$x$ in m', '$y$ in m');

WARMUP.thema('pe-kinematik', { unterthemen: [
  { id: 'gleichfoermig', name: 'Gleichförmige Bewegung', saetze: [
    [
      { a: R`**Geben Sie** das Zeit-Ort-Gesetz der gleichförmigen Bewegung mit Startort $s_0$ **an**.`, l: R`$s(t)=v\cdot t+s_0$`, min: .5 },
      { a: R`Ein Zug fährt konstant $40 m/s$. Wie weit kommt er in $1,5 min$?`, l: R`$3600 m$`, w: R`$40 m/s\cdot 90 s$`, p: '40*m/s*1.5*min', min: 1 },
      { a: R`**Rechnen Sie** $108 km/h$ in $\text{m/s}$ **um**.`, l: R`$30 m/s$`, w: R`$108:3,6$`, p: '108*km/h', min: 1 },
      { a: R`Was bedeutet eine negative Geschwindigkeit bei einer geradlinigen Bewegung?`, l: 'Der Körper bewegt sich entgegen der positiven Richtung.', min: .5 },
    ],
    [
      { a: R`Wann und wo treffen sich die Körper A und B?`, l: R`nach $4 s$ bei $8 m$`, w: 'Schnittpunkt der Graphen', p: '(12*m/(12*m/(6*s)+10*m/(10*s)),12*m/(6*s)*4*s)', min: .5,
        bild: ts(10, 1, 14, 2, { linien: [[[0, 0], [6, 12]], [[0, 12], [10, 2]]], punkte: { A: [6, 12], B: [10, 2] } }) },
      { a: R`**Geben Sie** die Gleichung für die mittlere Geschwindigkeit in einem Zeitintervall $\Delta t$ **an**.`, l: R`$\overline{v}=\frac{\Delta s}{\Delta t}$`, min: .5 },
      { a: R`Ein Körper startet bei $s_0=20 m$ und bewegt sich mit $v=-4 m/s$. Wann ist er bei $s=0$?`, l: R`nach $5 s$`, w: R`$20 m-4 m/s\cdot t=0$`, p: '20*m/(4*m/s)', min: 1 },
      { a: R`Jana fährt $60 km$ mit $60 km/h$ und danach $60 km$ mit $30 km/h$. Sie sagt: „Im Mittel $45 km/h$.“ **Korrigieren Sie**.`, l: R`$40 km/h$`, w: R`$120 km$ in $1 h+2 h=3 h$`, p: '(60*km+60*km)/(60*km/(60*km/h)+60*km/(30*km/h))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Bewegung ist geradlinig gleichförmig?`, wahl: ['Eine Kugel rollt eine Rampe hinab.', 'Ein Fallschirm sinkt senkrecht mit konstanter Geschwindigkeit.', 'Ein Karussell dreht sich mit konstantem Tempo.'], l: R`B: Fallschirm mit konstanter Geschwindigkeit`, w: 'Bei C ändert sich die Richtung.', min: 1 },
      { a: R`Ein Auto fährt $90 km/h$. Wie weit fährt es in $1 s$ Reaktionszeit?`, l: R`$25 m$`, w: R`$90 km/h=25 m/s$`, p: '90*km/h*1*s', min: 1 },
      { a: R`Ein Ruf kommt nach $2 s$ als Echo von einer Felswand zurück (Schall: $340 m/s$). Wie weit ist die Wand entfernt?`, l: R`$340 m$`, w: R`Der Schall läuft hin und zurück: $1 s$ je Weg.`, p: '340*m/s*2*s/2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'beschleunigung', name: 'Beschleunigung', saetze: [
    [
      { a: R`Wie ist die Beschleunigung festgelegt? **Geben Sie** die Gleichung **an**.`, l: R`$a=\frac{\Delta v}{\Delta t}$`, min: .5 },
      { a: R`Ein Auto beschleunigt in $5 s$ von $0$ auf $20 m/s$. **Berechnen Sie** die mittlere Beschleunigung.`, l: R`$4 m/s^2$`, p: '20*m/s/(5*s)', min: .5 },
      { a: R`Was bedeutet $a=3 m/s^2$ in Worten?`, l: R`Die Geschwindigkeit nimmt in jeder Sekunde um $3 m/s$ zu.`, min: 1 },
      { a: R`Ein Rad bremst in $2 s$ von $8 m/s$ bis zum Stillstand. Tarek sagt: „$a=4 m/s^2$.“ **Korrigieren Sie**.`, l: R`$a=-4 m/s^2$`, w: R`$\Delta v=0-8 m/s$ ist negativ.`, p: '(0-8*m/s)/(2*s)', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Körper startet aus der Ruhe mit konstanter Beschleunigung $a$. **Geben Sie** $v(t)$ und $s(t)$ **an**.`, l: R`$v=a\cdot t$ und $s=\frac{1}{2}\cdot a\cdot t^2$`, min: .5 },
      { a: R`Ein Körper startet aus der Ruhe mit $a=2 m/s^2$. **Berechnen Sie** den Weg nach $6 s$.`, l: R`$36 m$`, w: R`$\frac{1}{2}\cdot 2 m/s^2\cdot 36 s^2$`, p: '2*m/s**2*(6*s)**2/2', min: 1 },
      { a: R`Ein Zug fährt mit $0,5 m/s^2$ an. Nach welcher Zeit ist er $20 m/s$ schnell?`, l: R`nach $40 s$`, w: R`$t=\frac{v}{a}$`, p: '20*m/s/(0.5*m/s**2)', min: 1 },
      { a: R`Start aus der Ruhe, konstante Beschleunigung: Wie ändert sich der Weg bei doppelter Fahrzeit?`, l: 'Er wird viermal so lang.', w: R`$s$ ist proportional zu $t^2$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Körper startet aus der Ruhe. Welche Gleichung verbindet $v$, $a$ und $s$ ohne die Zeit?`, l: R`$v^2=2\cdot a\cdot s$`, min: .5 },
      { a: R`Ein Auto bremst aus $20 m/s$ mit $5 m/s^2$ (Betrag). **Berechnen Sie** den Bremsweg.`, l: R`$40 m$`, w: R`$s=\frac{v^2}{2a}$`, p: '(20*m/s)**2/(2*5*m/s**2)', min: 1 },
      { a: R`Ein Auto fährt doppelt so schnell und bremst mit gleicher Beschleunigung. Der Bremsweg ist dann …`, wahl: ['doppelt so lang', 'gleich lang', 'viermal so lang'], l: 'C: viermal so lang', w: R`$s$ ist proportional zu $v^2$.`, min: 1 },
      { a: R`Kann ein Körper die Geschwindigkeit $0$ haben und trotzdem beschleunigt sein?`, l: 'Ja, z. B. ein senkrecht hochgeworfener Ball im höchsten Punkt.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** die Einheit der Beschleunigung und wie sie entsteht.`, l: R`$\frac{\text{m}}{\text{s}^2}$, nämlich $\frac{\text{m}}{\text{s}}$ geteilt durch $\text{s}$`, min: .5 },
      { a: R`Ein Auto fährt $10 m/s$ und beschleunigt $3 s$ lang mit $2 m/s^2$. Wie schnell ist es dann?`, l: R`$16 m/s$`, w: R`$v=v_0+a\cdot t$`, p: '10*m/s+2*m/s**2*3*s', min: 1 },
      { a: R`Ein Rad fährt $5 m/s$ und beschleunigt $4 s$ lang mit $1 m/s^2$. **Berechnen Sie** den Weg in dieser Zeit.`, l: R`$28 m$`, w: R`$20 m+8 m$`, p: '5*m/s*4*s+1*m/s**2*(4*s)**2/2', min: 1 },
      { a: R`Ein Flugzeug beschleunigt aus der Ruhe mit $3 m/s^2$ und hebt bei $60 m/s$ ab. Wie lang ist die Startstrecke?`, l: R`$600 m$`, w: R`$s=\frac{v^2}{2a}=\frac{3600}{6} m$`, p: '(60*m/s)**2/(2*3*m/s**2)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'diagramme', name: 'Diagramme', saetze: [
    [
      { a: R`**Bestimmen Sie** die Beschleunigung in den ersten $4 s$.`, l: R`$2 m/s^2$`, w: R`Steigung $\frac{8 m/s}{4 s}$`, p: '8*m/s/(4*s)', min: 1, bild: tv(10, 1, 10, 2, { linien: [[[0, 0], [4, 8], [8, 8], [10, 0]]] }) },
      { a: R`Was gibt die Steigung im t-v-Diagramm an?`, l: 'die Beschleunigung', min: .5 },
      { a: R`Was gibt die Fläche unter dem Graphen im t-v-Diagramm an?`, l: 'den zurückgelegten Weg', min: .5 },
      { a: R`Wie sieht das t-a-Diagramm einer gleichmäßig beschleunigten Bewegung aus?`, l: 'waagerechte Gerade (parallel zur t-Achse)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** den Weg in den dargestellten $6 s$.`, l: R`$30 m$`, w: R`Dreieck $6 m$, Rechteck $24 m$`, p: '6*m/s*2*s/2+6*m/s*(6*s-2*s)', min: 1, bild: tv(8, 1, 8, 2, { linien: [[[0, 0], [2, 6], [6, 6]]] }) },
      { a: R`Der Graph im t-s-Diagramm ist ein Stück einer Parabel. Welche Bewegung liegt vor?`, l: 'eine gleichmäßig beschleunigte Bewegung', min: .5 },
      { a: R`Wie bestimmt man die Momentangeschwindigkeit aus einem gekrümmten t-s-Graphen?`, l: 'als Steigung der Tangente an der Stelle', min: .5 },
      { a: R`Der t-v-Graph verläuft waagerecht unterhalb der t-Achse. Lin sagt: „Der Körper bremst.“ **Korrigieren Sie**.`, l: 'Er bewegt sich gleichförmig entgegen der positiven Richtung.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Körper startet aus der Ruhe. **Bestimmen Sie** die konstante Beschleunigung mit dem Punkt $P$.`, l: R`$1 m/s^2$`, w: R`$a=\frac{2\cdot s}{t^2}=\frac{16 m}{16 s^2}$`, p: '2*8*m/(4*s)**2', min: 1.5, afb: 2, bild: ts(6, 1, 10, 2, { f: [(x) => x * x / 2], punkte: { P: [4, 8] } }) },
      { a: R`Im t-v-Diagramm fällt der Graph geradlinig bis zur t-Achse. Der Körper …`, wahl: ['fährt bergab.', 'bremst gleichmäßig bis zum Stillstand.', 'fährt gleichförmig zum Start zurück.'], l: 'B: bremst gleichmäßig bis zum Stillstand', min: 1 },
      { a: R`Der t-v-Graph verläuft waagerecht bei $12 m/s$. **Berechnen Sie** den Weg in $5 s$.`, l: R`$60 m$`, w: 'Rechteckfläche', p: '12*m/s*5*s', min: .5 },
    ],
  ] },
  { id: 'fall', name: 'Freier Fall', saetze: [
    [
      { a: R`**Geben Sie** die Gleichungen für Fallgeschwindigkeit und Fallstrecke beim freien Fall **an**.`, l: R`$v=g\cdot t$ und $s=\frac{1}{2}\cdot g\cdot t^2$`, min: .5 },
      { a: R`Ein Stein fällt $3 s$ frei. **Berechnen Sie** die Fallstrecke ($g=10 m/s^2$).`, l: R`$45 m$`, w: R`$5 m/s^2\cdot 9 s^2$`, p: '10*m/s**2*(3*s)**2/2', min: 1 },
      { a: R`Feder und Eisenkugel fallen im Vakuum aus gleicher Höhe. Was kommt zuerst an?`, l: 'beide gleichzeitig', w: R`Die Beschleunigung $g$ hängt nicht von der Masse ab.`, min: .5 },
      { a: R`Ein Stein fällt $20 m$ tief. Wie lange dauert der freie Fall ($g=10 m/s^2$)?`, l: R`$2 s$`, w: R`$t^2=\frac{2\cdot s}{g}=4 s^2$`, p: 'sqrt(2*20*m/(10*m/s**2))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Unter welcher Bedingung spricht man vom freien Fall?`, l: 'Nur die Gewichtskraft wirkt, kein Luftwiderstand.', min: .5 },
      { a: R`Eine Kugel fällt frei aus der Ruhe. Wie schnell ist sie nach $1,5 s$ ($g=10 m/s^2$)?`, l: R`$15 m/s$`, p: '10*m/s**2*1.5*s', min: .5 },
      { a: R`Mit welcher Geschwindigkeit trifft man beim Sprung vom $5 m$ hohen Turm auf das Wasser ($g=10 m/s^2$, ohne Luftwiderstand)?`, l: R`$10 m/s$`, w: R`$v^2=2\cdot g\cdot s=100 m^2/s^2$`, p: 'sqrt(2*10*m/s**2*5*m)', min: 1 },
      { a: R`Emre sagt: „In der doppelten Zeit fällt ein Körper doppelt so tief.“ **Korrigieren Sie**.`, l: 'Er fällt viermal so tief.', w: R`$s$ ist proportional zu $t^2$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Die Tabelle gehört zu einem freien Fall. **Ergänzen Sie** den fehlenden Wert.`, l: R`$20 m$`, w: R`doppelte Zeit, vierfache Strecke: $4\cdot 5 m$`, p: '5*m*2**2', min: .5, bild: { tabelle: [['$t$ in s', '0', '1', '2', '3'], ['$s$ in m', '0', '5', '?', '45']] } },
      { a: R`Ein Ball wird mit $20 m/s$ senkrecht nach oben geworfen. Wie lange steigt er ($g=10 m/s^2$)?`, l: R`$2 s$`, w: R`$t=\frac{v_0}{g}$`, p: '20*m/s/(10*m/s**2)', min: 1 },
      { a: R`Ein Ball fliegt senkrecht nach oben. Seine Beschleunigung im höchsten Punkt ist …`, wahl: ['null', R`$g$, nach unten gerichtet`, R`$g$, nach oben gerichtet`], l: R`B: $g$, nach unten gerichtet`, w: 'Die Gewichtskraft wirkt die ganze Zeit.', min: 1, afb: 2 },
      { a: R`Auf dem Mond ist die Fallbeschleunigung $1,6 m/s^2$. Wie schnell ist ein Hammer nach $5 s$ Fall?`, l: R`$8 m/s$`, p: '1.6*m/s**2*5*s', min: 1 },
    ],
  ] },
  { id: 'wurf', name: 'Waagerechter Wurf', saetze: [
    [
      { a: R`Aus welchen zwei Bewegungen setzt sich der waagerechte Wurf zusammen?`, l: 'waagerecht gleichförmige Bewegung, senkrecht freier Fall', min: .5 },
      { a: R`**Geben Sie** für den waagerechten Wurf den waagerechten Weg $x(t)$ und die Fallstrecke $s_y(t)$ **an**.`, l: R`$x=v_0\cdot t$ und $s_y=\frac{1}{2}\cdot g\cdot t^2$`, min: 1 },
      { a: R`Eine Kugel wird fallen gelassen, eine zweite gleichzeitig aus gleicher Höhe waagerecht abgeworfen. Welche ist ohne Luftwiderstand zuerst unten?`, l: 'beide gleichzeitig', w: 'Die senkrechte Bewegung ist bei beiden gleich.', min: 1 },
      { a: R`Eine Kugel wird in $5 m$ Höhe waagerecht mit $3 m/s$ abgeworfen. Wie weit fliegt sie ($g=10 m/s^2$)?`, l: R`$3 m$`, w: R`Fallzeit $1 s$`, p: '3*m/s*sqrt(2*5*m/(10*m/s**2))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** die Abwurfgeschwindigkeit ($g=10 m/s^2$).`, l: R`$10 m/s$`, w: R`$20 m$ tief in $2 s$, dabei $20 m$ weit`, p: '20*m/sqrt(2*20*m/(10*m/s**2))', min: 1.5, afb: 2, bild: xy(25, 5, 25, 5, { f: [(x) => 20 - x * x / 20], punkte: { ' ': [0, 20], '  ': [20, 0] } }) },
      { a: R`Welche Form hat die Bahn beim waagerechten Wurf ohne Luftwiderstand?`, l: 'Parabel (halber Parabelbogen)', min: .5 },
      { a: R`Wie ändert sich beim waagerechten Wurf die waagerechte Geschwindigkeit (ohne Luftwiderstand)?`, l: 'gar nicht, waagerecht wirkt keine Kraft', min: .5 },
      { a: R`Ein Ball wird waagerecht geworfen. Wie groß ist seine senkrechte Geschwindigkeit nach $0,5 s$ ($g=10 m/s^2$)?`, l: R`$5 m/s$`, p: '10*m/s**2*0.5*s', min: .5 },
    ],
    [
      { a: R`Wovon hängt die Flugzeit beim waagerechten Wurf ab (ohne Luftwiderstand)?`, l: R`von Abwurfhöhe und $g$, nicht von $v_0$ oder Masse`, min: .5 },
      { a: R`Bei einem Wurf ist gerade $v_x=6 m/s$ und $v_y=8 m/s$. **Berechnen Sie** den Betrag der Geschwindigkeit.`, l: R`$10 m/s$`, w: R`$\sqrt{36+64}$`, p: 'sqrt((6*m/s)**2+(8*m/s)**2)', min: 1 },
      { a: R`Die Abwurfgeschwindigkeit wird beim waagerechten Wurf verdoppelt, die Höhe bleibt gleich. Ohne Luftwiderstand ist die Wurfweite …`, wahl: ['doppelt so groß', 'viermal so groß', 'unverändert'], l: 'A: doppelt so groß', w: 'Die Flugzeit bleibt gleich.', min: 1 },
      { a: R`Ein Flugzeug fliegt gleichförmig und wirft ein Paket ab. Wo sieht der Pilot das Paket (ohne Luftwiderstand)?`, l: 'immer senkrecht unter dem Flugzeug', w: 'Beide haben dieselbe waagerechte Geschwindigkeit.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'bezug', name: 'Bezugssysteme', saetze: [
    [
      { a: R`Wozu braucht man ein Bezugssystem, um eine Bewegung zu beschreiben?`, l: 'Ort und Geschwindigkeit gelten nur bezogen auf etwas, z. B. den Boden.', min: 1 },
      { a: R`Ein Zug fährt $30 m/s$. Eine Person geht darin mit $1 m/s$ in Fahrtrichtung. Wie schnell ist sie gegenüber dem Gleis?`, l: R`$31 m/s$`, p: '30*m/s+1*m/s', min: .5 },
      { a: R`Ein Schiff fährt $8 m/s$. Ein Kind läuft an Deck mit $3 m/s$ zum Heck. Wie schnell ist es gegenüber dem Wasser?`, l: R`$5 m/s$ in Fahrtrichtung des Schiffs`, p: '8*m/s-3*m/s', min: .5 },
      { a: R`Zwei Autos fahren mit je $50 km/h$ aufeinander zu. Wie schnell nähert sich das eine aus Sicht des anderen?`, l: R`mit $100 km/h$`, p: '2*50*km/h', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Boot fährt mit $4 m/s$ quer zur Strömung ($3 m/s$). Wie schnell ist es gegenüber dem Ufer?`, l: R`$v=5 m/s$`, w: R`$\sqrt{16+9}$`, p: 'sqrt((4*m/s)**2+(3*m/s)**2)', min: 1,
        bild: { punkte: { A: [0, 0], B: [0, 4], C: [3, 4] }, pfeile: ['AB', 'BC', 'AC'], rechts: ['ABC'], texte: { AB: '$4 m/s$', BC: '$3 m/s$', AC: '$v$' } } },
      { a: R`Was ist ein Inertialsystem?`, l: 'ein Bezugssystem, in dem der Trägheitssatz gilt', min: .5 },
      { a: R`Eine Frau sitzt im fahrenden Zug. Ist sie in Ruhe oder in Bewegung?`, l: 'beides: in Ruhe zum Zug, in Bewegung zum Bahnsteig', min: 1 },
      { a: R`Im gleichförmig fahrenden Zug wirft Bilal einen Ball senkrecht hoch. Welche Bahn sieht eine Person am Bahnsteig?`, l: 'eine Parabel', w: 'Der Ball bewegt sich zusätzlich waagerecht mit dem Zug.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

/* Physik E – Kreisbewegung. Datenformat: README.md */
'use strict';
(() => {
WARMUP.thema('pe-kreisbewegung', { unterthemen: [
  { id: 'periode', name: 'Periodendauer und Frequenz', saetze: [
    [
      { a: R`**Geben Sie** den Zusammenhang zwischen Frequenz $f$ und Periodendauer $T$ **an**.`, l: R`$f=\frac{1}{T}$`, min: .5 },
      { a: R`Ein Karussell braucht $5 s$ für einen Umlauf. **Berechnen Sie** die Frequenz.`, l: R`$0,2 Hz$`, w: R`$\frac{1}{5 s}$`, p: '1/(5*s)', min: 1 },
      { a: R`Ein Rad dreht sich in $1 min$ genau $30$-mal. **Berechnen Sie** die Frequenz.`, l: R`$0,5 Hz$`, w: R`$30:60 s$`, p: '30/(1*min)', min: 1 },
      { a: R`Die Frequenz einer Drehung verdoppelt sich. Was passiert mit der Periodendauer?`, l: 'Sie halbiert sich.', min: .5 },
    ],
    [
      { a: R`Was gibt die Periodendauer $T$ einer Kreisbewegung an?`, l: 'die Zeit für einen vollen Umlauf', min: .5 },
      { a: R`Ein Motor macht $1200$ Umdrehungen pro Minute. **Berechnen Sie** die Frequenz.`, l: R`$20 Hz$`, w: R`$1200:60 s$`, p: '1200/(60*s)', min: 1 },
      { a: R`Eine Bohrmaschine dreht mit $50 Hz$. Wie lange dauert eine Umdrehung?`, l: R`$0,02 s$`, w: R`$T=\frac{1}{f}$`, p: '1/(50*Hz)', min: 1 },
      { a: R`Welche Periodendauer in Sekunden hat der Minutenzeiger einer Uhr?`, l: R`$3600 s$`, w: 'Ein Umlauf dauert eine Stunde.', p: '60*min', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt die Höhe einer Gondel im Riesenrad. **Lesen Sie** die Periodendauer **ab**.`, l: R`$T=20 s$`, w: 'Abstand zweier Hochpunkte', p: '30*s-10*s', min: 1,
        bild: { graph: { x: [0, 40], y: [0, 25], ex: 5, ey: 5, nx: '$t$ in s', ny: '$h$ in m', f: [(t) => 10 - 10 * Math.cos(Math.PI * t / 10)], punkte: { ' ': [10, 20], '  ': [30, 20] } } } },
      { a: R`**Drücken Sie** die Einheit Hertz mit der Einheit Sekunde **aus**.`, l: R`$1 Hz=1 s^{-1}$, also eine Umdrehung pro Sekunde`, p: '1*Hz', min: .5 },
      { a: R`Zwei Kinder sitzen auf einem Karussell, eins innen, eins außen. **Vergleichen Sie** ihre Periodendauern.`, l: 'Sie sind gleich.', min: .5 },
      { a: R`Man misst $10$ Umläufe in $8 s$. **Berechnen Sie** die Periodendauer.`, l: R`$T=0,8 s$`, w: R`Der Messfehler verteilt sich auf $10$ Umläufe.`, p: '8*s/10', min: 1 },
    ],
  ] },
  { id: 'geschwindigkeit', name: 'Bahn- und Winkelgeschwindigkeit', saetze: [
    [
      { a: R`**Geben Sie** die Bahngeschwindigkeit mit Radius $r$ und Periodendauer $T$ **an**.`, l: R`$v=\frac{2\pi\cdot r}{T}$`, min: .5 },
      { a: R`**Geben Sie** die Winkelgeschwindigkeit $\omega$ mit der Periodendauer $T$ **an**.`, l: R`$\omega=\frac{2\pi}{T}$`, min: .5 },
      { a: R`Ein Körper kreist mit $r=2 m$ und $T=4 s$. **Geben Sie** $v$ als Vielfaches von $\pi$ **an**.`, l: R`$v=\pi m/s$`, w: R`$\frac{2\pi\cdot 2 m}{4 s}$`, p: '2*pi*2*m/(4*s)', min: 1 },
      { a: R`Warum ist eine Kreisbewegung mit konstantem Tempo eine beschleunigte Bewegung?`, l: 'Die Richtung der Geschwindigkeit ändert sich ständig.', min: 1, afb: 2 },
    ],
    [
      { a: R`Die Punkte A und B sitzen auf derselben Drehscheibe. Welcher hat die größere Bahngeschwindigkeit, welcher die größere Winkelgeschwindigkeit?`, l: R`$v$: B ist schneller; $\omega$: bei beiden gleich`, min: 1,
        bild: { punkte: { M: [0, 0], A: [0, 1], B: [2, 0] }, kreise: [['M', 1], ['M', 2]], dots: 'MAB', namen: { M: 'M', A: 'A', B: 'B' } } },
      { a: R`Wie hängen Bahngeschwindigkeit und Winkelgeschwindigkeit zusammen?`, l: R`$v=\omega\cdot r$`, min: .5 },
      { a: R`Eine Scheibe dreht sich mit $\omega=5 s^{-1}$. **Berechnen Sie** die Bahngeschwindigkeit im Abstand $0,4 m$ von der Achse.`, l: R`$2 m/s$`, p: '5/s*0.4*m', min: 1 },
      { a: R`**Geben Sie** einen Viertelkreis ($90°$) im Bogenmaß **an**.`, l: R`$\frac{\pi}{2}$`, p: 'grad(90)', min: .5 },
    ],
    [
      { a: R`Eine Kugel kreist an einer Schnur. Die Schnur reißt. Von oben gesehen fliegt die Kugel …`, wahl: ['radial nach außen.', 'auf einer Spirale nach außen.', 'geradeaus in Richtung der Tangente.'], l: 'C: geradeaus in Richtung der Tangente', w: 'Trägheitssatz', min: 1 },
      { a: R`Ein Rad ($r=0,3 m$) rollt mit $6 m/s$. **Berechnen Sie** die Winkelgeschwindigkeit.`, l: R`$20 s^{-1}$`, w: R`$\omega=\frac{v}{r}$`, p: '6*m/s/(0.3*m)', min: 1 },
      { a: R`Welche Richtung hat die Bahngeschwindigkeit bei der Kreisbewegung?`, l: 'tangential, senkrecht zum Radius', min: .5 },
      { a: R`Zwei Räder drehen mit gleicher Periodendauer. Rad 2 hat den dreifachen Radius. **Vergleichen Sie** die Bahngeschwindigkeiten am Rand.`, l: 'Bei Rad 2 ist sie dreimal so groß.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'zentripetal', name: 'Zentripetalkraft', saetze: [
    [
      { a: R`**Geben Sie** die Zentripetalkraft mit $m$, $v$ und $r$ **an**.`, l: R`$F_Z=\frac{m\cdot v^2}{r}$`, min: .5 },
      { a: R`Ein Körper ($2 kg$) kreist mit $3 m/s$ auf einem Kreis mit $r=0,5 m$. **Berechnen Sie** die Zentripetalkraft.`, l: R`$36 N$`, w: R`$\frac{2\cdot 9}{0,5} N$`, p: '2*kg*(3*m/s)**2/(0.5*m)', min: 1 },
      { a: R`Wohin zeigt die Zentripetalkraft?`, l: 'zum Mittelpunkt der Kreisbahn', min: .5 },
      { a: R`Ein Körper kreist auf gleicher Bahn doppelt so schnell. Wie ändert sich die nötige Zentripetalkraft?`, l: 'Sie wird viermal so groß.', w: R`$F_Z$ ist proportional zu $v^2$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Der Körper bewegt sich gleichförmig auf dem Kreis. Welcher Pfeil zeigt die resultierende Kraft?`, l: 'Pfeil 2', w: 'Pfeil 1 zeigt die Richtung der Geschwindigkeit.', min: .5,
        bild: { punkte: { M: [0, 0], K: [0, 2], A: [1.3, 2], B: [0, 1], C: [0, 3] }, kreise: [['M', 2]], pfeile: ['KA', 'KB', 'KC'], dots: 'MK', namen: { A: '1', B: '2', C: '3' }, hoch: 6 } },
      { a: R`**Geben Sie** die Zentripetalkraft mit $m$, $\omega$ und $r$ **an**.`, l: R`$F_Z=m\cdot\omega^2\cdot r$`, min: .5 },
      { a: R`Ein Körper ($0,5 kg$) kreist mit $\omega=4 s^{-1}$ im Abstand $2 m$. **Berechnen Sie** die Zentripetalkraft.`, l: R`$16 N$`, w: R`$0,5\cdot 16\cdot 2 N$`, p: '0.5*kg*(4/s)**2*2*m', min: 1 },
      { a: R`Flora sagt: „Zur Seilkraft kommt noch die Zentripetalkraft dazu.“ **Korrigieren Sie** (Kugel kreist waagerecht am Seil, ohne Gewichtskraft).`, l: 'Die Seilkraft selbst wirkt als Zentripetalkraft.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Ein Auto fährt mit $20 m/s$ durch eine Kurve mit $r=80 m$. **Berechnen Sie** die Zentripetalbeschleunigung.`, l: R`$5 m/s^2$`, w: R`$a_Z=\frac{v^2}{r}$`, p: '(20*m/s)**2/(80*m)', min: 1 },
      { a: R`Welche Kraft wirkt als Zentripetalkraft, wenn der Mond um die Erde kreist?`, l: 'die Gravitationskraft der Erde auf den Mond', min: .5 },
      { a: R`In welchem Bezugssystem muss man eine Zentrifugalkraft einführen?`, l: 'im mitrotierenden (beschleunigten) Bezugssystem', min: .5 },
      { a: R`Ändert die Zentripetalkraft bei der gleichförmigen Kreisbewegung die kinetische Energie? **Begründen Sie**.`, l: 'Nein, sie steht senkrecht zur Bewegung und verrichtet keine Arbeit.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Bei gleicher Bahngeschwindigkeit wird der Radius verdoppelt. Die nötige Zentripetalkraft …`, wahl: ['halbiert sich.', 'verdoppelt sich.', 'bleibt gleich.'], l: 'A: halbiert sich', w: R`$F_Z=\frac{m\cdot v^2}{r}$`, min: 1 },
      { a: R`**Stellen Sie** $F_Z=\frac{m\cdot v^2}{r}$ nach $r$ **um**.`, l: R`$r=\frac{m\cdot v^2}{F_Z}$`, min: .5 },
      { a: R`Eine Kugel ($1 kg$) kreist mit $r=2 m$ an einem Seil, das höchstens $50 N$ aushält. Bei welcher Geschwindigkeit reißt es (ohne Gewichtskraft)?`, l: R`über $10 m/s$`, w: R`$v^2=\frac{F\cdot r}{m}=100 m^2/s^2$`, p: 'sqrt(50*N*2*m/(1*kg))', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'anwendungen', name: 'Kurve, Looping, Kuppe', saetze: [
    [
      { a: R`Welche Kraft hält ein Auto in einer ebenen Kurve auf der Bahn?`, l: 'die Haftreibungskraft der Straße auf die Reifen', min: .5 },
      { a: R`Ein Auto ($1000 kg$) fährt mit $10 m/s$ durch eine Kurve mit $r=50 m$. **Berechnen Sie** die nötige Zentripetalkraft.`, l: R`$2000 N$`, w: R`$\frac{1000\cdot 100}{50} N$`, p: '1000*kg*(10*m/s)**2/(50*m)', min: 1 },
      { a: R`Warum muss man bei Nässe langsamer durch eine Kurve fahren?`, l: 'Die Haftreibungszahl ist kleiner, also auch die größtmögliche Zentripetalkraft.', min: 1 },
      { a: R`Eine ebene Kurve hat $r=80 m$, die Haftreibungszahl ist $0,5$. Wie schnell darf man höchstens fahren ($g=10 m/s^2$)?`, l: R`$20 m/s$`, w: R`$v^2=\mu\cdot g\cdot r=400 m^2/s^2$`, p: 'sqrt(0.5*10*m/s**2*80*m)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Ein Wagen fährt schnell durch einen Looping. **Nennen Sie** die Kräfte auf ihn im höchsten Punkt und ihre Richtung.`, l: 'Gewichtskraft und Normalkraft der Schiene, beide nach unten', min: 1 },
      { a: R`Welche Bedingung gilt im höchsten Punkt des Loopings, wenn der Wagen gerade noch die Schiene berührt?`, l: R`$F_G=F_Z$`, w: 'Die Normalkraft ist null.', min: .5 },
      { a: R`Ein Looping hat den Radius $10 m$. **Berechnen Sie** die Mindestgeschwindigkeit im höchsten Punkt ($g=10 m/s^2$).`, l: R`$10 m/s$`, w: R`$v^2=g\cdot r$`, p: 'sqrt(10*m/s**2*10*m)', min: 1 },
      { a: R`Wovon hängt die Mindestgeschwindigkeit im höchsten Punkt eines Loopings ab?`, wahl: ['nur von der Masse', 'nur vom Radius (bei gleichem $g$)', 'von Masse und Radius'], l: 'B: nur vom Radius', w: 'Die Masse kürzt sich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Auto fährt über eine runde Kuppe mit $r=40 m$. Ab welcher Geschwindigkeit hebt es ab ($g=10 m/s^2$)?`, l: R`ab $20 m/s$`, w: R`$v^2=g\cdot r=400 m^2/s^2$`, p: 'sqrt(10*m/s**2*40*m)', min: 1 },
      { a: R`Ein Kettenkarussell dreht sich schneller. Was passiert mit dem Winkel zwischen Kette und Senkrechter?`, l: 'Er wird größer.', min: .5 },
      { a: R`Warum verlässt das Wasser beim Schleudern die Wäsche durch die Löcher der Trommel?`, l: 'Am Loch fehlt die Zentripetalkraft, das Wasser fliegt tangential weiter.', min: 1 },
      { a: R`Warum sind schnell befahrene Kurven oft nach innen geneigt?`, l: 'Die Normalkraft hat dann eine Komponente zum Kurvenmittelpunkt.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

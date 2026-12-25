/* Physik Q1 – Elektromagnetische Wellen und Licht. Datenformat: README.md */
'use strict';
(() => {
// Intensität auf dem Schirm: f(x), x in mm oder cm
const schirm = (f, x, ex, nx) => ({ graph: { x: [-x, x], y: [0, 5], ex, ey: 1, nx, ny: '$I$', f: [f] } });
const sinc = (z) => Math.abs(z) < 1e-9 ? 1 : Math.sin(z) / z;

WARMUP.thema('pq1-licht', { unterthemen: [
  { id: 'spektrum', name: 'EM-Wellen und Spektrum', saetze: [
    [
      { a: R`Wie groß ist die Lichtgeschwindigkeit im Vakuum (gerundet)?`, l: R`$c\approx 3\cdot 10^8 m/s$`, min: .5 },
      { a: R`Ein UKW-Sender strahlt mit $100 MHz$ ($c=3\cdot 10^8 m/s$). **Berechnen Sie** die Wellenlänge.`, l: R`$\lambda=3 m$`, w: R`$\lambda=\frac{c}{f}$`, p: '3*10**8*m/s/(100*MHz)', min: 1 },
      { a: R`Welcher Wellenlängenbereich ist für Menschen sichtbar (ungefähr)?`, l: R`etwa $400 nm$ bis $750 nm$`, min: .5 },
      { a: R`**Ordnen Sie** nach steigender Frequenz: Röntgenstrahlung, Infrarot, Radiowellen, Ultraviolett.`, l: 'Radiowellen, Infrarot, Ultraviolett, Röntgenstrahlung', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche beiden Felder schwingen in einer elektromagnetischen Welle?`, l: 'elektrisches und magnetisches Feld', min: .5 },
      { a: R`Wie stehen $\vec{E}$, $\vec{B}$ und die Ausbreitungsrichtung einer elektromagnetischen Welle im Vakuum zueinander?`, l: 'paarweise senkrecht', min: .5 },
      { a: R`Grünes Licht hat $\lambda=500 nm$. **Berechnen Sie** die Frequenz mit $c=3\cdot 10^8 m/s$.`, l: R`$f=6\cdot 10^{14} Hz$`, w: R`$\frac{3\cdot 10^8}{5\cdot 10^{-7}} Hz$`, p: '3*10**8*m/s/(500*nm)', min: 1.5 },
      { a: R`Brauchen elektromagnetische Wellen ein Medium? **Begründen Sie** mit einem Beispiel.`, l: 'Nein, z. B. erreicht uns Sonnenlicht durch das Vakuum.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Farbe hat sichtbares Licht mit der größten, welche mit der kleinsten Wellenlänge?`, l: 'größte: rot, kleinste: violett', min: .5 },
      { a: R`Ein Mikrowellensender arbeitet mit $\lambda=3 cm$. **Berechnen Sie** die Frequenz mit $c=3\cdot 10^8 m/s$.`, l: R`$f=10^{10} Hz=10 GHz$`, w: R`$f=\frac{c}{\lambda}$`, p: '3*10**8*m/s/(3*cm)', min: 1.5 },
      { a: R`Welche Strahlung liegt im Spektrum direkt neben Rot, welche direkt neben Violett (beide unsichtbar)?`, l: 'neben Rot: Infrarot, neben Violett: Ultraviolett', min: .5 },
      { a: R`Sind Radiowellen Schallwellen? **Begründen Sie**.`, l: 'Nein, es sind elektromagnetische Wellen, sie brauchen kein Medium.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Art elektromagnetischer Strahlung hat die kürzeste Wellenlänge?`, wahl: ['Mikrowellen', 'Infrarot', 'Röntgenstrahlung'], l: 'C: Röntgenstrahlung', min: .5 },
      { a: R`Ein Funksignal läuft zu einem Satelliten in $36000 km$ Höhe ($c=3\cdot 10^8 m/s$). Wie lange braucht es für den Hinweg?`, l: R`$0,12 s$`, w: R`$\frac{3,6\cdot 10^7 m}{3\cdot 10^8 m/s}$`, p: '36000*km/(3*10**8*m/s)', min: 1.5, afb: 2 },
      { a: R`Was haben Radiowellen, Licht und Gammastrahlung im Vakuum gemeinsam?`, l: R`die Ausbreitungsgeschwindigkeit $c$`, min: .5 },
      { a: R`Licht einer bestimmten Farbe geht von Luft in Glas über. Wie ändern sich Frequenz und Wellenlänge?`, l: 'Die Frequenz bleibt gleich, die Wellenlänge wird kleiner.', min: 1 },
    ],
  ] },
  { id: 'doppelspalt', name: 'Doppelspalt', saetze: [
    [
      { a: R`Was sieht man auf dem Schirm hinter einem Doppelspalt, der mit Laserlicht beleuchtet wird?`, l: 'abwechselnd helle und dunkle Streifen (Interferenzmuster)', min: .5 },
      { a: R`**Geben Sie** die Bedingung für das $k$-te Maximum beim Doppelspalt mit Spaltabstand $d$ und Winkel $\alpha$ **an**.`, l: R`$d\cdot\sin(\alpha)=k\cdot\lambda$`, min: .5 },
      { a: R`Doppelspalt: $d=0,3 mm$, Schirmabstand $e=2 m$, $\lambda=600 nm$. **Berechnen Sie** den Streifenabstand $a=\frac{\lambda\cdot e}{d}$.`, l: R`$a=4 mm$`, w: R`$\frac{6\cdot 10^{-7}\cdot 2}{3\cdot 10^{-4}} m$`, p: '600*nm*2*m/(0.3*mm)', min: 1.5 },
      { a: R`Rotes Laserlicht am Doppelspalt wird durch grünes ersetzt. Rücken die Maxima enger zusammen oder weiter auseinander?`, l: 'enger zusammen', w: 'Grün hat die kleinere Wellenlänge.', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt die Intensität hinter einem Doppelspalt. **Lesen Sie** den Abstand benachbarter Maxima **ab**.`, l: R`$2 mm$`, p: '2*mm', min: .5, bild: schirm((x) => 4 * Math.cos(Math.PI * x / 2) ** 2, 4, 1, '$x$ in mm') },
      { a: R`Welchen Gangunterschied haben die Wellen aus den beiden Spalten im Maximum 2. Ordnung?`, l: R`$2\cdot\lambda$`, min: .5 },
      { a: R`Der Spaltabstand eines Doppelspalts wird halbiert. Wie ändert sich der Streifenabstand auf dem Schirm (kleine Winkel)?`, l: 'Er verdoppelt sich.', w: R`$a=\frac{\lambda\cdot e}{d}$`, min: 1 },
      { a: R`Warum muss das Licht am Doppelspalt kohärent sein?`, l: 'Nur bei fester Phasenbeziehung bleibt das Interferenzmuster stehen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Eigenschaft des Lichts zeigt der Doppelspaltversuch?`, l: 'seine Welleneigenschaft (Interferenz)', min: .5 },
      { a: R`Am Doppelspalt ($d=0,5 mm$, Schirmabstand $e=1 m$) ist der Streifenabstand $a=1 mm$. **Berechnen Sie** $\lambda=\frac{a\cdot d}{e}$.`, l: R`$\lambda=500 nm$`, w: R`$\frac{10^{-3} m\cdot 5\cdot 10^{-4} m}{1 m}$`, p: '1*mm*0.5*mm/(1*m)', min: 1.5, afb: 2 },
      { a: R`Der Schirm hinter einem Doppelspalt wird doppelt so weit entfernt. Wie ändert sich der Streifenabstand?`, l: 'Er verdoppelt sich.', min: .5 },
      { a: R`Welcher Gangunterschied gehört zum ersten Minimum neben dem Hauptmaximum beim Doppelspalt?`, l: R`$\frac{\lambda}{2}$`, min: .5 },
    ],
    [
      { a: R`Bei einem Doppelspalt hält man einen der beiden Spalte zu. Was geschieht mit den feinen Interferenzstreifen?`, l: 'Sie verschwinden.', w: 'Es fehlt die zweite Welle.', min: 1 },
      { a: R`Liegt in der Mitte des Schirms hinter einem Doppelspalt ein Maximum oder ein Minimum?`, l: 'ein Maximum, der Gangunterschied ist null', min: .5 },
      { a: R`Der Abstand vom 1. Maximum links zum 1. Maximum rechts der Mitte ist $6 mm$. Wie groß ist der Abstand benachbarter Maxima?`, l: R`$3 mm$`, w: 'Dazwischen liegt das Hauptmaximum.', p: '6*mm/2', min: 1 },
      { a: R`**Bestimmen Sie** am Doppelspalt die Ordnung des Maximums mit dem Gangunterschied $1800 nm$ bei $\lambda=600 nm$.`, l: R`$k=3$`, w: R`$k=\frac{\Delta s}{\lambda}$`, p: '1800/600', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gitter', name: 'Optisches Gitter', saetze: [
    [
      { a: R`Was gibt die Gitterkonstante $g$ an?`, l: 'den Abstand benachbarter Spalte', min: .5 },
      { a: R`Ein Gitter hat $500$ Striche pro Millimeter. **Berechnen Sie** die Gitterkonstante.`, l: R`$g=2 µm$`, w: R`$\frac{1 mm}{500}$`, p: '1*mm/500', min: 1 },
      { a: R`**Geben Sie** die Bedingung für die Maxima beim Gitter **an**.`, l: R`$g\cdot\sin(\alpha)=k\cdot\lambda$`, min: .5 },
      { a: R`Ein Gitter mit $g=2 µm$ wird mit $\lambda=600 nm$ beleuchtet. Bis zu welcher Ordnung gibt es Maxima?`, l: R`bis $k=3$`, w: R`$\sin(\alpha)=k\cdot 0,3\leq 1$`, p: 'floor(2*um/(600*nm))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie unterscheiden sich die Maxima eines Gitters von denen eines Doppelspalts (gleicher Spaltabstand)?`, l: 'Sie sind schärfer und heller, liegen aber an denselben Stellen.', min: 1 },
      { a: R`Gitter mit $g=1 µm$, das 1. Maximum liegt bei $\alpha=30°$ ($\sin(30°)=0,5$). **Berechnen Sie** die Wellenlänge.`, l: R`$\lambda=500 nm$`, w: R`$\lambda=g\cdot\sin(\alpha)$`, p: '1*um*sin(grad(30))', min: 1 },
      { a: R`Ein Gitter wird durch eines mit mehr Strichen pro Millimeter ersetzt. Wie ändern sich die Winkel der Maxima?`, l: 'Sie werden größer.', w: R`$g$ ist kleiner.`, min: 1, afb: 2 },
      { a: R`Welche Farbe wird am Gitter in der 1. Ordnung stärker abgelenkt: Rot oder Blau?`, l: 'Rot', w: 'größere Wellenlänge', min: .5 },
    ],
    [
      { a: R`Ein Gitter hat $g=4 µm$. **Berechnen Sie** $\sin(\alpha)$ für das Maximum 2. Ordnung bei $\lambda=500 nm$.`, l: R`$\sin(\alpha)=0,25$`, w: R`$\frac{2\cdot 500 nm}{4000 nm}$`, p: '2*500*nm/(4*um)', min: 1.5 },
      { a: R`Wozu benutzt man ein optisches Gitter in der Messtechnik?`, l: 'zum Bestimmen von Wellenlängen (Spektroskopie)', min: .5 },
      { a: R`Welche zwei Messwerte braucht man beim Gitterversuch, um den Winkel eines Maximums zu berechnen?`, l: 'Abstand vom Hauptmaximum und Abstand Gitter–Schirm', w: R`$\tan(\alpha)=\frac{a}{e}$`, min: 1 },
      { a: R`Eine CD schillert im weißen Licht farbig. **Erklären Sie** das.`, l: 'Die Rillen wirken als Reflexionsgitter und trennen die Farben.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'weiss', name: 'Weißes Licht und Spektren', saetze: [
    [
      { a: R`Woraus besteht weißes Licht?`, l: 'aus Licht aller sichtbaren Wellenlängen (Farben)', min: .5 },
      { a: R`Weißes Licht fällt auf ein Gitter. Welche Farbe hat das Hauptmaximum 0. Ordnung? **Begründen Sie**.`, l: 'weiß, dort ist der Gangunterschied für alle Farben null', min: 1, afb: 2 },
      { a: R`Welche Farbe liegt im Gitterspektrum 1. Ordnung am weitesten innen (nahe der Mitte)?`, l: 'Violett', w: 'kleinste Wellenlänge', min: .5 },
      { a: R`Was ist der Unterschied zwischen einem kontinuierlichen Spektrum und einem Linienspektrum?`, l: 'kontinuierlich: alle Farben ohne Lücken; Linien: nur einzelne Wellenlängen', min: 1 },
    ],
    [
      { a: R`**Nennen Sie** zwei Möglichkeiten, weißes Licht in seine Farben zu zerlegen.`, l: 'Prisma und optisches Gitter', min: .5 },
      { a: R`Welche Farbe wird im Glasprisma am stärksten gebrochen?`, l: 'Violett', min: .5 },
      { a: R`Welches Spektrum hat eine Glühlampe, welches eine Natriumdampflampe?`, l: 'Glühlampe: kontinuierlich, Natriumdampflampe: Linienspektrum', min: 1 },
      { a: R`Rot wird am Gitter stärker, am Prisma schwächer abgelenkt als Blau. Welche zwei Effekte stecken dahinter?`, l: 'Gitter: Beugung und Interferenz, Prisma: Brechung (Dispersion)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie heißt die Abhängigkeit der Brechzahl von der Wellenlänge?`, l: 'Dispersion', min: .5 },
      { a: R`Welche Linie der Tabelle ist rot?`, l: 'Linie C', w: R`Rot beginnt bei etwa $620 nm$.`, min: .5, bild: { tabelle: [['Linie', 'A', 'B', 'C'], [R`$\lambda$`, '$434 nm$', '$486 nm$', '$656 nm$']] } },
      { a: R`Im Sonnenspektrum gibt es dunkle Linien (Fraunhoferlinien). Wie entstehen sie?`, l: 'Gase in der Sonnenatmosphäre absorbieren Licht bestimmter Wellenlängen.', min: 1, afb: 2 },
      { a: R`Am Gitter fallen bei gleichem Winkel ein Maximum 2. Ordnung ($600 nm$) und eines 3. Ordnung zusammen. **Berechnen Sie** dessen Wellenlänge.`, l: R`$400 nm$`, w: R`$2\cdot 600 nm=3\cdot\lambda$`, p: '2*600*nm/3', min: 1.5 },
    ],
  ] },
  { id: 'einzelspalt', name: 'Einzelspalt, Michelson', n: 'eN', saetze: [
    [
      { a: R`**Geben Sie** die Bedingung für das $k$-te Minimum am Einzelspalt der Breite $b$ **an**.`, l: R`$b\cdot\sin(\alpha)=k\cdot\lambda$ mit $k=1, 2, 3, …$`, min: 1 },
      { a: R`Der Einzelspalt wird schmaler gemacht. Wie ändert sich die Breite des Hauptmaximums?`, l: 'Es wird breiter.', min: .5 },
      { a: R`Ein Spiegel im Michelson-Interferometer wird verschoben, man zählt $100$ Maxima bei $\lambda=600 nm$. **Berechnen Sie** den Verschiebeweg.`, l: R`$30 µm$`, w: R`$100\cdot\frac{\lambda}{2}$`, p: '100*600*nm/2', min: 1.5, afb: 2 },
      { a: R`Wie entsteht das Beugungsmuster am Einzelspalt, obwohl es nur einen Spalt gibt?`, l: 'Die Elementarwellen aus dem Spalt interferieren miteinander.', min: 1 },
    ],
    [
      { a: R`Das Diagramm zeigt die Intensität hinter einem Einzelspalt. Wie breit ist das Hauptmaximum (von Minimum zu Minimum)?`, l: R`$4 cm$`, w: R`von $-2 cm$ bis $2 cm$`, p: '2*2*cm', min: 1, bild: schirm((x) => 4 * sinc(Math.PI * x / 2) ** 2, 5, 1, '$x$ in cm') },
      { a: R`Am Einzelspalt ($b=0,1 mm$) liegt der Schirm $2 m$ entfernt ($\lambda=500 nm$). Wie weit ist das 1. Minimum von der Mitte entfernt?`, l: R`$1 cm$`, w: R`$a=\frac{\lambda\cdot e}{b}$ für kleine Winkel`, p: '500*nm*2*m/(0.1*mm)', min: 1.5, afb: 2 },
      { a: R`Wie heißt das Bauteil, das im Michelson-Interferometer das Licht auf zwei Arme verteilt?`, l: 'Strahlteiler (halbdurchlässiger Spiegel)', min: .5 },
      { a: R`Was gilt am Einzelspalt bei $b\cdot\sin(\alpha)=\lambda$: Maximum oder Minimum?`, l: 'Minimum', w: 'Die beiden Spalthälften löschen sich paarweise aus.', min: 1 },
    ],
    [
      { a: R`Was sollte das Michelson-Morley-Experiment nachweisen, und was war das Ergebnis?`, l: 'den Äther; es zeigte sich kein Einfluss der Erdbewegung', min: 1 },
      { a: R`Ein Interferometerspiegel wird um $1 µm$ verschoben, $\lambda=500 nm$. Wie oft wechselt das Bild von Maximum zu Maximum?`, l: R`$4$-mal`, w: R`Gangunterschied $2 µm=4\cdot\lambda$`, p: '2*1*um/(500*nm)', min: 1.5, afb: 2 },
      { a: R`Die Spalte eines Doppelspalts haben eine endliche Breite. Welche Wirkung hat das auf die Interferenzstreifen?`, l: 'Ihre Helligkeit folgt dem Beugungsmuster des Einzelspalts.', min: 1 },
      { a: R`Welche Messung gelang 2015 erstmals mit riesigen Michelson-Interferometern?`, l: 'der Nachweis von Gravitationswellen', min: .5 },
    ],
  ] },
] });
})();

/* Physik Q1 – Schwingungen. Datenformat: README.md */
'use strict';
(() => {
const T0 = '$t$ in s';
// Auslenkung-Zeit-Diagramm: f(t), Bereiche und Kästchen
const diagramm = (f, x, ex, y, ey, ny = '$y$ in cm', nx = T0, mehr = {}) => ({ graph: { x: [0, x], y: [-y, y], ex, ey, f: [f].flat(), nx, ny, ...mehr } });
const sin = (A, T) => (t) => A * Math.sin(2 * Math.PI * t / T), cos = (A, T) => (t) => A * Math.cos(2 * Math.PI * t / T);

WARMUP.thema('pq1-schwingungen', { unterthemen: [
  { id: 'kenngroessen', name: 'Kenngrößen', saetze: [
    [
      { a: R`**Lesen Sie** Amplitude und Periodendauer **ab**.`, l: R`$\hat{y}=4 cm$, $T=4 s$`, p: '(4*cm,4*s)', min: 1, bild: diagramm(sin(4, 4), 8, 1, 6, 2) },
      { a: R`Was gibt die Amplitude einer Schwingung an?`, l: 'die größte Auslenkung aus der Ruhelage', min: .5 },
      { a: R`Ein Pendel schwingt mit $T=0,5 s$. **Berechnen Sie** die Frequenz.`, l: R`$f=2 Hz$`, w: R`$f=\frac{1}{T}$`, p: '1/(0.5*s)', min: .5 },
      { a: R`Für $20$ Schwingungen misst man $30 s$. **Berechnen Sie** die Periodendauer.`, l: R`$T=1,5 s$`, w: R`$30 s:20$`, p: '30*s/20', min: 1 },
    ],
    [
      { a: R`Was ist der Unterschied zwischen Auslenkung und Amplitude?`, l: 'Die Auslenkung ändert sich ständig, die Amplitude ist ihr Höchstwert.', min: 1 },
      { a: R`**Geben Sie** die Kreisfrequenz $\omega$ mit $T$ und mit $f$ **an**.`, l: R`$\omega=\frac{2\pi}{T}=2\pi\cdot f$`, min: .5 },
      { a: R`Eine Stimmgabel schwingt mit $500 Hz$. **Berechnen Sie** die Periodendauer in Millisekunden.`, l: R`$T=2 ms$`, w: R`$\frac{1}{500 Hz}$`, p: '1/(500*Hz)', min: 1 },
      { a: R`Welchen Weg legt ein Körper mit der Amplitude $5 cm$ in einer vollen Periode zurück?`, l: R`$20 cm$`, w: R`$4\cdot 5 cm$`, p: '4*5*cm', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** die Frequenz der Schwingung aus dem Diagramm.`, l: R`$f=5 Hz$`, w: R`$T=0,2 s$`, p: '1/(0.2*s)', min: 1.5, bild: diagramm(cos(2, .2), .4, .05, 3, 1) },
      { a: R`Welche zwei Voraussetzungen braucht eine mechanische Schwingung?`, l: 'eine rücktreibende Kraft und die Trägheit des Körpers', min: 1 },
      { a: R`Zwei Pendel schwingen mit gleicher Frequenz gegenphasig. Wie groß ist ihre Phasendifferenz?`, l: R`$\pi$ (oder $180°$)`, min: .5 },
      { a: R`Ein Herz schlägt $90$-mal pro Minute. **Berechnen Sie** die Frequenz.`, l: R`$f=1,5 Hz$`, w: R`$90:60 s$`, p: '90/(60*s)', min: .5 },
    ],
  ] },
  { id: 'gleichung', name: 'Schwingungsgleichung', saetze: [
    [
      { a: R`**Geben Sie** die Zeit-Auslenkung-Funktion einer harmonischen Schwingung **an**, die bei $y(0)=0$ nach oben startet.`, l: R`$y(t)=\hat{y}\cdot\sin(\omega\cdot t)$`, min: .5 },
      { a: R`Eine Schwingung hat $y(t)=4 cm\cdot\sin(\pi s^{-1}\cdot t)$. **Berechnen Sie** die Periodendauer.`, l: R`$T=2 s$`, w: R`$T=\frac{2\pi}{\omega}$`, p: '2*pi/(pi/s)', min: 1 },
      { a: R`An welcher Stelle ist die Geschwindigkeit bei einer harmonischen Schwingung am größten?`, l: 'in der Ruhelage', min: .5 },
      { a: R`Eine Kugel wird $6 cm$ nach oben ausgelenkt und bei $t=0$ losgelassen ($T=2 s$). Wo ist sie bei $t=1 s$?`, l: R`$y=-6 cm$ (unterer Umkehrpunkt)`, w: 'halbe Periode', p: '6*cm*cos(2*pi*1/2)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Gleichung passt zum Diagramm ($y$ in cm, $t$ in s)?`, wahl: [R`$y=2\cdot\sin(\frac{\pi}{2}\cdot t)$`, R`$y=2\cdot\cos(\frac{\pi}{2}\cdot t)$`, R`$y=2\cdot\cos(4\cdot t)$`], l: R`B: $y=2\cdot\cos(\frac{\pi}{2}\cdot t)$`, w: R`Start oben, $T=4 s$, also $\omega=\frac{2\pi}{4 s}$`, min: 1.5, afb: 2, bild: diagramm(cos(2, 4), 8, 1, 3, 1) },
      { a: R`Was ist das Kennzeichen einer harmonischen Schwingung (Kraftgesetz)?`, l: R`Die Rückstellkraft ist proportional zur Auslenkung: $F=-D\cdot y$.`, min: 1 },
      { a: R`Wie erhält man aus $y(t)$ die Geschwindigkeit $v(t)$?`, l: R`durch Ableiten: $v(t)=\dot{y}(t)$`, min: .5 },
      { a: R`Eine Schwingung hat $\hat{y}=0,1 m$ und $\omega=5 s^{-1}$. **Berechnen Sie** die maximale Geschwindigkeit.`, l: R`$0,5 m/s$`, w: R`$\hat{v}=\hat{y}\cdot\omega$`, p: '0.1*m*5/s', min: 1 },
    ],
    [
      { a: R`**Leiten Sie** $y(t)=\hat{y}\cdot\sin(\omega\cdot t)$ nach der Zeit **ab**.`, l: R`$\dot{y}(t)=\hat{y}\cdot\omega\cdot\cos(\omega\cdot t)$`, min: 1 },
      { a: R`Wo ist der Betrag der Beschleunigung bei einer harmonischen Schwingung am größten?`, l: 'in den Umkehrpunkten', w: 'Dort ist die Rückstellkraft am größten.', min: 1 },
      { a: R`**Ergänzen Sie** die Differentialgleichung der harmonischen Schwingung: $\ddot{y}(t)=$ …`, l: R`$-\omega^2\cdot y(t)$`, min: .5 },
      { a: R`Eine Schwingung hat $\hat{y}=8 cm$ und $T=12 s$, sie startet bei $y(0)=0$ nach oben. **Berechnen Sie** $y(1 s)$ mit $\sin(30°)=0,5$.`, l: R`$y=4 cm$`, w: R`$\frac{1}{12}$ Periode entspricht $30°$.`, p: '8*cm*sin(2*pi*1/12)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** Amplitude und Kreisfrequenz zu $y(t)=0,3 m\cdot\sin(8 s^{-1}\cdot t)$.`, l: R`$\hat{y}=0,3 m$, $\omega=8 s^{-1}$`, p: '(0.3*m,8/s)', min: .5 },
      { a: R`Eine Schwingung hat $f=0,5 Hz$. **Geben Sie** $\omega$ als Vielfaches von $\pi$ **an**.`, l: R`$\omega=\pi s^{-1}$`, w: R`$\omega=2\pi\cdot f$`, p: '2*pi*0.5*Hz', min: 1 },
      { a: R`Welche gleichförmige Bewegung liefert als Projektion (Schattenwurf) eine harmonische Schwingung?`, l: 'die Kreisbewegung', min: .5 },
      { a: R`Mika sagt: „Im Umkehrpunkt ist die Geschwindigkeit null, also auch die Beschleunigung.“ **Korrigieren Sie**.`, l: 'Die Beschleunigung ist dort am größten, die Geschwindigkeit ändert ihre Richtung.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'feder', name: 'Federpendel', saetze: [
    [
      { a: R`**Geben Sie** die Periodendauer eines Federpendels mit Masse $m$ und Federkonstante $D$ **an**.`, l: R`$T=2\pi\cdot\sqrt{\frac{m}{D}}$`, min: .5 },
      { a: R`Die Masse an einem Federpendel wird vervierfacht. Wie ändert sich die Periodendauer?`, l: 'Sie verdoppelt sich.', w: R`$T\sim\sqrt{m}$`, min: 1 },
      { a: R`Eine Kraft von $6 N$ dehnt eine Feder um $0,2 m$. **Berechnen Sie** die Federkonstante.`, l: R`$D=30 N/m$`, w: R`$D=\frac{F}{s}$`, p: '6*N/(0.2*m)', min: 1 },
      { a: R`Ein Federpendel schwingt auf dem Mond. Ändert sich die Periodendauer gegenüber der Erde?`, l: R`Nein, $T$ hängt nur von $m$ und $D$ ab.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Federpendel hat $m=0,5 kg$ und $D=50 N/m$. **Geben Sie** $T$ als Vielfaches von $\pi$ **an**.`, l: R`$T=0,2\pi s$`, w: R`$2\pi\cdot\sqrt{0,01 s^2}$`, p: '2*pi*sqrt(0.5*kg/(50*N/m))', min: 1.5 },
      { a: R`Die Amplitude eines Federpendels wird verdoppelt. Wie ändert sich die Periodendauer?`, l: 'gar nicht', min: .5 },
      { a: R`Eine Feder wird durch eine viermal so harte ersetzt, die Masse bleibt gleich. Wie ändert sich die Frequenz?`, l: 'Sie verdoppelt sich.', w: R`$f\sim\sqrt{D}$`, min: 1, afb: 2 },
      { a: R`**Nennen Sie** die Einheit der Federkonstante.`, l: R`$1 N/m$`, p: '1*N/m', min: .5 },
    ],
    [
      { a: R`**Bestimmen Sie** die Federkonstante aus dem Diagramm.`, l: R`$D=20 N/m$`, w: R`$\frac{4 N}{0,2 m}$`, p: '4*N/(0.2*m)', min: 1,
        bild: { graph: { x: [0, .3], y: [0, 6], ex: .05, ey: 1, nx: '$s$ in m', ny: '$F$ in N', linien: [[[0, 0], [.3, 6]]], punkte: { ' ': [.2, 4] } } } },
      { a: R`Welche Richtung hat die Rückstellkraft bei einem Federpendel?`, l: 'immer zur Ruhelage hin', min: .5 },
      { a: R`Ein Federpendel mit $D=100 N/m$ hat $\omega=10 s^{-1}$. **Berechnen Sie** die Masse.`, l: R`$m=1 kg$`, w: R`$\omega^2=\frac{D}{m}$`, p: '100*N/m/(10/s)**2', min: 1.5, afb: 2 },
      { a: R`Ein Federpendel soll langsamer schwingen. Muss man eine weichere oder eine härtere Feder wählen?`, l: 'eine weichere Feder', min: .5 },
    ],
  ] },
  { id: 'faden', name: 'Fadenpendel', saetze: [
    [
      { a: R`**Geben Sie** die Periodendauer eines Fadenpendels für kleine Auslenkungen **an**.`, l: R`$T=2\pi\cdot\sqrt{\frac{l}{g}}$`, min: .5 },
      { a: R`Ein Fadenpendel wird viermal so lang gemacht. Wie ändert sich die Periodendauer (kleine Auslenkung)?`, l: 'Sie verdoppelt sich.', w: R`$T\sim\sqrt{l}$`, min: 1 },
      { a: R`Ein Fadenpendel mit $l=1 m$ hat $T\approx 2 s$. Welche Periodendauer hat eines mit $l=9 m$?`, l: R`$T\approx 6 s$`, w: R`$\sqrt{9}\cdot 2 s$`, p: 'sqrt(9/1)*2*s', min: 1 },
      { a: R`Ein Kind schaukelt erst allein, dann mit einem schweren Rucksack auf dem Schoß. Ändert sich die Periodendauer merklich?`, l: 'Nein, sie hängt nicht von der Masse ab.', min: 1, afb: 2 },
    ],
    [
      { a: R`Von welchen Größen hängt die Periodendauer eines Fadenpendels bei kleinen Auslenkungen ab?`, l: R`Pendellänge $l$ und Ortsfaktor $g$`, min: .5 },
      { a: R`Schwingt ein Fadenpendel auf dem Mond schneller oder langsamer als auf der Erde?`, l: R`langsamer, weil $g$ kleiner ist`, min: 1 },
      { a: R`Ein Fadenpendel ist $0,4 m$ lang ($g=10 m/s^2$). **Geben Sie** $T$ als Vielfaches von $\pi$ **an**.`, l: R`$T=0,4\pi s$`, w: R`$\sqrt{0,04 s^2}=0,2 s$`, p: '2*pi*sqrt(0.4*m/(10*m/s**2))', min: 1.5, afb: 2 },
      { a: R`Für $10$ Schwingungen eines Fadenpendels misst man $18 s$. **Berechnen Sie** $T$.`, l: R`$T=1,8 s$`, p: '18*s/10', min: .5 },
    ],
    [
      { a: R`Welche Kraft bewegt die Kugel des Fadenpendels zur Ruhelage zurück?`, l: 'der Anteil der Gewichtskraft tangential zur Bahn', min: 1 },
      { a: R`Welches Pendel hat bei kleiner Auslenkung die größte Periodendauer?`, l: 'Pendel B', w: 'größte Länge, die Masse spielt keine Rolle', min: .5, bild: { tabelle: [['Pendel', 'A', 'B', 'C'], ['Länge', '$40 cm$', '$90 cm$', '$60 cm$'], ['Masse', '$200 g$', '$50 g$', '$100 g$']] } },
      { a: R`Warum gilt $T=2\pi\cdot\sqrt{\frac{l}{g}}$ nur für kleine Auslenkungen?`, l: 'Nur dann ist die Rückstellkraft etwa proportional zur Auslenkung.', min: 1, afb: 2 },
      { a: R`Eine Pendeluhr geht nach. Muss man das Pendel verkürzen oder verlängern?`, l: R`verkürzen, damit $T$ kleiner wird`, min: 1 },
    ],
  ] },
  { id: 'energie', name: 'Energie der Schwingung', saetze: [
    [
      { a: R`Welche Energieformen wechseln sich beim ungedämpften Fadenpendel ab?`, l: 'Höhenenergie (potentielle) und kinetische Energie', min: .5 },
      { a: R`**Berechnen Sie** die Spannenergie einer Feder ($D=200 N/m$), die um $0,1 m$ gedehnt ist.`, l: R`$1 J$`, w: R`$E=\frac{1}{2}\cdot D\cdot s^2$`, p: '1/2*200*N/m*(0.1*m)**2', min: 1 },
      { a: R`Die Amplitude eines Federpendels wird verdreifacht. Wie ändert sich die Schwingungsenergie?`, l: 'Sie wird neunmal so groß.', w: R`$E\sim\hat{y}^2$`, min: 1 },
      { a: R`Ein Fadenpendel startet $0,2 m$ über dem tiefsten Punkt ($g=10 m/s^2$). **Berechnen Sie** die größte Geschwindigkeit.`, l: R`$v=2 m/s$`, w: R`$v=\sqrt{2\cdot g\cdot h}$`, p: 'sqrt(2*10*m/s**2*0.2*m)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt die Spannenergie eines waagerechten Federpendels. Wie groß ist die kinetische Energie bei $y=2 cm$?`, l: R`$6 mJ$`, w: R`Gesamtenergie $8 mJ$, davon $2 mJ$ Spannenergie`, p: '8*mJ-2*mJ', min: 1.5, afb: 2,
        bild: { graph: { x: [-4, 4], y: [0, 10], ex: 1, ey: 2, nx: '$y$ in cm', ny: '$E$ in mJ', f: [(y) => y * y / 2, () => 8], punkte: { ' ': [2, 2] } } } },
      { a: R`Wo ist die kinetische Energie eines Pendels am größten?`, l: 'in der Ruhelage', min: .5 },
      { a: R`Was gilt für die Gesamtenergie einer ungedämpften Schwingung?`, l: 'Sie bleibt konstant.', min: .5 },
      { a: R`Ein waagerechtes Federpendel hat im Umkehrpunkt $0,5 J$ Spannenergie. Wie groß ist die kinetische Energie in der Ruhelage?`, l: R`$0,5 J$`, w: 'Energieerhaltung', p: '0.5*J', min: .5 },
    ],
    [
      { a: R`Wie oft pro Periode ist die kinetische Energie eines Pendels maximal?`, l: 'zweimal', w: 'bei jedem Durchgang durch die Ruhelage', min: 1 },
      { a: R`**Geben Sie** die Schwingungsenergie eines Federpendels mit $D$ und $\hat{y}$ **an**.`, l: R`$E=\frac{1}{2}\cdot D\cdot\hat{y}^2$`, min: .5 },
      { a: R`Ein Körper ($2 kg$) schwingt mit $0,5 m/s$ durch die Ruhelage. **Berechnen Sie** die kinetische Energie.`, l: R`$0,25 J$`, w: R`$\frac{1}{2}\cdot m\cdot v^2$`, p: '1/2*2*kg*(0.5*m/s)**2', min: 1 },
      { a: R`Ein Federpendel hat noch ein Viertel seiner Anfangsenergie. Auf welchen Bruchteil ist die Amplitude gesunken?`, l: R`auf $\frac{1}{2}$`, w: R`$E\sim\hat{y}^2$`, p: 'sqrt(B(1,4))', min: 1, afb: 2 },
    ],
  ] },
  { id: 'resonanz', name: 'Dämpfung und Resonanz', saetze: [
    [
      { a: R`Was ist eine gedämpfte Schwingung?`, l: 'eine Schwingung, deren Amplitude mit der Zeit abnimmt', min: .5 },
      { a: R`Wann tritt bei einer erzwungenen Schwingung Resonanz auf?`, l: 'wenn die Erregerfrequenz etwa gleich der Eigenfrequenz ist', min: .5 },
      { a: R`In welche Energieform wird die Schwingungsenergie eines Pendels durch Reibung umgewandelt?`, l: 'in innere Energie', min: .5 },
      { a: R`Eine Brücke hat die Eigenfrequenz $2 Hz$. Eine Gruppe läuft im Takt mit $120$ Schritten pro Minute darüber. Besteht Resonanzgefahr?`, l: R`Ja, $120$ Schritte pro Minute sind $2 Hz$.`, p: '120/(60*s)==2*Hz', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt eine Resonanzkurve. **Lesen Sie** die Resonanzfrequenz **ab**.`, l: R`$3 Hz$`, p: '3*Hz', min: .5,
        bild: { graph: { x: [0, 6], y: [0, 10], ex: 1, ey: 2, nx: '$f$ in Hz', ny: '$A$ in cm', f: [(f) => 8 / (1 + 4 * (f - 3) ** 2)] } } },
      { a: R`Wie ändert sich die Resonanzkurve, wenn die Dämpfung stärker wird?`, l: 'Das Maximum wird niedriger und breiter.', min: 1 },
      { a: R`Mit welcher Frequenz schwingt ein erzwungenes Pendel nach dem Einschwingen?`, wahl: ['mit seiner Eigenfrequenz', 'mit der Erregerfrequenz', 'mit dem Mittelwert beider Frequenzen'], l: 'B: mit der Erregerfrequenz', min: 1, afb: 2 },
      { a: R`**Nennen Sie** ein Beispiel, in dem Resonanz erwünscht ist.`, l: 'z. B. Schaukel anstoßen, Musikinstrument, Radioempfang', min: .5 },
    ],
    [
      { a: R`Die Amplitude einer gedämpften Schwingung halbiert sich alle $10 s$ und ist anfangs $8 cm$. Wie groß ist sie nach $30 s$?`, l: R`$1 cm$`, w: R`$8 cm\cdot(\frac{1}{2})^3$`, p: '8*cm*B(1,2)**(30/10)', min: 1 },
      { a: R`Welche Aufgabe haben die Stoßdämpfer im Auto?`, l: 'Sie dämpfen die Schwingung der Karosserie nach einer Unebenheit schnell.', min: 1 },
      { a: R`Was versteht man unter der Eigenfrequenz eines Systems?`, l: 'die Frequenz, mit der es nach einmaligem Anstoßen frei schwingt', min: .5 },
      { a: R`Warum kann Resonanz gefährlich werden (Resonanzkatastrophe)?`, l: 'Es wird ständig Energie zugeführt, die Amplitude wächst bis zur Zerstörung.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'schwingkreis', name: 'Schwingkreis', n: 'eN', saetze: [
    [
      { a: R`**Geben Sie** die Periodendauer eines idealen Schwingkreises **an** (Thomson-Gleichung).`, l: R`$T=2\pi\cdot\sqrt{L\cdot C}$`, min: .5 },
      { a: R`Welcher Energieform beim Federpendel entspricht die Energie im geladenen Kondensator?`, l: 'der Spannenergie', w: 'Die Energie der Spule entspricht der kinetischen Energie.', min: 1 },
      { a: R`Die Kapazität in einem Schwingkreis wird vervierfacht. Wie ändert sich die Frequenz?`, l: 'Sie halbiert sich.', w: R`$T$ verdoppelt sich.`, min: 1, afb: 2 },
      { a: R`Wann ist die Stromstärke im Schwingkreis am größten: bei vollem oder bei leerem Kondensator?`, l: 'bei leerem Kondensator', w: 'Dann steckt alle Energie im Magnetfeld der Spule.', min: 1 },
    ],
    [
      { a: R`Ein Schwingkreis hat $L=0,1 H$ und $C=10 µF$. **Geben Sie** $T$ als Vielfaches von $\pi$ **an**.`, l: R`$T=2\pi ms$`, w: R`$\sqrt{10^{-6} s^2}=10^{-3} s$`, p: '2*pi*sqrt(0.1*H*10*uF)', min: 1.5, afb: 2 },
      { a: R`Warum ist die Schwingung in einem realen Schwingkreis gedämpft?`, l: 'Der ohmsche Widerstand wandelt elektrische Energie in innere Energie um.', min: 1 },
      { a: R`Welche Größe im Schwingkreis entspricht der Auslenkung des Federpendels?`, l: 'die Ladung (oder die Spannung) am Kondensator', min: .5 },
      { a: R`Wie erzeugt man eine ungedämpfte elektromagnetische Schwingung?`, l: 'Man führt im richtigen Takt Energie zu (Rückkopplung).', min: 1 },
    ],
    [
      { a: R`Das Diagramm zeigt die Spannung am Kondensator eines Schwingkreises. **Bestimmen Sie** die Frequenz.`, l: R`$f=250 Hz$`, w: R`$T=4 ms$`, p: '1/(4*ms)', min: 1, bild: diagramm(cos(5, 4), 8, 1, 6, 2, '$U$ in V', '$t$ in ms') },
      { a: R`**Berechnen Sie** die Energie in einem Kondensator mit $C=20 µF$ bei $U=10 V$.`, l: R`$1 mJ$`, w: R`$E=\frac{1}{2}\cdot C\cdot U^2$`, p: '1/2*20*uF*(10*V)**2', min: 1.5 },
      { a: R`Welches Bauteil im Schwingkreis entspricht der Masse beim Federpendel?`, l: 'die Spule', w: 'Sie macht den Strom „träge“.', min: .5 },
      { a: R`Wie oft pro Periode ist der Kondensator eines Schwingkreises vollständig entladen?`, l: 'zweimal', min: 1, afb: 2 },
    ],
  ] },
] });
})();

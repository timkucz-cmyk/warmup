/* Physik Q1 – Wellen. Datenformat: README.md */
'use strict';
(() => {
// Momentbild oder zeitlicher Verlauf einer Welle
const welle = (A, L, x, ex, y, ey, nx, ny = '$y$ in cm') => ({ graph: { x: [0, x], y: [-y, y], ex, ey, f: [(t) => A * Math.sin(2 * Math.PI * t / L)], nx, ny } });
// Stehende Welle mit n Bäuchen zwischen zwei festen Enden (Länge l)
const stehend = (n, l, ex) => ({ graph: { x: [0, l], y: [-2, 2], ex, ey: 1, nx: '$x$ in m', ny: '$y$ in cm', f: [1, -1].map((v) => (x) => 1.5 * v * Math.sin(n * Math.PI * x / l)) } });
// Zwei Sender und ein Empfänger, Weglängen an den Strecken
const sender = (a, b) => ({ punkte: { A: [0, 0], B: [0, 2], P: [5, 2.6] }, linien: ['AP', 'BP'], dots: 'ABP', namen: { A: '$S_1$', B: '$S_2$', P: 'P' }, texte: { AP: a, BP: b } });

WARMUP.thema('pq1-wellen', { unterthemen: [
  { id: 'kenngroessen', name: 'Kenngrößen von Wellen', saetze: [
    [
      { a: R`**Geben Sie** den Zusammenhang zwischen Ausbreitungsgeschwindigkeit, Wellenlänge und Frequenz **an**.`, l: R`$c=\lambda\cdot f$`, min: .5 },
      { a: R`Eine Wasserwelle hat $\lambda=0,5 m$ und $f=4 Hz$. **Berechnen Sie** die Ausbreitungsgeschwindigkeit.`, l: R`$c=2 m/s$`, p: '0.5*m*4*Hz', min: 1 },
      { a: R`Was gibt die Wellenlänge an?`, l: 'den Abstand zweier benachbarter Punkte gleicher Phase, z. B. von Berg zu Berg', min: .5 },
      { a: R`Wird bei einer Welle Materie von der Quelle zum Empfänger transportiert?`, l: 'Nein, nur Energie. Die Teilchen schwingen um ihre Ruhelage.', min: 1 },
    ],
    [
      { a: R`Das Momentbild zeigt eine Seilwelle. **Lesen Sie** Amplitude und Wellenlänge **ab**.`, l: R`$2 cm$ und $4 m$`, p: '(2*cm,4*m)', min: 1, bild: welle(2, 4, 8, 1, 3, 1, '$x$ in m') },
      { a: R`Schall ($c=340 m/s$) hat die Frequenz $170 Hz$. **Berechnen Sie** die Wellenlänge.`, l: R`$\lambda=2 m$`, w: R`$\lambda=\frac{c}{f}$`, p: '340*m/s/(170*Hz)', min: 1 },
      { a: R`Schall geht von Luft in Wasser über. Welche Größe bleibt gleich: Frequenz oder Wellenlänge?`, l: 'die Frequenz', w: 'Der Erreger gibt sie vor.', min: .5 },
      { a: R`Schall ist in Wasser etwa viermal so schnell wie in Luft. Wie ändert sich seine Wellenlänge beim Übergang von Luft in Wasser?`, l: 'Sie wird etwa viermal so groß.', w: R`$\lambda=\frac{c}{f}$ bei gleicher Frequenz`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wodurch unterscheiden sich ein t-y-Diagramm und ein x-y-Diagramm einer Welle?`, l: 't-y: ein Ort im Lauf der Zeit; x-y: alle Orte zu einem Zeitpunkt', min: 1 },
      { a: R`Ein Punkt einer Welle ($c=3 m/s$) schwingt wie im Diagramm. **Berechnen Sie** die Wellenlänge.`, l: R`$\lambda=6 m$`, w: R`$T=2 s$, $\lambda=c\cdot T$`, p: '3*m/s*2*s', min: 1.5, afb: 2, bild: welle(2, 2, 4, .5, 3, 1, '$t$ in s') },
      { a: R`Welchen Abstand haben zwei benachbarte Punkte einer Welle, die genau gegenphasig schwingen?`, l: R`$\frac{\lambda}{2}$`, min: .5 },
      { a: R`Wellenberge laufen im Abstand von $6 m$ ein, alle $3 s$ einer. **Berechnen Sie** die Ausbreitungsgeschwindigkeit.`, l: R`$c=2 m/s$`, w: R`$c=\frac{\lambda}{T}$`, p: '6*m/(3*s)', min: 1 },
    ],
  ] },
  { id: 'arten', name: 'Wellenarten, Polarisation', saetze: [
    [
      { a: R`In welche Richtung schwingen die Teilchen bei einer Transversalwelle, in welche bei einer Longitudinalwelle?`, l: 'transversal: senkrecht zur Ausbreitung, longitudinal: parallel dazu', min: 1 },
      { a: R`Ist Schall in Luft eine Longitudinal- oder eine Transversalwelle?`, l: 'eine Longitudinalwelle', w: 'Verdichtungen und Verdünnungen der Luft', min: .5 },
      { a: R`Welche Wellen lassen sich polarisieren?`, l: 'nur Transversalwellen', min: .5 },
      { a: R`Licht geht durch zwei Polarisationsfilter, deren Durchlassrichtungen senkrecht zueinander stehen. Was sieht man dahinter?`, l: 'kein Licht (dunkel)', min: 1, afb: 2 },
    ],
    [
      { a: R`Was beweist, dass Licht eine Transversalwelle ist?`, l: 'Licht lässt sich polarisieren.', min: .5 },
      { a: R`**Ordnen Sie zu**, ob longitudinal oder transversal: Seilwelle, Schall in Luft, Licht.`, l: 'Seilwelle transversal, Schall longitudinal, Licht transversal', min: 1 },
      { a: R`Was bedeutet „linear polarisiert“?`, l: 'Die Welle schwingt nur in einer festen Ebene.', min: .5 },
      { a: R`Lea will Schall in Luft mit einem Gitter aus Stäben polarisieren. Kann das gelingen? **Begründen Sie**.`, l: 'Nein, Schall in Luft ist longitudinal, es gibt keine Schwingungsebene.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Warum tragen manche Menschen beim Angeln Sonnenbrillen mit Polarisationsfilter?`, l: 'Reflektiertes Licht ist teilweise polarisiert, der Filter schwächt es.', min: 1, afb: 2 },
      { a: R`Unpolarisiertes Licht trifft auf einen idealen Polarisationsfilter. Welcher Anteil der Intensität kommt hindurch?`, l: 'die Hälfte', min: .5 },
      { a: R`**Nennen Sie** je ein Beispiel für eine Transversal- und eine Longitudinalwelle.`, l: 'z. B. Seilwelle (transversal), Schallwelle in Luft (longitudinal)', min: .5 },
      { a: R`Bei einem Erdbeben kommt die longitudinale P-Welle mit $6 km/s$ an. Wie lange braucht sie für $120 km$?`, l: R`$20 s$`, w: R`$t=\frac{s}{v}$`, p: '120*km/(6*km/s)', min: 1 },
    ],
  ] },
  { id: 'huygens', name: 'Huygens, Beugung, Brechung', saetze: [
    [
      { a: R`Was besagt das Huygens’sche Prinzip?`, l: 'Jeder Punkt einer Wellenfront ist Ausgangspunkt einer Elementarwelle.', w: 'Die Einhüllende ist die neue Wellenfront.', min: 1 },
      { a: R`Eine ebene Wasserwelle trifft auf einen sehr schmalen Spalt. Welche Form haben die Wellenfronten dahinter?`, l: 'Halbkreise (kreisförmig)', min: .5 },
      { a: R`Wie heißt das Eindringen einer Welle in den Schattenraum eines Hindernisses?`, l: 'Beugung', min: .5 },
      { a: R`Warum hört man jemanden hinter einer Hausecke, sieht die Person aber nicht?`, l: 'Schall hat eine viel größere Wellenlänge als Licht und wird stärker gebeugt.', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Welle geht von Medium 1 (oben) in Medium 2 (unten) über. In welchem Medium ist sie schneller?`, l: 'in Medium 1', w: 'Dort ist der Winkel zum Lot größer.', min: 1, afb: 2,
        bild: { punkte: { A: [-3.2, 0], B: [3.2, 0], C: [0, 2.2], D: [0, -2.2], E: [-2, 2], F: [1.155, -2], M: [0, 0] }, linien: ['AB'], verdeckt: ['CD'], pfeile: ['EM', 'MF'], winkel: { CME: '$45°$', DMF: '$30°$' } } },
      { a: R`**Geben Sie** das Brechungsgesetz mit den Ausbreitungsgeschwindigkeiten $c_1$ und $c_2$ **an**.`, l: R`$\frac{\sin(\alpha)}{\sin(\beta)}=\frac{c_1}{c_2}$`, min: .5 },
      { a: R`Licht hat in Glas ($n=1,5$) die Geschwindigkeit $\frac{c}{n}$. **Berechnen Sie** sie mit $c=3\cdot 10^8 m/s$.`, l: R`$2\cdot 10^8 m/s$`, p: '3*10**8*m/s/1.5', min: 1 },
      { a: R`Eine Welle trifft senkrecht auf die Grenze zweier Medien. Ändert sich ihre Richtung?`, l: 'Nein, nur Geschwindigkeit und Wellenlänge ändern sich.', min: 1 },
    ],
    [
      { a: R`Wovon hängt ab, wie stark eine Welle an einem Spalt gebeugt wird?`, l: 'vom Verhältnis der Wellenlänge zur Spaltbreite', min: 1 },
      { a: R`Ein Lichtstrahl geht von Luft in Wasser über. Wird er zum Lot hin oder vom Lot weg gebrochen?`, l: 'zum Lot hin', w: 'In Wasser ist Licht langsamer.', min: .5 },
      { a: R`Eine Wasserwelle läuft mit $\lambda_1=6 cm$ und $30 cm/s$ in flaches Wasser und hat dort nur $20 cm/s$. **Berechnen Sie** $\lambda_2$.`, l: R`$\lambda_2=4 cm$`, w: 'Die Frequenz bleibt gleich.', p: '6*cm*20/30', min: 1.5, afb: 2 },
      { a: R`Wie lautet das Reflexionsgesetz?`, l: 'Einfallswinkel gleich Reflexionswinkel', min: .5 },
    ],
  ] },
  { id: 'interferenz', name: 'Interferenz, Gangunterschied', saetze: [
    [
      { a: R`Was versteht man unter Interferenz?`, l: 'die Überlagerung von Wellen zu einer resultierenden Welle', min: .5 },
      { a: R`**Geben Sie** die Bedingung für konstruktive Interferenz zweier gleichphasiger Quellen **an**.`, l: R`$\Delta s=k\cdot\lambda$ mit $k=0, 1, 2, …$`, min: .5 },
      { a: R`Zwei Lautsprecher senden gleichphasig Töne mit $\lambda=0,4 m$. Der Gangunterschied ist $0,6 m$. Hört man ein Maximum oder ein Minimum?`, l: 'ein Minimum', w: R`$0,6 m=1,5\cdot\lambda$`, min: 1.5, afb: 2 },
      { a: R`Zwei gleiche Wellen (Amplitude je $3 cm$) überlagern sich gegenphasig. Welche Amplitude entsteht?`, l: R`$0 cm$ (Auslöschung)`, p: '3*cm-3*cm', min: .5 },
    ],
    [
      { a: R`$S_1$ und $S_2$ senden gleichphasig Wellen mit $\lambda=2 cm$. Liegt bei P ein Maximum oder ein Minimum?`, l: 'ein Maximum', w: R`$\Delta s=6 cm=3\cdot\lambda$`, min: 1.5, afb: 2, bild: sender('$56 cm$', '$50 cm$') },
      { a: R`Was ist der Gangunterschied zweier Wellen?`, l: 'die Differenz ihrer Weglängen bis zum betrachteten Punkt', min: .5 },
      { a: R`**Geben Sie** die Bedingung für destruktive Interferenz zweier gleichphasiger Quellen **an**.`, l: R`$\Delta s=(2k+1)\cdot\frac{\lambda}{2}$ mit $k=0, 1, 2, …$`, min: 1 },
      { a: R`Zwei gleiche Wellen mit je $2 cm$ Amplitude überlagern sich gleichphasig. Welche Amplitude entsteht?`, l: R`$4 cm$`, p: '2*2*cm', min: .5 },
    ],
    [
      { a: R`Was bedeutet „kohärent“ bei zwei Wellen?`, l: 'gleiche Frequenz und zeitlich feste Phasenbeziehung', min: .5 },
      { a: R`Der kleinste Gangunterschied (über null), bei dem zwei gleichphasige Sender ein Minimum erzeugen, ist $1,5 cm$. **Berechnen Sie** $\lambda$.`, l: R`$\lambda=3 cm$`, w: R`$\Delta s=\frac{\lambda}{2}$`, p: '2*1.5*cm', min: 1, afb: 2 },
      { a: R`Welche Phasendifferenz gehört zu einem Gangunterschied von $\frac{\lambda}{4}$?`, l: R`$\frac{\pi}{2}$ (oder $90°$)`, p: '2*pi/4', min: 1 },
      { a: R`Verschwindet die Energie an den Stellen, an denen sich zwei Wellen auslöschen?`, l: 'Nein, sie ist nur anders verteilt (mehr in den Maxima).', min: 1 },
    ],
    [
      { a: R`Zwei gleichphasige Quellen haben $\lambda=5 cm$. Welcher Gangunterschied führt zu einem Minimum?`, wahl: [R`$10 cm$`, R`$12,5 cm$`, R`$15 cm$`], l: R`B: $12,5 cm$`, w: R`$2,5\cdot\lambda$`, min: 1, afb: 2 },
      { a: R`Was passiert mit zwei Seilwellen, nachdem sie sich durchdrungen haben?`, l: 'Sie laufen unverändert weiter.', w: 'ungestörte Überlagerung', min: .5 },
      { a: R`Ein Punkt ist von zwei gleichphasigen Sendern gleich weit entfernt. Welche Interferenz liegt dort vor?`, l: 'konstruktive Interferenz', w: R`$\Delta s=0$`, min: .5 },
      { a: R`Bei Kopfhörern mit aktiver Geräuschunterdrückung wird Gegenschall erzeugt. Welche Phasendifferenz zum Lärm muss er haben?`, l: R`$\pi$ (gegenphasig)`, min: 1 },
    ],
  ] },
  { id: 'stehend', name: 'Stehende Wellen', saetze: [
    [
      { a: R`Wie entsteht eine stehende Welle?`, l: 'durch Überlagerung zweier gleicher, entgegengesetzt laufender Wellen', min: 1 },
      { a: R`Wie groß ist der Abstand zweier benachbarter Knoten einer stehenden Welle?`, l: R`$\frac{\lambda}{2}$`, min: .5 },
      { a: R`Das Bild zeigt eine stehende Welle auf einem Seil. **Bestimmen Sie** die Wellenlänge.`, l: R`$\lambda=4 m$`, w: R`Knotenabstand $2 m$`, p: '2*2*m', min: 1, bild: stehend(3, 6, 1) },
      { a: R`Die Grundschwingung einer beidseitig eingespannten Saite ($0,6 m$) hat $f=100 Hz$. **Berechnen Sie** die Wellengeschwindigkeit.`, l: R`$c=120 m/s$`, w: R`$\lambda=2\cdot 0,6 m$`, p: '2*0.6*m*100*Hz', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Was ist ein Knoten, was ein Bauch einer stehenden Welle?`, l: 'Knoten: immer in Ruhe, Bauch: größte Amplitude', min: .5 },
      { a: R`Eine Welle wird am festen Ende eines Seils reflektiert. Wie groß ist der Phasensprung?`, l: R`$\pi$ (ein Berg kommt als Tal zurück)`, min: .5 },
      { a: R`Eine $0,8 m$ lange Saite schwingt in der Grundschwingung. **Berechnen Sie** die Wellenlänge.`, l: R`$\lambda=1,6 m$`, w: R`$l=\frac{\lambda}{2}$`, p: '2*0.8*m', min: 1 },
      { a: R`Man verkürzt eine Gitarrensaite durch Greifen auf die Hälfte. Wie ändert sich die Grundfrequenz?`, l: 'Sie verdoppelt sich.', w: R`$\lambda$ halbiert sich, $c$ bleibt gleich.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Wellenlängen sind auf einer Saite der Länge $l$ mit zwei festen Enden möglich?`, l: R`$\lambda=\frac{2\cdot l}{n}$ mit $n=1, 2, 3, …$`, min: 1 },
      { a: R`Eine Pfeife ist an einem Ende geschlossen und $0,2 m$ lang. **Berechnen Sie** die Wellenlänge des Grundtons.`, l: R`$\lambda=0,8 m$`, w: R`Knoten am geschlossenen Ende: $l=\frac{\lambda}{4}$`, p: '4*0.2*m', min: 1.5, afb: 2 },
      { a: R`Liegt am offenen Ende einer Pfeife für die Luftteilchen ein Knoten oder ein Bauch der Bewegung?`, l: 'ein Bauch', min: .5 },
      { a: R`Benachbarte Knoten einer stehenden Mikrowelle liegen $1,5 cm$ auseinander. **Berechnen Sie** die Wellenlänge.`, l: R`$\lambda=3 cm$`, p: '2*1.5*cm', min: .5 },
    ],
  ] },
  { id: 'doppler', name: 'Dopplereffekt', saetze: [
    [
      { a: R`Ein Krankenwagen fährt mit Sirene auf Sie zu. Hören Sie den Ton höher oder tiefer als bei stehendem Wagen?`, l: 'höher', w: 'Die Wellenfronten sind vor dem Wagen zusammengedrängt.', min: .5 },
      { a: R`Eine Schallquelle ($400 Hz$) fährt mit $68 m/s$ auf Sie zu ($c=340 m/s$). **Berechnen Sie** $f'=f\cdot\frac{c}{c-v}$.`, l: R`$f'=500 Hz$`, w: R`$\frac{340}{272}=1,25$`, p: '400*Hz*340/(340-68)', min: 1.5 },
      { a: R`Eine Quelle entfernt sich vom Beobachter. Wie ändert sich die Wellenlänge, die bei ihm ankommt?`, l: 'Sie ist größer als bei ruhender Quelle.', min: 1, afb: 2 },
      { a: R`**Nennen Sie** eine Anwendung des Dopplereffekts.`, l: 'z. B. Radarmessung, Ultraschall (Blutfluss), Rotverschiebung', min: .5 },
    ],
    [
      { a: R`Was beschreibt der Dopplereffekt?`, l: 'die Frequenzänderung, wenn sich Quelle und Beobachter relativ zueinander bewegen', min: 1 },
      { a: R`Eine Hupe ($400 Hz$) steht, Sie fahren mit $17 m/s$ darauf zu ($c=340 m/s$). **Berechnen Sie** $f'=f\cdot(1+\frac{v}{c})$.`, l: R`$f'=420 Hz$`, w: R`$\frac{17}{340}=0,05$`, p: '400*Hz*(1+17/340)', min: 1.5 },
      { a: R`Was hört man, wenn ein Rennwagen mit gleichbleibendem Motorgeräusch vorbeifährt?`, l: 'Der Ton wird beim Vorbeifahren tiefer.', min: .5 },
      { a: R`Quelle und Beobachter fahren mit gleicher Geschwindigkeit hintereinander her. Tritt eine Frequenzänderung auf?`, l: 'Nein, ihr Abstand ändert sich nicht.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'interferometer', name: 'Interferometer', n: 'eN', saetze: [
    [
      { a: R`Was geschieht grundsätzlich in einem Interferometer mit einer Welle?`, l: 'Sie wird geteilt, läuft auf zwei Wegen und wird wieder überlagert.', min: 1 },
      { a: R`Beim Michelson-Interferometer wird ein Spiegel um $1 cm$ verschoben. Wie ändert sich der Gangunterschied?`, l: R`um $2 cm$`, w: 'Hin- und Rückweg', p: '2*1*cm', min: .5 },
      { a: R`Ein Mikrowellen-Interferometer wechselt von einem Maximum zum nächsten, wenn man einen Spiegel um $1,6 cm$ verschiebt. **Berechnen Sie** $\lambda$.`, l: R`$\lambda=3,2 cm$`, w: R`$2\cdot\Delta x=\lambda$`, p: '2*1.6*cm', min: 1, afb: 2 },
      { a: R`Welche Aufgabe hat der Strahlteiler im Michelson-Interferometer?`, l: 'Er lässt einen Teil der Welle durch und reflektiert den anderen.', min: .5 },
    ],
    [
      { a: R`Im Quincke-Rohr läuft Schall auf zwei Wegen zum Ohr. Bei welchem kleinsten Gangunterschied hört man fast nichts?`, l: R`$\frac{\lambda}{2}$`, min: .5 },
      { a: R`In einem Quincke-Rohr wird der verschiebbare Bogen um $10 cm$ ausgezogen. Um wie viel wird dieser Weg länger?`, l: R`$20 cm$`, w: 'beide Schenkel', p: '2*10*cm', min: 1 },
      { a: R`Ein Spiegel im Michelson-Interferometer wird um $\frac{\lambda}{4}$ verschoben. Was wird aus einem Maximum?`, l: 'ein Minimum', w: R`Gangunterschied $2\cdot\frac{\lambda}{4}=\frac{\lambda}{2}$`, min: 1.5, afb: 2 },
      { a: R`Warum kann man mit Interferometern sehr kleine Längenänderungen messen?`, l: 'Schon Bruchteile einer Wellenlänge ändern die Intensität sichtbar.', min: 1 },
    ],
  ] },
] });
})();

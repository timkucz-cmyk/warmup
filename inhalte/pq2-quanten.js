/* Physik Q2 – Quantenphysik. Datenformat: README.md */
'use strict';
(() => {
// Einstein-Gerade: f in THz, Energie in eV; Steigung 0,004 eV je THz
const einstein = (...wa) => ({ graph: { x: [0, 1000], y: [-3, 3], ex: 100, ey: 1, nx: '$f$ in THz', ny: '$E$ in eV', geraden: wa.map((w) => [.004, -w]) } });
const dichte = (f) => ({ graph: { x: [-4, 4], y: [0, 5], ex: 1, ey: 1, nx: '$x$ in mm', ny: '$|ψ|^2$', f: [f] } });

WARMUP.thema('pq2-quanten', { unterthemen: [
  { id: 'photoeffekt', name: 'Photoeffekt', saetze: [
    [
      { a: R`Was geschieht beim äußeren Photoeffekt?`, l: 'Licht löst Elektronen aus einer Metalloberfläche.', min: .5 },
      { a: R`Eine negativ geladene Zinkplatte auf einem Elektroskop wird mit UV-Licht bestrahlt. Was zeigt das Elektroskop?`, l: 'Der Ausschlag geht zurück.', w: 'UV-Licht löst Elektronen aus der Platte.', min: .5 },
      { a: R`Photonen mit $5 eV$ treffen auf ein Metall mit der Austrittsarbeit $3 eV$. **Bestimmen Sie** die maximale kinetische Energie der Elektronen.`, l: R`$2 eV$`, w: R`$E_{kin}=h\cdot f-W_A$`, p: '5*eV-3*eV', min: 1 },
      { a: R`Auch sehr helles sichtbares Licht entlädt eine negativ geladene Zinkplatte nicht. **Begründen Sie**.`, l: 'Die Energie jedes einzelnen Photons ist kleiner als die Austrittsarbeit.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Was gibt die Austrittsarbeit $W_A$ eines Metalls an?`, l: 'die Mindestenergie, um ein Elektron aus dem Metall zu lösen', min: .5 },
      { a: R`Wovon hängt die maximale kinetische Energie der Photoelektronen ab?`, wahl: ['von der Intensität des Lichts', 'von der Dauer der Bestrahlung', 'von Lichtfrequenz und Metall'], l: 'C: von Lichtfrequenz und Metall', min: 1 },
      { a: R`Photonen mit $4 eV$ lösen Elektronen mit höchstens $1,5 eV$ kinetischer Energie aus. **Bestimmen Sie** die Austrittsarbeit.`, l: R`$W_A=2,5 eV$`, w: R`$4 eV-1,5 eV$`, p: '4*eV-1.5*eV', min: 1 },
      { a: R`Photoeffekt: Die Lichtintensität wird bei gleicher Frequenz verdoppelt. Was ändert sich an den ausgelösten Elektronen, was nicht?`, l: 'doppelt so viele Elektronen je Sekunde, gleiche maximale Energie', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Aus welchen dieser Metalle lösen Photonen mit $3 eV$ Elektronen aus?`, l: 'aus Caesium und Natrium', w: R`Es muss $h\cdot f\geq W_A$ gelten.`, min: 1, bild: { tabelle: [['Metall', 'Caesium', 'Natrium', 'Zink'], ['$W_A$ in eV', '$1,9$', '$2,3$', '$4,3$']] } },
      { a: R`Wie heißt die kleinste Frequenz, bei der Licht aus einem Metall Elektronen auslöst?`, l: 'Grenzfrequenz', min: .5 },
      { a: R`**Nennen Sie** eine Beobachtung beim Photoeffekt, die das Wellenmodell nicht erklären kann.`, l: 'z. B. Grenzfrequenz | Elektronen treten sofort aus', min: 1 },
      { a: R`Ida sagt: „Rotes Licht löst aus Zink Elektronen aus, wenn es nur hell genug ist.“ **Korrigieren Sie**.`, l: 'Mehr Helligkeit heißt nur mehr Photonen, nicht mehr Energie je Photon.', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'photonen', name: 'Photonen: Energie und Impuls', saetze: [
    [
      { a: R`**Geben Sie** die Formel für die Energie eines Photons der Frequenz $f$ **an**.`, l: R`$E=h\cdot f$`, min: .5 },
      { a: R`**Berechnen Sie** die Energie eines Photons mit $\lambda=310 nm$ ($h\cdot c\approx {1240 eV} nm$).`, l: R`$E=4 eV$`, w: R`$E=\frac{h\cdot c}{\lambda}$`, p: '1240*eV*nm/(310*nm)', min: 1 },
      { a: R`Wie ändert sich die Energie eines Photons, wenn seine Wellenlänge halbiert wird?`, l: 'Sie verdoppelt sich.', w: R`$E=\frac{h\cdot c}{\lambda}$`, min: .5 },
      { a: R`Ein roter und ein blauer Laser haben die gleiche Leistung. Welcher sendet mehr Photonen je Sekunde aus? **Begründen Sie**.`, l: 'der rote, denn seine Photonen haben weniger Energie', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** den Impuls eines Photons der Wellenlänge $\lambda$ **an**.`, l: R`$p=\frac{h}{\lambda}$`, min: .5 },
      { a: R`**Berechnen Sie** die Photonenenergie für $f=5\cdot 10^{14} Hz$ ($h\approx 6,6\cdot 10^{-34} Js$).`, l: R`$E=3,3\cdot 10^{-19} J$`, w: R`$6,6\cdot 5=33$`, p: '6.6*10**(-34)*Js*5*10**14*Hz', min: 1 },
      { a: R`Welches Photon hat den größeren Impuls: eines aus rotem oder eines aus blauem Licht?`, l: 'das aus blauem Licht', w: 'Blaues Licht hat die kleinere Wellenlänge.', min: 1 },
      { a: R`Ein Laser gibt $2 mW$ Lichtleistung ab, jedes Photon hat $4\cdot 10^{-19} J$. Wie viele Photonen sendet er je Sekunde aus?`, l: R`$5\cdot 10^{15}$`, w: R`$\frac{2\cdot 10^{-3}}{4\cdot 10^{-19}}$`, p: '2*mW*1*s/(4*10**(-19)*J)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Ordnen Sie** nach steigender Photonenenergie: UV-Licht, Mikrowellen, Röntgenstrahlung, grünes Licht.`, l: 'Mikrowellen, grünes Licht, UV-Licht, Röntgenstrahlung', min: 1 },
      { a: R`Photonen haben die Energie $2 eV$. **Bestimmen Sie** die Wellenlänge ($h\cdot c\approx {1240 eV} nm$).`, l: R`$\lambda=620 nm$`, w: R`$\lambda=\frac{h\cdot c}{E}$`, p: '1240*eV*nm/(2*eV)', min: 1 },
      { a: R`**Rechnen Sie** $5 eV$ in Joule **um** ($e\approx 1,6\cdot 10^{-19} C$).`, l: R`$8\cdot 10^{-19} J$`, w: R`$5\cdot 1,6=8$`, p: '5*1.6*10**(-19)*J', min: 1 },
      { a: R`Einfarbiges Licht wird gedimmt. Was ändert sich im Photonenmodell?`, wahl: ['Es sind weniger Photonen je Sekunde.', 'Jedes Photon hat weniger Energie.', 'Die Photonen werden langsamer.'], l: 'A: Es sind weniger Photonen je Sekunde.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gerade', name: 'Einstein-Gerade und h', saetze: [
    [
      { a: R`Photoeffekt: Das Diagramm zeigt die maximale kinetische Energie über der Frequenz. **Lesen Sie** die Grenzfrequenz **ab**.`, l: R`$f_G=500 THz$`, w: 'Nullstelle der Geraden', p: '500*THz', min: .5, bild: einstein(2) },
      { a: R`Welche Bedeutung hat die Steigung der Einstein-Geraden ($E_{kin}$ über $f$)?`, l: R`Sie ist die Planck-Konstante $h$.`, min: .5 },
      { a: R`Die Einstein-Gerade schneidet die Energieachse bei $-2,3 eV$. Was lässt sich daraus ablesen?`, l: R`die Austrittsarbeit $W_A=2,3 eV$`, p: '2.3*eV', min: 1 },
      { a: R`Man wiederholt die Messung zum Photoeffekt mit einem anderen Metall. Wie liegt die neue Einstein-Gerade zur alten?`, l: 'parallel verschoben', w: R`$h$ ist gleich, $W_A$ ist anders.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wozu dient die Gegenspannung beim Photoeffekt?`, l: 'Mit ihr misst man die maximale kinetische Energie der Elektronen.', min: 1 },
      { a: R`Photoeffekt: Bei der Gegenspannung $1,2 V$ wird der Photostrom gerade null. **Geben Sie** die maximale kinetische Energie in eV **an**.`, l: R`$1,2 eV$`, w: R`$E_{kin}=e\cdot U$`, p: '1.2*eV', min: .5 },
      { a: R`Zwei Messpunkte einer Einstein-Geraden: $\Delta E=3,3\cdot 10^{-19} J$, $\Delta f=5\cdot 10^{14} Hz$. **Berechnen Sie** $h$.`, l: R`$h=6,6\cdot 10^{-34} Js$`, w: R`$h=\frac{\Delta E}{\Delta f}$`, p: '3.3*10**(-19)*J/(5*10**14*Hz)', min: 1.5 },
      { a: R`Wie ändert sich die nötige Gegenspannung beim Photoeffekt, wenn nur die Lichtintensität verdoppelt wird?`, l: 'gar nicht', w: 'Die Energie je Photon bleibt gleich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt $E_{kin}$ über $f$ beim Photoeffekt für zwei Metalle. **Geben Sie** die beiden Austrittsarbeiten **an**.`, l: R`$1 eV$ und $3 eV$`, w: 'Achsenabschnitte ohne Minuszeichen', p: '(1*eV,3*eV)', min: 1, bild: einstein(1, 3) },
      { a: R`**Geben Sie** die Einstein-Gleichung für die maximale kinetische Energie beim Photoeffekt **an**.`, l: R`$E_{kin}=h\cdot f-W_A$`, min: .5 },
      { a: R`Ein Metall hat $W_A=3,3\cdot 10^{-19} J$. **Berechnen Sie** die Grenzfrequenz ($h\approx 6,6\cdot 10^{-34} Js$).`, l: R`$f_G=5\cdot 10^{14} Hz$`, w: R`$f_G=\frac{W_A}{h}$`, p: '3.3*10**(-19)*J/(6.6*10**(-34)*Js)', min: 1.5 },
      { a: R`Photoeffekt: Verdoppelt sich $E_{kin}$, wenn man die Frequenz des Lichts verdoppelt? **Begründen Sie**.`, l: R`Nein, $E_{kin}$ steigt auf mehr als das Doppelte.`, w: R`$2h f-W_A>2(h f-W_A)$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'einzeln', name: 'Doppelspalt mit einzelnen Quanten', saetze: [
    [
      { a: R`Einzelne Elektronen treffen nacheinander auf einen Doppelspalt. Welches Bild entsteht auf dem Schirm nach sehr vielen Elektronen?`, l: 'ein Interferenzmuster aus Streifen', min: .5 },
      { a: R`Lässt sich vorhersagen, wo ein einzelnes Elektron hinter dem Doppelspalt auftrifft?`, l: 'Nein, nur die Wahrscheinlichkeit für jeden Ort.', min: .5 },
      { a: R`Was zeigt der Schirm hinter dem Doppelspalt nach nur zehn einzelnen Photonen?`, wahl: ['ein schwaches Streifenmuster', 'zehn zufällig wirkende Treffer', 'zwei Streifen hinter den Spalten'], l: 'B: zehn zufällig wirkende Treffer', min: 1 },
      { a: R`Emre meint: „Das Streifenmuster entsteht, weil sich Elektronen gegenseitig ablenken.“ Welcher Versuch widerlegt das?`, l: 'Das Muster entsteht auch, wenn die Elektronen einzeln nacheinander kommen.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche physikalische Bedeutung hat $|\psi|^2$ für ein Quantenobjekt?`, l: 'Wahrscheinlichkeitsdichte für den Nachweis an einem Ort', min: .5 },
      { a: R`Das Diagramm gehört zu Elektronen hinter einem Doppelspalt. An welchen Stellen zwischen $0 mm$ und $4 mm$ trifft nie ein Elektron auf?`, l: R`bei $1 mm$ und $3 mm$`, w: R`Dort ist $|\psi|^2=0$.`, p: '(1*mm,3*mm)', min: 1, bild: dichte((x) => 4 * Math.cos(Math.PI * x / 2) ** 2) },
      { a: R`**Nennen Sie** zwei verschiedene Quantenobjekte, mit denen man am Doppelspalt Interferenz beobachtet hat.`, l: 'z. B. Photonen, Elektronen, Neutronen, Moleküle', min: .5 },
      { a: R`Woran erkennt man beim Doppelspalt mit einzelnen Photonen das Teilchenhafte, woran das Wellenhafte?`, l: 'einzelne, punktförmige Treffer | Interferenzmuster ihrer Verteilung', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Ergänzen Sie:** Für ein einzelnes Quantenobjekt macht die Quantenphysik nur Aussagen über …`, l: '… Wahrscheinlichkeiten.', min: .5 },
      { a: R`An einem Schirmort ist $|\psi|^2$ viermal so groß wie an einem anderen. Was bedeutet das bei sehr vielen Treffern?`, l: R`Dort treffen etwa viermal so viele Quanten auf.`, min: 1 },
      { a: R`Einzelne Elektronen treffen auf einen Doppelspalt. Einer der Spalte wird geschlossen. Was geschieht mit den feinen Streifen?`, l: 'Sie verschwinden.', w: 'Es gibt nur noch eine Möglichkeit.', min: 1 },
      { a: R`Ein Photon wird hinter dem Doppelspalt nachgewiesen. Trifft es als ganzes Quant oder verteilt auf mehrere Streifen auf?`, l: 'als ganzes Quant an einem Ort', w: 'Photonen sind nicht teilbar.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'weg', name: 'Weginformation, Komplementarität', saetze: [
    [
      { a: R`Am Doppelspalt wird für jedes Elektron gemessen, durch welchen Spalt es geht. Was sieht man auf dem Schirm?`, l: 'kein Interferenzmuster mehr', min: .5 },
      { a: R`**Ergänzen Sie:** Weginformation und Interferenzmuster schließen einander aus. Man nennt sie …`, l: '… komplementär.', min: .5 },
      { a: R`Vor jedem Spalt eines Doppelspalts sitzt ein Polarisationsfilter, beide stehen senkrecht zueinander. Gibt es Interferenz? **Begründen Sie**.`, l: 'Nein, die Polarisation verrät den Weg.', min: 1.5, afb: 2 },
      { a: R`Beide Spalte eines Doppelspalts haben parallel stehende Polarisationsfilter. Gibt es ein Interferenzmuster?`, l: 'Ja, die Wege sind nicht unterscheidbar.', min: 1 },
    ],
    [
      { a: R`Wann tritt bei einzelnen Quantenobjekten Interferenz auf?`, wahl: ['wenn mehrere Wege möglich und nicht unterscheidbar sind', 'wenn mindestens zwei Objekte zugleich unterwegs sind', 'wenn der genaue Weg jedes Objekts bekannt ist'], l: 'A: mehrere mögliche, nicht unterscheidbare Wege', min: 1.5 },
      { a: R`Darf man sagen, ein Elektron sei beim Interferenzversuch durch genau einen der zwei Spalte gegangen?`, l: 'Nein, sein Weg ist nicht festgelegt.', min: 1, afb: 2 },
      { a: R`Mit welchem Fachwort beschreibt man, dass Weginformation und Interferenz nicht zugleich möglich sind?`, l: 'Komplementarität', min: .5 },
      { a: R`Hinter einem Doppelspalt mit Wegmessung liegen keine Streifen. Die Messgeräte werden entfernt. Was beobachtet man?`, l: 'Das Interferenzmuster tritt wieder auf.', min: .5 },
    ],
    [
      { a: R`Welche zwei Möglichkeiten gibt es für ein Photon am ersten Strahlteiler eines Mach-Zehnder-Interferometers?`, l: 'Transmission oder Reflexion', w: 'Ohne Messung ist der Weg nicht festgelegt.', min: 1 },
      { a: R`Ein einzelnes Photon trifft auf einen Strahlteiler, dahinter stehen zwei Detektoren. Sprechen beide zugleich an?`, l: 'Nein, immer nur einer.', w: 'Das Photon ist nicht teilbar.', min: 1 },
      { a: R`$1000$ einzelne Photonen treffen auf einen Strahlteiler ($50 %$ Durchlass). Wie viele registriert der Detektor hinter dem Teiler ungefähr?`, l: R`etwa $500$`, p: '1000*50/100', min: .5 },
      { a: R`In einem Interferometer markiert man die beiden Wege unterschiedlich, liest die Markierung aber nicht ab. Bleibt die Interferenz?`, l: 'Nein, es genügt, dass der Weg bestimmbar wäre.', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'debroglie', name: 'De-Broglie-Wellenlänge', saetze: [
    [
      { a: R`**Geben Sie** die De-Broglie-Wellenlänge eines Teilchens mit dem Impuls $p$ **an**.`, l: R`$\lambda=\frac{h}{p}$`, min: .5 },
      { a: R`Ein Elektron hat den Impuls $ {6,6\cdot 10^{-24} kg} m/s$. **Berechnen Sie** $\lambda$ ($h\approx 6,6\cdot 10^{-34} Js$).`, l: R`$\lambda=10^{-10} m$`, p: '6.6*10**(-34)*Js/(6.6*10**(-24)*N*s)', min: 1 },
      { a: R`Die Geschwindigkeit eines langsamen Elektrons wird verdoppelt. Wie ändert sich seine De-Broglie-Wellenlänge?`, l: 'Sie halbiert sich.', w: R`$\lambda=\frac{h}{m\cdot v}$`, min: 1 },
      { a: R`Warum bemerkt man bei einem fliegenden Fußball keine Beugung?`, l: 'Seine De-Broglie-Wellenlänge ist wegen der großen Masse unmessbar klein.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Beobachtung in der Elektronenbeugungsröhre belegt die Welleneigenschaft von Elektronen?`, l: 'Interferenzringe auf dem Leuchtschirm', min: .5 },
      { a: R`Ein Elektron und ein Proton haben die gleiche Geschwindigkeit. Welches hat die größere De-Broglie-Wellenlänge?`, l: 'das Elektron', w: 'Es hat den kleineren Impuls.', min: 1 },
      { a: R`Eine Kugel ($m=66 g$) fliegt mit $10 m/s$. **Berechnen Sie** ihre De-Broglie-Wellenlänge ($h\approx 6,6\cdot 10^{-34} Js$).`, l: R`$\lambda=10^{-33} m$`, w: R`$p={0,66 kg} m/s$`, p: '6.6*10**(-34)*Js/(66*g*10*m/s)', min: 1.5 },
      { a: R`In der Elektronenbeugungsröhre wird die Beschleunigungsspannung erhöht. Werden die Ringe größer oder kleiner?`, l: R`kleiner, denn $\lambda$ nimmt ab`, min: 1, afb: 2 },
    ],
    [
      { a: R`Was ordnete de Broglie Teilchen wie Elektronen zu?`, l: 'eine Wellenlänge (Welleneigenschaft)', min: .5 },
      { a: R`Ein Neutron hat die De-Broglie-Wellenlänge $0,1 nm$. **Berechnen Sie** seinen Impuls ($h\approx 6,6\cdot 10^{-34} Js$).`, l: R`$p={6,6\cdot 10^{-24} kg} m/s$`, w: R`$p=\frac{h}{\lambda}$`, p: '6.6*10**(-34)*Js/(0.1*nm)', min: 1.5 },
      { a: R`Warum eignen sich Kristalle, um die Beugung von Elektronen zu zeigen?`, l: 'Ihre Atomabstände sind ähnlich groß wie die Wellenlänge.', min: 1 },
      { a: R`Die Beschleunigungsspannung für ein Elektron wird vervierfacht. Wie ändert sich seine De-Broglie-Wellenlänge (nicht relativistisch)?`, l: 'Sie halbiert sich.', w: R`$v$ und $p$ verdoppeln sich.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'unbestimmtheit', name: 'Unbestimmtheitsrelation', n: 'eN', saetze: [
    [
      { a: R`Welche zwei Größen verknüpft die heisenbergsche Unbestimmtheitsrelation für einen Ort $x$?`, l: R`Ort $x$ und Impuls $p_x$ in derselben Richtung`, min: .5 },
      { a: R`**Geben Sie** die Unbestimmtheitsrelation für Ort und Impuls **an**.`, l: R`$\Delta x\cdot\Delta p\geq\frac{h}{4\pi}$`, min: .5 },
      { a: R`Die Ortsunbestimmtheit eines Elektrons wird auf ein Drittel verkleinert. Was folgt für die kleinstmögliche Impulsunbestimmtheit?`, l: 'Sie verdreifacht sich.', min: 1 },
      { a: R`Ben sagt: „Mit besseren Messgeräten lässt sich die Unbestimmtheitsrelation umgehen.“ **Nehmen Sie Stellung**.`, l: 'Falsch, sie ist eine Eigenschaft der Quantenobjekte, kein Messfehler.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Elektronen treffen auf einen Einzelspalt, der immer enger wird. Was geschieht mit dem Beugungsbild?`, l: 'Es wird breiter.', w: R`Kleineres $\Delta x$, größeres $\Delta p$ quer zum Strahl.`, min: 1, afb: 2 },
      { a: R`Was bedeutet $\Delta x$ in der Unbestimmtheitsrelation?`, wahl: ['den zurückgelegten Weg des Teilchens', 'den Ablesefehler am Maßstab', 'die Streuung der Messwerte des Ortes'], l: 'C: die Streuung der Messwerte des Ortes', min: 1 },
      { a: R`**Berechnen Sie** die kleinste Impulsunbestimmtheit für $\Delta x=0,1 nm$ mit $\frac{h}{4\pi}\approx 5\cdot 10^{-35} Js$.`, l: R`$\Delta p\approx {5\cdot 10^{-25} kg} m/s$`, w: R`$\frac{5\cdot 10^{-35}}{10^{-10}}$`, p: '5*10**(-35)*Js/(0.1*nm)', min: 1.5 },
      { a: R`Ist die Bahn eines Elektrons im Atom mit der Unbestimmtheitsrelation vereinbar?`, l: 'Nein, dafür wären Ort und Impuls zugleich genau festgelegt.', min: .5 },
    ],
  ] },
] });
})();

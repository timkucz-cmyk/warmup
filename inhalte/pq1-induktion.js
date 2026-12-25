/* Physik Q1 – Elektromagnetische Induktion. Datenformat: README.md */
'use strict';
(() => {
// Leiterschleife ABCD wird nach rechts in ein Magnetfeld (Kreuze: in die Zeichenebene hinein) geschoben
const schleife = () => {
  const punkte = { A: [.4, .7], B: [3.7, .7], C: [3.7, 2.3], D: [.4, 2.3], E: [.9, 1.5], F: [2.3, 1.5] }, linien = ['AB', 'BC', 'CD', 'DA'];
  const z = [...'abcdefghijklmnopqrstuvwxyzGHIJKLMNOPQRSTUVWXYZΓΔΘΛ'], d = .16;
  for (const y of [0, 1.5, 3]) for (const x of [3, 4.5, 6]) {
    const [p, q, r, s] = z.splice(0, 4); Object.assign(punkte, { [p]: [x - d, y - d], [q]: [x + d, y + d], [r]: [x - d, y + d], [s]: [x + d, y - d] }); linien.push(p + q, r + s);
  }
  return { punkte, linien, pfeile: ['EF'], texte: { EF: '$v$' } };
};
const sinus = (U, T, x, ex, y, ey, nx, ny = '$U$ in V') => ({ graph: { x: [0, x], y: [-y, y], ex, ey, f: [(t) => U * Math.sin(2 * Math.PI * t / T)], nx, ny } });

WARMUP.thema('pq1-induktion', { unterthemen: [
  { id: 'fluss', name: 'Magnetischer Fluss', saetze: [
    [
      { a: R`**Geben Sie** den magnetischen Fluss durch eine Fläche $A$ **an**, die senkrecht von einem homogenen Feld durchsetzt wird.`, l: R`$\Phi=B\cdot A$`, min: .5 },
      { a: R`Eine Leiterschleife ($0,04 m^2$) steht senkrecht zu einem Feld mit $0,5 T$. **Berechnen Sie** den magnetischen Fluss.`, l: R`$\Phi=0,02 Vs$`, p: '0.04*m**2*0.5*T', min: 1 },
      { a: R`Die Feldlinien verlaufen parallel zur Ebene einer Leiterschleife. Wie groß ist der magnetische Fluss?`, l: R`$\Phi=0$`, w: 'Keine Feldlinie geht durch die Fläche.', min: .5 },
      { a: R`Die Seitenlänge einer quadratischen Leiterschleife im homogenen Feld wird verdoppelt. Wie ändert sich der Fluss?`, l: 'Er vervierfacht sich.', w: 'vierfache Fläche', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** drei Möglichkeiten, den magnetischen Fluss durch eine Leiterschleife zu ändern.`, l: R`$B$ ändern, Fläche ändern, Schleife drehen`, min: 1 },
      { a: R`**Drücken Sie** die Einheit des magnetischen Flusses (Weber) durch Volt und Sekunde **aus**.`, l: R`$1 Vs$`, p: '1*T*m**2', min: .5 },
      { a: R`Eine Schleife mit $A=0,1 m^2$ steht senkrecht zum Feld, der Fluss ist $0,03 Vs$. **Berechnen Sie** $B$.`, l: R`$B=0,3 T$`, w: R`$B=\frac{\Phi}{A}$`, p: '0.03*Vs/(0.1*m**2)', min: 1 },
      { a: R`Der Fluss durch eine Schleife senkrecht zum Feld ist $0,04 Vs$. Wie groß ist er, wenn man die Schleife um $60°$ dreht ($\cos(60°)=0,5$)?`, l: R`$0,02 Vs$`, w: R`$\Phi=B\cdot A\cdot\cos(\alpha)$`, p: '0.04*Vs*cos(grad(60))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Ergänzen Sie:** Den magnetischen Fluss durch eine Fläche kann man sich vorstellen als Anzahl …`, l: '… der Feldlinien, die durch die Fläche gehen.', min: .5 },
      { a: R`Eine Schleife bewegt sich vollständig in einem homogenen Magnetfeld, ohne sich zu drehen. Ändert sich der Fluss?`, l: 'Nein, Feld, Fläche und Winkel bleiben gleich.', min: 1, afb: 2 },
      { a: R`Eine Schleife mit $20 cm$ mal $10 cm$ steht senkrecht zu einem Feld mit $0,1 T$. **Berechnen Sie** den Fluss.`, l: R`$\Phi=0,002 Vs$`, w: R`$A=0,02 m^2$`, p: '20*cm*10*cm*0.1*T', min: 1.5 },
      { a: R`Wie heißt $B$ und wie heißt $\Phi$ in $\Phi=B\cdot A$?`, l: R`$B$: magnetische Flussdichte, $\Phi$: magnetischer Fluss`, min: .5 },
    ],
  ] },
  { id: 'gesetz', name: 'Induktionsgesetz', saetze: [
    [
      { a: R`**Geben Sie** das Induktionsgesetz für eine Spule mit $N$ Windungen **an**.`, l: R`$U_{ind}=-N\cdot\frac{\Delta\Phi}{\Delta t}$ (allgemein $-N\cdot\dot{\Phi}$)`, min: .5 },
      { a: R`Der Fluss durch eine Spule ($N=100$) ändert sich in $0,2 s$ gleichmäßig um $0,01 Vs$. **Berechnen Sie** den Betrag von $U_{ind}$.`, l: R`$5 V$`, w: R`$100\cdot\frac{0,01 Vs}{0,2 s}$`, p: '100*0.01*Vs/(0.2*s)', min: 1.5 },
      { a: R`Durch eine Spule geht ein großer, zeitlich konstanter Fluss. Wie groß ist die Induktionsspannung?`, l: R`$U_{ind}=0$`, w: 'Entscheidend ist die Änderung.', min: .5 },
      { a: R`Die gleiche Flussänderung läuft in einem Drittel der Zeit ab. Wie ändert sich die Induktionsspannung?`, l: 'Sie verdreifacht sich.', min: 1 },
    ],
    [
      { a: R`Das Diagramm zeigt den Fluss durch eine Schleife ($N=1$). In welchem Zeitraum ist die Induktionsspannung null?`, l: R`von $2 s$ bis $4 s$`, w: R`$\Phi$ ist dort konstant.`, p: '(2*s,4*s)', min: 1,
        bild: { graph: { x: [0, 6], y: [0, 5], ex: 1, ey: 1, nx: '$t$ in s', ny: '$Φ$ in Vs', linien: [[[0, 0], [2, 4], [4, 4], [5, 0]]] } } },
      { a: R`Welche Eigenschaft des Zeit-Fluss-Diagramms gibt für $N=1$ den Betrag der Induktionsspannung an?`, l: 'der Betrag der Steigung', min: .5 },
      { a: R`Eine Spule hat $N=200$ und $A=0,01 m^2$ (senkrecht zum Feld). $B$ steigt um $0,3 T/s$. **Berechnen Sie** den Betrag von $U_{ind}$.`, l: R`$0,6 V$`, w: R`$N\cdot A\cdot\frac{\Delta B}{\Delta t}$`, p: '200*0.01*m**2*0.3*T/s', min: 1.5, afb: 2 },
      { a: R`Wie ändert sich die Induktionsspannung bei gleicher Flussänderung, wenn die Spule fünfmal so viele Windungen hat?`, l: 'Sie ist fünfmal so groß.', min: .5 },
    ],
    [
      { a: R`Ein Leiterstab (Länge $l$) bewegt sich mit $v$ im Feld $B$. Stab, $v$ und $B$ stehen paarweise senkrecht zueinander. **Geben Sie** die Spannung zwischen den Enden **an**.`, l: R`$U=B\cdot l\cdot v$ (Betrag)`, min: .5 },
      { a: R`Ein $0,5 m$ langer Stab bewegt sich mit $4 m/s$ senkrecht zu einem Feld mit $0,1 T$. **Berechnen Sie** die induzierte Spannung.`, l: R`$0,2 V$`, w: R`$U=B\cdot l\cdot v$`, p: '0.5*m*4*m/s*0.1*T', min: 1 },
      { a: R`Eine Schleife wird ganz in ein homogenes Feld geschoben und darin geradlinig weiterbewegt. Wann wird eine Spannung induziert?`, l: 'nur beim Eintritt, solange die Fläche im Feld wächst', min: 1.5, afb: 2 },
      { a: R`Welche Einheit hat der Quotient aus Flussänderung und Zeit?`, l: 'Volt', min: .5 },
    ],
    [
      { a: R`**Bestimmen Sie** den Betrag der Induktionsspannung in einer Spule mit $N=50$ aus dem Diagramm.`, l: R`$25 V$`, w: R`Steigung $\frac{2 Vs}{4 s}=0,5 V$`, p: '50*2*Vs/(4*s)', min: 1.5, afb: 2,
        bild: { graph: { x: [0, 5], y: [0, 3], ex: 1, ey: .5, nx: '$t$ in s', ny: '$Φ$ in Vs', linien: [[[0, 0], [5, 2.5]]], punkte: { ' ': [4, 2] } } } },
      { a: R`Aylin sagt: „Je größer der Fluss, desto größer die Induktionsspannung.“ **Korrigieren Sie**.`, l: 'Je schneller sich der Fluss ändert, desto größer ist sie.', min: 1 },
      { a: R`Wird eine Spannung induziert, wenn eine Leiterschleife im homogenen Magnetfeld zusammengedrückt wird (Feldlinien senkrecht zur Schleife)?`, l: 'Ja, die Fläche und damit der Fluss ändern sich.', min: 1 },
      { a: R`Welche Größe steht im Induktionsgesetz für die Änderungsrate des Flusses?`, l: R`$\dot{\Phi}$, näherungsweise $\frac{\Delta\Phi}{\Delta t}$`, min: .5 },
    ],
  ] },
  { id: 'lenz', name: 'Lenz’sche Regel, Wirbelströme', saetze: [
    [
      { a: R`**Nennen Sie** die Lenz’sche Regel.`, l: 'Der Induktionsstrom wirkt seiner Ursache entgegen.', min: .5 },
      { a: R`Ein Nordpol nähert sich einem Metallring. Wird der Ring abgestoßen oder angezogen?`, l: 'abgestoßen', w: 'Der Induktionsstrom hemmt die Annäherung.', min: 1 },
      { a: R`Welcher Erhaltungssatz steckt hinter der Lenz’schen Regel?`, l: 'der Energieerhaltungssatz', min: .5 },
      { a: R`Ein Magnet wird von einem Metallring wegbewegt. Welche Kraft wirkt zwischen Ring und Magnet?`, l: 'eine anziehende Kraft', w: 'Der Strom hemmt das Entfernen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Die Schleife wird in das Magnetfeld geschoben (Kreuze: in die Zeichenebene hinein). Welchen Drehsinn hat der Induktionsstrom (technische Richtung)?`, l: 'gegen den Uhrzeigersinn', w: 'Sein Feld zeigt innen heraus, gegen die Flusszunahme.', min: 1.5, afb: 2, bild: schleife() },
      { a: R`Was sind Wirbelströme?`, l: 'Induktionsströme in ausgedehnten Metallstücken', min: .5 },
      { a: R`Wofür steht das Minuszeichen im Induktionsgesetz?`, l: 'für die Lenz’sche Regel: Die Spannung wirkt der Flussänderung entgegen.', min: 1 },
      { a: R`In welche Energieform wird elektrische Energie umgewandelt, wenn Wirbelströme durch Metall fließen?`, l: 'in innere Energie (das Metall wird wärmer)', min: .5 },
    ],
    [
      { a: R`Ein Magnet fällt durch ein senkrechtes Kupferrohr. Warum fällt er langsamer als ein unmagnetisches Metallstück?`, l: 'Er induziert Wirbelströme, deren Magnetfeld ihn bremst.', min: 1 },
      { a: R`Fällt ein Magnet auch durch ein Kunststoffrohr verlangsamt?`, l: 'Nein, dort kann kein Induktionsstrom fließen.', min: .5 },
      { a: R`Eine Aluminiumplatte schwingt durch ein Magnetfeld und wird stark gebremst. Wie ändert sich das, wenn die Platte geschlitzt ist?`, l: 'Sie wird weniger gebremst, die Wirbelströme sind kleiner.', min: 1, afb: 2 },
      { a: R`**Nennen Sie** eine technische Anwendung von Wirbelströmen.`, l: 'z. B. Wirbelstrombremse, Induktionsherd, Metalldetektor', min: .5 },
    ],
  ] },
  { id: 'generator', name: 'Generator, Wechselspannung', saetze: [
    [
      { a: R`Warum entsteht an einer Leiterschleife, die sich gleichmäßig im homogenen Magnetfeld dreht, eine Spannung?`, l: 'Der magnetische Fluss durch die Schleife ändert sich ständig.', min: 1 },
      { a: R`**Lesen Sie** Scheitelspannung und Periodendauer **ab**.`, l: R`$\hat{U}=8 V$, $T=40 ms$`, p: '(8*V,40*ms)', min: 1, bild: sinus(8, 40, 80, 10, 12, 4, '$t$ in ms') },
      { a: R`**Geben Sie** die Gleichung einer sinusförmigen Wechselspannung mit Scheitelwert $\hat{U}$ und Kreisfrequenz $\omega$ **an**.`, l: R`$U(t)=\hat{U}\cdot\sin(\omega\cdot t)$`, min: .5 },
      { a: R`Eine Leiterschleife dreht sich $25$-mal pro Sekunde im Magnetfeld. **Berechnen Sie** die Periodendauer der Wechselspannung.`, l: R`$T=0,04 s$`, w: R`$T=\frac{1}{f}$`, p: '1*s/25', min: 1 },
    ],
    [
      { a: R`Eine Leiterschleife dreht sich im homogenen Feld. In welcher Stellung ist der Betrag der induzierten Spannung am größten?`, l: 'wenn die Feldlinien parallel zur Schleifenebene verlaufen', w: 'Dort ändert sich der Fluss am schnellsten.', min: 1.5, afb: 2 },
      { a: R`Die Scheitelspannung eines Generators ist $\hat{U}=N\cdot B\cdot A\cdot\omega$. Was passiert, wenn man doppelt so schnell dreht?`, l: 'Scheitelspannung und Frequenz verdoppeln sich.', min: 1 },
      { a: R`Ein Generator hat $N=100$, $B=0,2 T$, $A=0,01 m^2$ und $\omega=50 s^{-1}$. **Berechnen Sie** $\hat{U}=N\cdot B\cdot A\cdot\omega$.`, l: R`$\hat{U}=10 V$`, p: '100*0.2*T*0.01*m**2*50/s', min: 1 },
      { a: R`Welche Energieumwandlung findet im Generator statt?`, l: 'kinetische in elektrische Energie', min: .5 },
    ],
    [
      { a: R`Was gibt der Effektivwert einer Wechselspannung an?`, l: 'die Gleichspannung, die an einem Widerstand die gleiche mittlere Leistung bewirkt', min: 1 },
      { a: R`Wie hängen Effektivwert und Scheitelwert einer sinusförmigen Wechselspannung zusammen?`, l: R`$U_{eff}=\frac{\hat{U}}{\sqrt{2}}$`, min: .5 },
      { a: R`Das Netz hat $U_{eff}=230 V$. Wie groß ist der Scheitelwert ungefähr?`, wahl: [R`$163 V$`, R`$230 V$`, R`$325 V$`], l: R`C: $325 V$`, w: R`$\hat{U}=\sqrt{2}\cdot U_{eff}\approx 1,4\cdot 230 V$`, min: 1 },
      { a: R`Ein Dynamo dreht sich leichter, wenn keine Lampe angeschlossen ist. **Begründen Sie**.`, l: 'Ohne Strom gibt es keine Lorentzkraft, die die Drehung bremst.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'induktivitaet', name: 'Induktivität, Selbstinduktion', n: 'eN', saetze: [
    [
      { a: R`Was versteht man unter Selbstinduktion?`, l: 'Eine Spule induziert bei Stromänderung in sich selbst eine Spannung.', min: 1 },
      { a: R`**Geben Sie** die Selbstinduktionsspannung einer Spule mit der Induktivität $L$ **an**.`, l: R`$U_{ind}=-L\cdot\frac{\Delta I}{\Delta t}$ (allgemein $-L\cdot\dot{I}$)`, min: .5 },
      { a: R`In einer Spule mit $L=0,5 H$ steigt die Stromstärke in $0,1 s$ gleichmäßig um $2 A$. **Berechnen Sie** den Betrag von $U_{ind}$.`, l: R`$10 V$`, w: R`$0,5 H\cdot\frac{2 A}{0,1 s}$`, p: '0.5*H*2*A/(0.1*s)', min: 1 },
      { a: R`Eine Spule (großes $L$) und eine Lampe liegen in Reihe an einer Batterie. Warum leuchtet die Lampe verzögert auf?`, l: 'Die Selbstinduktionsspannung wirkt dem Stromanstieg entgegen.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** die Einheit der Induktivität mit Namen und Zeichen.`, l: 'Henry, H', min: .5 },
      { a: R`**Berechnen Sie** die Energie im Magnetfeld einer Spule mit $L=0,2 H$ bei $I=3 A$.`, l: R`$0,9 J$`, w: R`$E=\frac{1}{2}\cdot L\cdot I^2$`, p: '1/2*0.2*H*(3*A)**2', min: 1 },
      { a: R`Die Stromstärke in einer Spule wird verdoppelt. Wie ändert sich die Energie des Magnetfelds?`, l: 'Sie vervierfacht sich.', w: R`$E\sim I^2$`, min: .5 },
      { a: R`Beim Öffnen eines Schalters neben einer großen Spule entsteht ein Funke. **Erklären Sie** das.`, l: R`$I$ fällt sehr schnell, die Selbstinduktionsspannung wird sehr groß.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt die Stromstärke in einer Spule nach dem Einschalten. Wie groß ist die Endstromstärke?`, l: R`$I=2 A$`, w: R`Dann gilt $I=\frac{U}{R}$.`, p: '2*A', min: .5,
        bild: { graph: { x: [0, 8], y: [0, 2.5], ex: 1, ey: .5, nx: '$t$ in ms', ny: '$I$ in A', f: [(t) => 2 * (1 - Math.exp(-t))] } } },
      { a: R`Die Induktivität einer langen Spule ist $L=\mu_0\cdot\frac{N^2\cdot A}{l}$. Wie ändert sich $L$ bei doppelter Windungszahl?`, l: R`$L$ vervierfacht sich.`, min: .5 },
      { a: R`Unter welcher Bedingung ist die Selbstinduktionsspannung einer Spule null?`, l: 'wenn sich die Stromstärke nicht ändert', min: 1, afb: 2 },
      { a: R`In einer Spule ändert sich die Stromstärke um $4 A/s$, dabei misst man $2 V$. **Berechnen Sie** $L$.`, l: R`$L=0,5 H$`, w: R`$L=\frac{U}{\frac{\Delta I}{\Delta t}}$`, p: '2*V/(4*A/s)', min: 1 },
    ],
  ] },
  { id: 'wechselstrom', name: 'Schwingkreis, Wechselstrom', n: 'eN', saetze: [
    [
      { a: R`**Geben Sie** den Wechselstromwiderstand einer idealen Spule **an**.`, l: R`$X_L=\omega\cdot L$`, min: .5 },
      { a: R`**Geben Sie** den Wechselstromwiderstand eines Kondensators **an**.`, l: R`$X_C=\frac{1}{\omega\cdot C}$`, min: .5 },
      { a: R`Eine Spule mit $L=0,1 H$ liegt an einer Wechselspannung mit $\omega=300 s^{-1}$. **Berechnen Sie** $X_L$.`, l: R`$X_L=30 Ω$`, p: '300/s*0.1*H', min: 1 },
      { a: R`Eine Lampe liegt mit einem Kondensator in Reihe an einer Wechselspannung. Die Frequenz wird erhöht. Wie ändert sich die Helligkeit?`, l: 'Die Lampe wird heller.', w: R`$X_C$ sinkt.`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Aus welchen zwei Bauteilen besteht ein idealer Schwingkreis?`, l: 'Spule und Kondensator', min: .5 },
      { a: R`Zwischen welchen beiden Feldern pendelt die Energie im Schwingkreis?`, l: 'zwischen elektrischem Feld (Kondensator) und Magnetfeld (Spule)', min: .5 },
      { a: R`**Berechnen Sie** $X_C$ für $C=10 µF$ und $\omega=1000 s^{-1}$.`, l: R`$X_C=100 Ω$`, w: R`$\frac{1}{1000 s^{-1}\cdot 10^{-5} F}$`, p: '1/(1000/s*10*uF)', min: 1.5 },
      { a: R`Wie verhalten sich Stromstärke und Spannung an einer idealen Spule im Wechselstromkreis zueinander?`, l: R`Der Strom läuft der Spannung um $90°$ nach.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Wechselstromwiderstand wächst mit der Frequenz, der einer Spule oder der eines Kondensators?`, l: 'der einer Spule', min: .5 },
      { a: R`Bei der Resonanz einer Reihenschaltung aus Spule und Kondensator gilt $X_L=X_C$. **Lösen Sie** nach $\omega$ **auf**.`, l: R`$\omega=\frac{1}{\sqrt{L\cdot C}}$`, w: R`$\omega^2=\frac{1}{L\cdot C}$`, min: 1.5, afb: 2 },
      { a: R`Welchen Widerstand hat ein idealer Kondensator für Gleichstrom?`, l: 'unendlich groß, es fließt kein dauerhafter Strom', min: .5 },
      { a: R`An einem Kondensator mit $X_C=50 Ω$ liegt $U_{eff}=10 V$. **Berechnen Sie** $I_{eff}$.`, l: R`$I_{eff}=0,2 A$`, p: '10*V/(50*Ohm)', min: 1 },
    ],
  ] },
] });
})();

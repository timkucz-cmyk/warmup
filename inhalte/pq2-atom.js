/* Physik Q2 – Atommodell und Periodensystem. Datenformat: README.md */
'use strict';
(() => {
// Energieniveaus: [[Höhe, Text], …]; Pfeile [[x, von, nach]] mit den Nummern der Niveaus
const niveaus = (stufen, pfeile = []) => {
  const b = { punkte: {}, linien: [], pfeile: [], namen: {}, breit: 6, hoch: Math.max(...stufen.map((s) => s[0])) };
  stufen.forEach(([y, t], i) => { const [l, r] = ['abcde'[i], 'ABCDE'[i]]; b.punkte[l] = [0, y]; b.punkte[r] = [6, y]; b.linien.push(l + r); b.namen[r] = t; });
  pfeile.forEach(([x, von, nach], i) => { const [p, q] = ['uvw'[i], 'xyz'[i]]; b.punkte[p] = [x, stufen[von][0]]; b.punkte[q] = [x, stufen[nach][0]]; b.pfeile.push(p + q); });
  return b;
};
// Potenzialtopf der Breite 4 mit Kurve
const topf = (f) => ({ graph: { x: [0, 4], y: [-2, 2], ex: 1, ey: 1, nx: '$x$ in nm', ny: '$ψ$', f: [f] } });

WARMUP.thema('pq2-atom', { unterthemen: [
  { id: 'modelle', name: 'Atommodelle', saetze: [
    [
      { a: R`Welches Ergebnis hatte Rutherfords Streuversuch mit $\alpha$-Teilchen an einer Goldfolie?`, l: 'Fast alle gehen ungehindert hindurch, einzelne werden stark abgelenkt.', min: 1 },
      { a: R`Was schloss Rutherford aus seinem Streuversuch über den Aufbau des Atoms?`, l: 'winziger, positiver, massereicher Kern in fast leerem Raum', min: .5 },
      { a: R`**Ordnen Sie** zeitlich: Bohr, Dalton, Rutherford, Thomson.`, l: 'Dalton, Thomson, Rutherford, Bohr', min: 1 },
      { a: R`Warum müsste ein Atom nach Rutherfords Modell laut klassischer Physik instabil sein?`, l: 'Kreisende Elektronen strahlen Energie ab und stürzen in den Kern.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie stellte sich Thomson das Atom vor?`, wahl: ['positive Kugel mit eingebetteten Elektronen', 'unteilbare Kugel ohne innere Struktur', 'kleiner Kern mit kreisenden Elektronen'], l: 'A: positive Kugel mit eingebetteten Elektronen', min: 1 },
      { a: R`Welche Annahme machte Bohr über die Bahnen der Elektronen im Atom?`, l: 'Nur bestimmte Bahnen sind erlaubt, dort strahlt das Elektron nicht.', min: 1 },
      { a: R`Ein Atom hat etwa $10^{-10} m$ Durchmesser, sein Kern etwa $10^{-14} m$. Wievielmal so groß ist das Atom?`, l: R`$10^4$-mal so groß`, w: R`$\frac{10^{-10}}{10^{-14}}$`, p: '10**(-10)/10**(-14)', min: 1 },
      { a: R`**Nennen Sie** eine Schwäche des Bohr-Modells.`, l: 'z. B. feste Bahnen verletzen die Unbestimmtheit | passt nur zu Wasserstoff', min: 1, afb: 2 },
    ],
    [
      { a: R`Wodurch ersetzt das quantenmechanische Atommodell die festen Elektronenbahnen?`, l: 'durch Orbitale (Aufenthaltswahrscheinlichkeiten)', min: .5 },
      { a: R`Welches Ergebnis des Rutherford-Versuchs passt nicht zum Thomson-Modell?`, l: R`Einige $\alpha$-Teilchen werden stark abgelenkt oder prallen zurück.`, min: 1, afb: 2 },
      { a: R`Welche Teilchen bilden den Atomkern, welche die Atomhülle?`, l: 'Kern: Protonen und Neutronen, Hülle: Elektronen', min: .5 },
      { a: R`Ein Atomkern wird auf die Größe einer Kugel von $1 cm$ vergrößert. Wie groß ist dann das Atom, wenn es $10^4$-mal so groß ist?`, l: R`$100 m$`, p: '1*cm*10**4', min: 1 },
    ],
  ] },
  { id: 'niveaus', name: 'Emission und Absorption', saetze: [
    [
      { a: R`Was geschieht mit der Energie eines Atoms, wenn es ein Photon aussendet?`, l: 'Sie sinkt genau um die Energie des Photons.', min: .5 },
      { a: R`Ein Atom geht vom oberen in das untere gezeichnete Energieniveau über. **Bestimmen Sie** die Photonenenergie.`, l: R`$3 eV$`, w: R`$-2 eV-(-5 eV)$`, p: '-2*eV-(-5*eV)', min: 1, bild: niveaus([[0, '$-5 eV$'], [3, '$-2 eV$']], [[3, 1, 0]]) },
      { a: R`Ein Atom gibt $2 eV$ als Photon ab. **Bestimmen Sie** die Wellenlänge ($h\cdot c\approx {1240 eV} nm$).`, l: R`$\lambda=620 nm$`, w: R`$\lambda=\frac{h\cdot c}{\Delta E}$`, p: '1240*eV*nm/(2*eV)', min: 1 },
      { a: R`Ein Atom kann nur Photonen mit $4 eV$ oder $6 eV$ absorbieren. Was geschieht mit einem Photon von $5 eV$?`, l: 'Es wird nicht absorbiert, die Energie muss genau passen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie heißt der Zustand mit der kleinsten Energie eines Atoms?`, l: 'Grundzustand', min: .5 },
      { a: R`Wie viele verschiedene Photonenenergien können beim Übergang zwischen drei Energieniveaus höchstens entstehen?`, l: R`$3$`, w: R`$3\to 2$, $3\to 1$, $2\to 1$`, p: 'binomial(3,2)', min: 1 },
      { a: R`Was sieht man im Absorptionsspektrum eines Gases, das mit weißem Licht durchstrahlt wird?`, wahl: ['nur einzelne farbige Linien', 'dunkle Linien im farbigen Spektrum', 'ein lückenloses farbiges Spektrum'], l: 'B: dunkle Linien im farbigen Spektrum', min: 1 },
      { a: R`Warum liegen die dunklen Linien im Absorptionsspektrum eines Gases bei denselben Wellenlängen wie Linien seines Emissionsspektrums?`, l: 'Es sind dieselben Energiedifferenzen zwischen den Niveaus.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Energie muss ein Atom mit diesen Niveaus vom Grundzustand aus für den höchsten gezeichneten Zustand aufnehmen?`, l: R`$7 eV$`, w: R`$-1 eV-(-8 eV)$`, p: '-1*eV-(-8*eV)', min: 1, bild: niveaus([[0, '$-8 eV$'], [2.4, '$-3 eV$'], [3.6, '$-1 eV$']]) },
      { a: R`Beim Franck-Hertz-Versuch mit Quecksilber geben Elektronen je Anregungsstoß $4,9 eV$ ab. Bei welcher Spannung können sie zweimal anregen?`, l: R`ab etwa $9,8 V$`, p: '2*4.9*V', min: 1 },
      { a: R`Was zeigt der Franck-Hertz-Versuch über Atome?`, l: 'Sie nehmen Energie nur in bestimmten Portionen auf.', min: .5 },
      { a: R`Kann ein stoßendes Elektron mit $6 eV$ ein Atom anregen, das $4,9 eV$ benötigt? **Begründen Sie**.`, l: R`Ja, es behält den Rest von $1,1 eV$ als kinetische Energie.`, w: 'anders als beim Photon', p: '6*eV-4.9*eV', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'wasserstoff', name: 'Linienspektrum Wasserstoff', saetze: [
    [
      { a: R`Wie sieht das Emissionsspektrum von atomarem Wasserstoff aus?`, l: 'einzelne farbige Linien auf dunklem Grund', min: .5 },
      { a: R`Für Wasserstoff gilt $E_n=-\frac{13,6 eV}{n^2}$. **Berechnen Sie** $E_2$.`, l: R`$E_2=-3,4 eV$`, w: R`$13,6:4=3,4$`, p: '-13.6*eV/2**2', min: 1 },
      { a: R`Ein Wasserstoffatom ist im Grundzustand ($-13,6 eV$). **Geben Sie** die Ionisierungsenergie **an**.`, l: R`$13,6 eV$`, p: '0-(-13.6*eV)', min: .5 },
      { a: R`Warum besteht das Spektrum von Wasserstoff aus einzelnen Linien?`, l: 'Die Energieniveaus sind diskret, nur bestimmte Differenzen sind möglich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Auf welchem Niveau enden alle Übergänge der Balmer-Serie von Wasserstoff?`, l: R`auf $n=2$`, min: .5 },
      { a: R`Wasserstoff: $E_1=-13,6 eV$, $E_2=-3,4 eV$. **Berechnen Sie** die Photonenenergie beim Übergang von $n=2$ nach $n=1$.`, l: R`$10,2 eV$`, w: R`$-3,4+13,6=10,2$`, p: '-3.4*eV-(-13.6*eV)', min: 1 },
      { a: R`Welcher Übergang im Wasserstoffatom liefert Licht mit der größten Wellenlänge?`, wahl: [R`von $n=3$ nach $n=2$`, R`von $n=4$ nach $n=2$`, R`von $n=5$ nach $n=2$`], l: R`A: von $n=3$ nach $n=2$`, w: 'kleinste Energiedifferenz', min: 1, afb: 2 },
      { a: R`In welchem Bereich liegt die Lyman-Serie des Wasserstoffs (Übergänge nach $n=1$)?`, l: 'im Ultravioletten', min: .5 },
    ],
    [
      { a: R`Die Skizze zeigt Energieniveaus von Wasserstoff (nicht maßstäblich). Zu welcher Serie gehören die beiden Übergänge?`, l: 'zur Balmer-Serie', w: R`Beide enden bei $n=2$.`, min: 1, bild: niveaus([[0, '$n=1$'], [2, '$n=2$'], [3.1, '$n=3$'], [4.1, '$n=4$']], [[2, 2, 1], [4, 3, 1]]) },
      { a: R`Für Wasserstoff gilt $E_n=-\frac{13,6 eV}{n^2}$. **Berechnen Sie** $E_4$.`, l: R`$E_4=-0,85 eV$`, w: R`$3,4:4=0,85$`, p: '-13.6*eV/4**2', min: 1 },
      { a: R`Was geschieht mit den Abständen der Energieniveaus von Wasserstoff, wenn $n$ größer wird?`, l: R`Sie werden immer kleiner, $E_n$ nähert sich $0$.`, min: .5 },
      { a: R`Wie kann man aus dem Licht eines Sterns auf die Elemente in seiner Hülle schließen?`, l: 'Jedes Element hat eigene Spektrallinien, man vergleicht sie.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'topf', name: 'Potenzialtopf', saetze: [
    [
      { a: R`Welche Werte hat die Wellenfunktion an den Wänden eines unendlich hohen Potenzialtopfs?`, l: R`an beiden Wänden $0$`, min: .5 },
      { a: R`Die Wellenfunktion gehört zu einem unendlich hohen Potenzialtopf der Breite $4 nm$. **Geben Sie** die Quantenzahl $n$ **an**.`, l: R`$n=2$`, w: 'zwei Halbwellen im Topf', p: '2', min: .5, bild: topf((x) => 1.6 * Math.sin(Math.PI * x / 2)) },
      { a: R`Unendlich hoher Potenzialtopf: $E_n=n^2\cdot E_1$ mit $E_1=2 eV$. **Berechnen Sie** $E_3$.`, l: R`$E_3=18 eV$`, w: R`$3^2\cdot 2 eV$`, p: '3**2*2*eV', min: 1 },
      { a: R`Ein Potenzialtopf wird doppelt so breit. Wie ändern sich die Energien $E_n=\frac{h^2\cdot n^2}{8\cdot m\cdot L^2}$?`, l: 'Sie sinken auf ein Viertel.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die möglichen Wellenlängen im unendlich hohen Potenzialtopf der Breite $L$ **an**.`, l: R`$\lambda_n=\frac{2\cdot L}{n}$ mit $n=1, 2, 3, \dots$`, w: R`$L=n\cdot\frac{\lambda}{2}$`, min: 1 },
      { a: R`Ein Elektron ist in einem unendlich hohen Potenzialtopf mit $L=0,6 nm$. **Berechnen Sie** die De-Broglie-Wellenlänge für $n=3$.`, l: R`$\lambda=0,4 nm$`, w: R`$\lambda=\frac{2\cdot L}{n}$`, p: '2*0.6*nm/3', min: 1 },
      { a: R`Potenzialtopf mit $E_n=n^2\cdot E_1$ und $E_1=1 eV$: Welche Energie hat das Photon beim Übergang von $n=3$ nach $n=2$?`, l: R`$5 eV$`, w: R`$9 eV-4 eV$`, p: '(3**2-2**2)*1*eV', min: 1 },
      { a: R`Warum kann ein Elektron im Potenzialtopf nicht die Energie null haben?`, l: 'Es wäre in Ruhe: Impuls genau null trotz begrenztem Ort.', w: 'Widerspruch zur Unbestimmtheitsrelation', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt $|\psi|^2$ eines Elektrons im Potenzialtopf. Wo hält es sich am wahrscheinlichsten auf?`, l: R`bei $x=2 nm$, in der Mitte`, p: '2*nm', min: .5, bild: { graph: { x: [0, 4], y: [0, 4], ex: 1, ey: 1, nx: '$x$ in nm', ny: '$|ψ|^2$', f: [(x) => 3 * Math.sin(Math.PI * x / 4) ** 2] } } },
      { a: R`Was haben die Wellenfunktionen im unendlich hohen Potenzialtopf mit einer eingespannten Saite gemeinsam?`, l: 'Es sind stehende Wellen mit Knoten an den Rändern.', min: .5 },
      { a: R`Wie viele Knoten hat die Wellenfunktion für $n=4$ im Inneren eines unendlich hohen Potenzialtopfs?`, l: R`$3$ Knoten`, w: R`immer $n-1$`, p: '4-1', min: 1 },
      { a: R`Farbstoffe absorbieren Licht. Bei längeren Molekülen ist die absorbierte Wellenlänge größer. **Begründen Sie** mit dem Potenzialtopf.`, l: 'Größere Breite, kleinere Energiedifferenzen, größere Wellenlänge.', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'orbitale', name: 'Orbitale und Quantenzahlen', saetze: [
    [
      { a: R`Was beschreibt ein Orbital?`, l: 'die Aufenthaltswahrscheinlichkeit eines Elektrons im Raum', min: .5 },
      { a: R`Welche Form hat ein s-Orbital, welche ein p-Orbital?`, l: 's: kugelförmig, p: hantelförmig', min: .5 },
      { a: R`Welche Werte kann die Nebenquantenzahl $l$ für $n=3$ annehmen?`, l: R`$l=0; 1; 2$`, w: R`$0\leq l\leq n-1$`, min: 1 },
      { a: R`Gibt es ein 2d-Orbital? **Begründen Sie** mit den Quantenzahlen.`, l: R`Nein, d heißt $l=2$, für $n=2$ ist aber höchstens $l=1$ möglich.`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** die vier Quantenzahlen eines Elektrons im Atom.`, l: 'Haupt-, Neben-, Magnet- und Spinquantenzahl', min: 1 },
      { a: R`**Ordnen Sie** die Buchstaben s, p, d und f den Werten $l=0$ bis $l=3$ zu.`, l: R`s: $0$, p: $1$, d: $2$, f: $3$`, min: .5 },
      { a: R`Wie viele p-Orbitale gibt es zu einer Hauptquantenzahl $n\geq 2$?`, l: R`$3$`, w: R`$m=-1; 0; 1$`, p: 'len(range(-1,2))', min: .5 },
      { a: R`Wie viele Orbitale gehören insgesamt zu $n=3$?`, l: R`$9$`, w: R`$1+3+5=9$`, p: '3**2', min: 1, afb: 2 },
    ],
    [
      { a: R`Wovon hängt die Energie des Elektrons im Wasserstoffatom ab?`, wahl: [R`nur von $m$`, R`nur von $l$ und $m$`, R`nur von $n$`], l: R`C: nur von $n$`, w: 'ohne Feinstruktur', min: .5 },
      { a: R`Welche Werte hat die Magnetquantenzahl $m$ für $l=2$?`, l: R`$m=-2; -1; 0; 1; 2$`, min: 1 },
      { a: R`Welche beiden Werte kann die Spinquantenzahl eines Elektrons haben?`, l: R`$+\frac{1}{2}$ und $-\frac{1}{2}$`, min: .5 },
      { a: R`Lina zeichnet ein Orbital als Kreisbahn, auf der das Elektron läuft. **Nennen Sie** den Fehler.`, l: 'Ein Orbital ist keine Bahn, es zeigt nur Wahrscheinlichkeiten.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'pauli', name: 'Pauli-Prinzip, Periodensystem', saetze: [
    [
      { a: R`Was besagt das Pauli-Prinzip für die Elektronen eines Atoms?`, l: 'Keine zwei Elektronen stimmen in allen vier Quantenzahlen überein.', min: 1 },
      { a: R`Wie viele Elektronen passen höchstens in ein Orbital?`, l: R`$2$, mit entgegengesetztem Spin`, min: .5 },
      { a: R`Wie viele Elektronen passen höchstens in die Schale mit $n=3$?`, l: R`$18$`, w: R`$2\cdot n^2$`, p: '2*3**2', min: 1 },
      { a: R`**Geben Sie** die Elektronenkonfiguration von Kohlenstoff ($Z=6$) **an**.`, l: R`$1\text{s}^2\;2\text{s}^2\;2\text{p}^2$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Was haben die Elemente einer Hauptgruppe im Periodensystem gemeinsam?`, l: 'die Anzahl der Außenelektronen', w: 'deshalb ähnliche chemische Eigenschaften', min: .5 },
      { a: R`Welches Element hat die Konfiguration $1\text{s}^2\;2\text{s}^2\;2\text{p}^6\;3\text{s}^1$?`, l: R`Natrium ($Z=11$)`, w: R`$2+2+6+1=11$`, min: 1 },
      { a: R`Wie viele Elektronen passen insgesamt in die p-Orbitale einer Schale?`, l: R`$6$`, w: R`$3\cdot 2$`, p: '3*2', min: .5 },
      { a: R`Warum reagieren Edelgase kaum mit anderen Stoffen?`, l: 'Ihre äußeren s- und p-Orbitale (bei Helium nur s) sind voll besetzt.', w: 'Diese Konfiguration ist besonders stabil.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was gibt die Ordnungszahl eines Elements an?`, l: 'die Anzahl der Protonen im Kern', min: .5 },
      { a: R`Was gibt die Periode an, in der ein Element im Periodensystem steht?`, l: 'die Hauptquantenzahl der äußersten besetzten Schale', min: 1 },
      { a: R`Welche Reihenfolge gilt beim Auffüllen nach 3p?`, wahl: ['zuerst 3d, dann 4s', 'zuerst 4s, dann 3d', 'zuerst 4p, dann 4s'], l: 'B: zuerst 4s, dann 3d', min: 1 },
      { a: R`Stickstoff hat drei 2p-Elektronen. Wie verteilen sie sich nach der Hund-Regel auf die drei 2p-Orbitale?`, l: 'je eines in jedem Orbital, mit parallelem Spin', min: 1, afb: 2 },
    ],
  ] },
] });
})();

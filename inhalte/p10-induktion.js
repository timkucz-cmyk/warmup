/* Physik 10 – Induktion und Energietransport. Datenformat: README.md */
'use strict';
(() => {
// Transformator: Kern mit je n Windungen auf beiden Schenkeln
const trafo = (n1, n2, t1, t2) => {
  const punkte = { A: [0, 0], B: [5, 0], C: [5, 4], D: [0, 4], E: [1, 1], F: [4, 1], G: [4, 3], H: [1, 3] }, linien = ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE'], rot = [];
  const zeichen = [...'IJKLMNOPQRSTUVWXYZabcdefghijklmnop'];
  const spule = (x, n) => { for (let i = 0; i < n; i++) { const y = 1.2 + 1.6 * (n < 2 ? .5 : i / (n - 1)), [p, q] = zeichen.splice(0, 2); punkte[p] = [x - .7, y]; punkte[q] = [x + .7, y]; rot.push(p + q); } };
  spule(.5, n1); spule(4.5, n2);
  punkte['1'] = [-.5, 1]; punkte['2'] = [-.5, 3]; punkte['3'] = [5.5, 1]; punkte['4'] = [5.5, 3];
  return { punkte, linien, rot, texte: { 12: t1, 34: t2 } };
};
// Magnetfeld senkrecht zur Zeichenebene: Kreuze (hinein) oder Punkte (heraus), dazu ein Elektron mit Bewegungspfeil
const feld = (hinein, von, nach) => {
  const punkte = { E: von, F: nach }, linien = []; let dots = 'E';
  const z = [...'abcdefghijklmnopqrstuvwxyzGHIJKLMNOPQRSTUVWXYZΓΔΘΛ'], d = .16;
  for (const y of [0, 1.5, 3]) for (const x of [0, 1.5, 3, 4.5]) {
    if (hinein) { const [p, q, r, s] = z.splice(0, 4); Object.assign(punkte, { [p]: [x - d, y - d], [q]: [x + d, y + d], [r]: [x - d, y + d], [s]: [x + d, y - d] }); linien.push(p + q, r + s); }
    else { const p = z.shift(); punkte[p] = [x, y]; dots += p; }
  }
  return { punkte, linien, dots, pfeile: ['EF'], texte: { EF: '$v$' }, namen: { E: 'e⁻' } };
};
const sinus = (U, T, x, ex, y, ey, nx) => ({ graph: { x: [0, x], y: [-y, y], ex, ey, f: [(t) => U * Math.sin(2 * Math.PI * t / T)], nx, ny: '$U$ in V' } });

WARMUP.thema('p10-induktion', { unterthemen: [
  { id: 'induktion', name: 'Induktion', saetze: [
    [
      { a: R`Wann wird in einer Spule eine Spannung induziert?`, l: 'wenn sich das Magnetfeld in der Spule ändert', min: .5 },
      { a: R`Ein Stabmagnet liegt ruhig in einer Spule. Zeigt das angeschlossene Voltmeter eine Spannung an?`, l: 'Nein, das Magnetfeld in der Spule ändert sich nicht.', min: .5 },
      { a: R`**Nenne** zwei Möglichkeiten, die induzierte Spannung beim Bewegen eines Magneten zu vergrößern.`, l: 'z. B. schneller bewegen, stärkerer Magnet, mehr Windungen', min: 1 },
      { a: R`Ein Magnet wird erst in eine Spule hinein-, dann wieder herausbewegt. Was fällt am Voltmeter auf?`, l: 'Der Zeiger schlägt erst zur einen, dann zur anderen Seite aus.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ordne** die Spulen nach der induzierten Spannung, wenn der gleiche Magnet gleich schnell eintaucht. Beginne mit der kleinsten.`, l: 'B, C, A', w: 'mehr Windungen, größere Spannung', min: .5, bild: { tabelle: [['Spule', 'A', 'B', 'C'], ['Windungen', '1200', '300', '600']] } },
      { a: R`Muss sich der Magnet bewegen, oder kann man auch die Spule bewegen, um eine Spannung zu induzieren?`, l: 'Beides geht, es kommt auf die Bewegung zueinander an.', min: 1 },
      { a: R`Neben einer Spule wird ein Elektromagnet eingeschaltet. Wird in der Spule eine Spannung induziert?`, l: 'Ja, kurz beim Einschalten, weil sich das Magnetfeld ändert.', min: 1, afb: 2 },
      { a: R`**Nenne** ein Gerät, das die Induktion nutzt.`, l: 'z. B. Generator, Transformator, Induktionsherd, Fahrraddynamo', min: .5 },
    ],
    [
      { a: R`Welcher Vorgang erzeugt **keine** Induktionsspannung?`, wahl: ['Der Magnet rotiert vor der Spule.', 'Magnet und Spule bewegen sich gleich schnell nebeneinander.', 'Der Magnet fällt durch die Spule.'], l: 'B: Magnet und Spule bewegen sich gleich schnell nebeneinander.', w: 'Das Feld in der Spule bleibt gleich.', min: 1 },
      { a: R`**Ergänze:** Je schneller sich das Magnetfeld in einer Spule ändert, desto … ist die induzierte Spannung.`, l: '… größer …', min: .5 },
      { a: R`Ein Magnet induziert in einer Spule mit $200$ Windungen $30 mV$. Welche Spannung entsteht bei $600$ Windungen unter gleichen Bedingungen?`, l: R`$90 mV$`, w: 'dreifache Windungszahl', p: '30*mV*600/200', min: 1 },
      { a: R`Jule sagt: „Ein starker Magnet in der Spule erzeugt immer Spannung.“ **Korrigiere**.`, l: R`Nur ein sich änderndes Magnetfeld induziert eine Spannung.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'lenz', name: 'Lenz’sche Regel', saetze: [
    [
      { a: R`**Ergänze** die Lenz’sche Regel: Der Induktionsstrom ist so gerichtet, dass er …`, l: '… seiner Ursache entgegenwirkt.', min: .5 },
      { a: R`Der Nordpol eines Magneten nähert sich einer geschlossenen Spule. Welcher Pol entsteht an der zugewandten Seite?`, l: 'ein Nordpol, er stößt den Magneten ab', min: 1 },
      { a: R`Der Nordpol eines Magneten wird von einer geschlossenen Spule wegbewegt. Welcher Pol entsteht an der zugewandten Seite?`, l: 'ein Südpol, er zieht den Magneten an', min: 1 },
      { a: R`Welches Grundgesetz der Physik steckt hinter der Lenz’schen Regel?`, l: 'die Energieerhaltung', min: .5 },
    ],
    [
      { a: R`Ein Magnet fällt durch ein Kupferrohr langsamer als durch ein Plastikrohr. **Erkläre** in einem Satz.`, l: 'Induzierte Ströme im Kupfer erzeugen ein Magnetfeld, das ihn bremst.', min: 1.5, afb: 2 },
      { a: R`Zieht Kupfer einen ruhenden Magneten an?`, l: 'Nein, Kupfer ist nicht ferromagnetisch.', min: .5 },
      { a: R`Ein Magnet nähert sich einem Aluminiumring, der frei an Fäden hängt. Wie bewegt sich der Ring?`, l: 'Er weicht aus, bewegt sich also vom Magneten weg.', min: 1 },
      { a: R`Ein hängender Aluminiumring hat einen durchgehenden Schlitz. Stößt ihn ein nahender Magnet deutlich ab?`, l: 'Nein, im offenen Ring fließt kein Strom rundherum.', min: 1 },
    ],
  ] },
  { id: 'lorentz', name: 'Drei-Finger-Regel, Lorentzkraft', saetze: [
    [
      { a: R`Was zeigen Daumen, Zeigefinger und Mittelfinger bei der Drei-Finger-Regel an?`, l: 'Daumen: Bewegung der Elektronen, Zeigefinger: Magnetfeld, Mittelfinger: Kraft', min: .5 },
      { a: R`Welche Hand nimmt man bei der Drei-Finger-Regel für bewegte Elektronen?`, l: 'die linke Hand', w: 'Daumen in Bewegungsrichtung der Elektronen', min: .5 },
      { a: R`Das Magnetfeld zeigt in die Zeichenebene hinein. In welche Richtung wirkt die Kraft auf das Elektron?`, l: 'nach unten', w: 'linke Hand: Daumen rechts, Zeigefinger hinein', min: 1.5, afb: 2, bild: feld(true, [.75, .75], [3.75, .75]) },
      { a: R`Wie heißt die Kraft auf bewegte Ladungen im Magnetfeld?`, l: 'Lorentzkraft', min: .5 },
    ],
    [
      { a: R`Wann wirkt auf ein Elektron im Magnetfeld **keine** Lorentzkraft?`, l: 'wenn es ruht oder sich parallel zu den Feldlinien bewegt', min: 1 },
      { a: R`Das Magnetfeld zeigt aus der Zeichenebene heraus. In welche Richtung wirkt die Kraft auf das Elektron?`, l: 'nach oben', w: 'linke Hand: Daumen rechts, Zeigefinger zu dir', min: 1.5, bild: feld(false, [.75, .75], [3.75, .75]) },
      { a: R`In welchem Winkel steht die Lorentzkraft zur Bewegungsrichtung der Ladung?`, l: R`$90°$ (senkrecht)`, min: .5 },
      { a: R`Ein Elektron wird durch ein Proton ersetzt, Bewegung und Magnetfeld bleiben gleich. Wie ändert sich die Kraftrichtung?`, l: 'Sie kehrt sich um.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Leiter wird quer zu den Feldlinien bewegt. Warum entsteht zwischen seinen Enden eine Spannung?`, l: 'Die Lorentzkraft verschiebt die Elektronen zu einem Ende.', min: 1.5, afb: 2 },
      { a: R`Bewegungsrichtung und Magnetfeld werden beide umgekehrt. Wie ändert sich die Richtung der Lorentzkraft?`, l: 'gar nicht', w: 'zweimal umgekehrt', min: 1 },
      { a: R`Ein Proton fliegt nach rechts. Wohin zeigt der Daumen bei der Drei-Finger-Regel mit der linken Hand?`, l: 'nach links', w: 'Das Proton ist positiv, die Regel gilt für Elektronen.', min: .5 },
      { a: R`**Nenne** eine Größe, von der die Stärke der Lorentzkraft abhängt.`, l: 'z. B. Geschwindigkeit, Ladung, Stärke des Magnetfelds', min: .5 },
    ],
  ] },
  { id: 'generator', name: 'Generator, Wechselspannung', saetze: [
    [
      { a: R`Welche Energieumwandlung findet im Generator statt?`, l: 'kinetische Energie → elektrische Energie', min: .5 },
      { a: R`**Lies** den größten Spannungswert und die Periodendauer **ab**.`, l: R`$6 V$ und $20 ms$`, p: '(6*V,20*ms)', min: 1, bild: sinus(6, 20, 40, 5, 6, 2, '$t$ in ms') },
      { a: R`Welche Frequenz hat die Wechselspannung im europäischen Stromnetz?`, l: R`$50 Hz$`, min: .5 },
      { a: R`Eine Leiterschleife dreht sich gleichmäßig im Magnetfeld. Warum entsteht dabei eine Wechselspannung?`, l: 'Die Feldänderung in der Schleife wechselt jede halbe Drehung das Vorzeichen.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Was ist der Unterschied zwischen Gleich- und Wechselspannung?`, l: 'Bei Wechselspannung ändert sich die Polung regelmäßig.', min: .5 },
      { a: R`Eine Wechselspannung hat die Periodendauer $0,1 s$. **Berechne** die Frequenz.`, l: R`$f=10 Hz$`, w: R`$f=\frac{1}{T}$`, p: '1/(0.1*s)', min: 1 },
      { a: R`Wie heißen der bewegliche und der feststehende Teil eines Generators?`, l: 'Rotor und Stator', min: .5 },
      { a: R`Ein Generator wird schneller gedreht. Wie ändern sich Höhe und Frequenz der Spannung?`, l: 'Beide werden größer.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wodurch unterscheiden sich Elektromotor und Generator in der Energieumwandlung?`, l: R`Motor: elektrisch → kinetisch, Generator: umgekehrt`, min: 1 },
      { a: R`Ein Fahrraddynamo erzeugt eine Wechselspannung mit $20 Hz$. Wie lang ist die Periodendauer?`, l: R`$T=0,05 s$`, w: R`$T=\frac{1}{f}$`, p: '1/(20*Hz)', min: 1 },
      { a: R`Wie oft wechselt eine Spannung mit $50 Hz$ in einer Sekunde ihre Polung?`, l: R`$100$-mal`, w: 'zweimal je Periode', p: '2*50', min: 1, afb: 2 },
      { a: R`Was treibt den Generator in einem Kohlekraftwerk an?`, l: 'eine Dampfturbine', min: .5 },
    ],
  ] },
  { id: 'trafo', name: 'Transformator', saetze: [
    [
      { a: R`**Gib** den Zusammenhang zwischen Spannungen und Windungszahlen beim idealen Transformator **an**.`, l: R`$\frac{U_1}{U_2}=\frac{N_1}{N_2}$`, min: .5 },
      { a: R`$N_1=1000$, $N_2=100$, $U_1=230 V$: **Berechne** $U_2$ (idealer, unbelasteter Transformator).`, l: R`$U_2=23 V$`, w: R`Verhältnis $10:1$`, p: '230*V*100/1000', min: 1 },
      { a: R`Warum funktioniert ein Transformator nicht mit Gleichspannung?`, l: 'Das Magnetfeld ändert sich nicht, also wird nichts induziert.', min: 1, afb: 2 },
      { a: R`**Nenne** die drei Bauteile eines Transformators.`, l: 'Primärspule, Sekundärspule, Eisenkern', min: .5 },
    ],
    [
      { a: R`**Berechne** $U_2$ aus den gezeichneten Windungen.`, l: R`$U_2=4 V$`, w: R`$\frac{N_2}{N_1}=\frac{2}{6}$`, p: '12*V*2/6', min: 1.5, bild: trafo(6, 2, '12 V', '$U_2$') },
      { a: R`Welche Aufgabe hat der Eisenkern im Transformator?`, l: 'Er leitet das Magnetfeld durch beide Spulen.', min: .5 },
      { a: R`Ein Transformator soll die Spannung verdreifachen. In welchem Verhältnis stehen $N_1$ und $N_2$?`, l: R`$N_1:N_2=1:3$`, p: '(1/3,)', min: 1 },
    ],
    [
      { a: R`**Ergänze** für den idealen Transformator: Wird die Spannung verzehnfacht, dann wird die Stromstärke …`, l: R`… auf ein Zehntel verkleinert.`, w: R`$U_1\cdot I_1=U_2\cdot I_2$`, min: 1 },
      { a: R`Ein idealer Transformator: $U_1=200 V$, $I_1=0,1 A$, $U_2=10 V$. **Berechne** $I_2$.`, l: R`$I_2=2 A$`, w: R`$P=20 W$`, p: '200*V*0.1*A/(10*V)', min: 1.5, afb: 2 },
      { a: R`Welche Größe ist beim idealen Transformator auf beiden Seiten gleich?`, wahl: ['die Spannung', 'die Stromstärke', 'die Leistung'], l: 'C: die Leistung', min: 1 },
    ],
    [
      { a: R`$U_1=230 V$, $U_2=11,5 V$, $N_1=800$. **Berechne** $N_2$.`, l: R`$N_2=40$`, w: R`Verhältnis $20:1$`, p: '800*11.5/230', min: 1.5 },
      { a: R`Warum besteht der Eisenkern aus dünnen, voneinander isolierten Blechen?`, l: 'Das verringert Wirbelströme und damit die Erwärmung.', min: 1, afb: 2 },
      { a: R`Ein Transformator hat $N_1=300$ und $N_2=1500$. Wird die Spannung größer oder kleiner, und um welchen Faktor?`, l: R`größer, Faktor $5$`, p: '1500/300', min: .5 },
      { a: R`Haben Primär- und Sekundärspule eines üblichen Transformators elektrischen Kontakt?`, l: 'Nein, nur das Magnetfeld verbindet sie.', min: .5 },
    ],
  ] },
  { id: 'hochspannung', name: 'Hochspannung', saetze: [
    [
      { a: R`Warum wird elektrische Energie über weite Strecken mit Hochspannung übertragen?`, l: R`Bei gleicher Leistung ist $I$ kleiner, die Leitung erwärmt sich weniger.`, min: 1 },
      { a: R`Eine Leitung soll $1000 W$ bei $200 V$ übertragen. **Berechne** die Stromstärke.`, l: R`$I=5 A$`, w: R`$I=\frac{P}{U}$`, p: '1000*W/(200*V)', min: 1 },
      { a: R`Welches Gerät bringt die Spannung auf $380 kV$ und wieder herunter?`, l: 'der Transformator', min: .5 },
      { a: R`Die Übertragungsspannung wird verzehnfacht, die Leistung bleibt gleich. Auf welchen Bruchteil sinkt die Verlustleistung in der Leitung?`, l: R`auf $\frac{1}{100}$`, w: R`$P_V=R\cdot I^2$, $I$ sinkt auf $\frac{1}{10}$`, p: '(1/10)**2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Gib** die Gleichung für die Verlustleistung in einer Leitung mit Widerstand $R$ und Stromstärke $I$ **an**.`, l: R`$P=R\cdot I^2$`, min: .5 },
      { a: R`Eine Leitung hat den Widerstand $2 Ω$, es fließen $10 A$. **Berechne** die Verlustleistung.`, l: R`$P=200 W$`, w: R`$2 Ω\cdot 100 A^2$`, p: '2*Ohm*(10*A)**2', min: 1 },
      { a: R`Die Stromstärke in einer Leitung wird halbiert. Wie ändert sich die Verlustleistung?`, l: 'Sie sinkt auf ein Viertel.', min: 1, afb: 2 },
      { a: R`Warum bekommt man im Haushalt nicht direkt Hochspannung geliefert?`, l: 'Sie wäre lebensgefährlich und die Geräte sind nicht dafür gebaut.', min: .5 },
    ],
    [
      { a: R`**Bringe** die Stationen in die richtige Reihenfolge: Haushalt (H), Kraftwerk (K), Trafo zum Heruntersetzen (R), Fernleitung (F), Trafo zum Hochsetzen (T).`, l: 'K, T, F, R, H', min: 1 },
      { a: R`**Wandle** $380 kV$ in Volt **um**. Schreibe als Zehnerpotenz.`, l: R`$3,8\cdot 10^5 V$`, p: '380*kV', min: 1 },
      { a: R`Rafael sagt: „Bei höherer Spannung fließt mehr Strom, also gibt es mehr Verlust.“ **Korrigiere** für gleiche Leistung.`, l: R`Bei gleicher Leistung $P=U\cdot I$ ist $I$ kleiner.`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

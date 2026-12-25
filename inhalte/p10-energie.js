/* Physik 10 – Energie und Arbeit. Datenformat: README.md */
'use strict';
(() => {
// Flaschenzug schematisch: n tragende Seilstücke zwischen fester Rolle (oben) und Last
const seile = (n, last) => {
  const punkte = { A: [0, 4], B: [6, 4], C: [1, 1.2], D: [5, 1.2], E: [5, 0], F: [1, 0] }, linien = ['AB', 'CD', 'DE', 'EF', 'FC'];
  [...'GHIK'].slice(0, n).forEach((k, i) => { const x = 1.6 + i * 2.8 / (n - 1), u = 'PQRS'[i]; punkte[k] = [x, 4]; punkte[u] = [x, 1.2]; linien.push(k + u); });
  return { punkte, linien, texte: { FE: last } };
};

WARMUP.thema('p10-energie', { unterthemen: [
  { id: 'formen', name: 'Energieformen, Umwandlung', saetze: [
    [
      { a: R`**Nenne** drei Energieformen.`, l: R`z. B. Höhenenergie, kinetische, elektrische, chemische, thermische Energie`, min: .5 },
      { a: R`**Gib** Formelzeichen und Einheit der Energie **an**.`, l: R`Formelzeichen $E$, Einheit Joule (J)`, min: .5 },
      { a: R`Welche Energieform steckt in einem gespannten Bogen?`, l: 'Spannenergie', min: .5 },
      { a: R`**Beschreibe** die Energieumwandlung in einem Elektromotor.`, l: R`elektrische Energie → kinetische Energie (und thermische Energie)`, min: 1 },
    ],
    [
      { a: R`Ein Ball fällt vom Balkon. Welche Energieform nimmt ab, welche nimmt zu?`, l: R`Höhenenergie nimmt ab, kinetische Energie nimmt zu.`, min: .5 },
      { a: R`In welcher Form ist Energie in Benzin und in Lebensmitteln gespeichert?`, l: 'als chemische Energie', min: .5 },
      { a: R`**Wandle** $3,5 kJ$ in Joule **um**.`, l: R`$3500 J$`, p: '3.5*kJ', min: .5 },
      { a: R`In der Zeitung steht: „Der Haushalt verbraucht Energie.“ **Formuliere** physikalisch richtig.`, l: R`Die Energie wird in andere Formen umgewandelt.`, w: 'Energie kann nicht verloren gehen.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ordne** die Energieformen der Reihe nach: Eine Solarlampe lädt ihren Akku am Tag. (Licht → … → …)`, l: 'Strahlungsenergie → elektrische Energie → chemische Energie', min: 1 },
      { a: R`Ein Auto bremst bis zum Stand. Wohin geht seine kinetische Energie?`, wahl: ['Sie verschwindet.', 'Sie wird zu thermischer Energie.', 'Sie wird zu Höhenenergie.'], l: 'B: Sie wird zu thermischer Energie.', w: 'Bremsen und Reifen werden warm.', min: 1 },
      { a: R`Ein Trampolinspringer ist am tiefsten Punkt und steht kurz still. In welcher Form liegt die Energie vor allem vor?`, l: 'als Spannenergie im Trampolin', min: 1, afb: 2 },
      { a: R`**Wandle** $1 kWh$ in Kilojoule **um**.`, l: R`$3600 kJ$`, w: R`$1000 W\cdot 3600 s$`, p: '1*kWh', min: 1 },
    ],
  ] },
  { id: 'arbeit', name: 'Arbeit', saetze: [
    [
      { a: R`**Gib** die Gleichung für die Arbeit **an**, wenn die Kraft in Wegrichtung wirkt.`, l: R`$W=F\cdot s$`, min: .5 },
      { a: R`Ein Schlitten wird mit $50 N$ über $20 m$ gezogen, die Kraft wirkt in Wegrichtung. **Berechne** die Arbeit.`, l: R`$W=1000 J$`, p: '50*N*20*m', min: .5 },
      { a: R`Welche Einheit ist gleich $1 N\cdot 1 m$?`, l: R`$1 J$ (Joule)`, p: '1*N*1*m', min: .5 },
      { a: R`Jemand hält eine Kiste ruhig auf Brusthöhe. Wird an der Kiste physikalische Arbeit verrichtet? **Begründe**.`, l: R`Nein, denn der Weg in Kraftrichtung ist null.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze:** Verrichtet man an einem Körper Arbeit, dann wird ihm … übertragen.`, l: '… Energie …', min: .5 },
      { a: R`Für die Arbeit $600 J$ wurde ein Weg von $3 m$ zurückgelegt. **Berechne** die Kraft in Wegrichtung.`, l: R`$F=200 N$`, w: R`$F=\frac{W}{s}$`, p: '600*J/(3*m)', min: 1 },
      { a: R`Eine Kiste mit $8 kg$ wird $2 m$ hochgehoben ($g=10 N/kg$). **Berechne** die Hubarbeit.`, l: R`$160 J$`, w: R`$F=80 N$`, p: '8*kg*g_*2*m', min: 1 },
      { a: R`Wie ändert sich die Arbeit, wenn Kraft und Weg beide verdoppelt werden?`, l: 'Sie vervierfacht sich.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** die Arbeit aus dem Diagramm.`, l: R`$W=120 J$`, w: R`Fläche: $20 N\cdot 6 m$`, p: '20*N*6*m', min: 1,
        bild: { graph: { x: [0, 8], y: [0, 30], ex: 1, ey: 5, linien: [[[0, 20], [6, 20], [6, 0]]], nx: '$s$ in m', ny: '$F$ in N' } } },
      { a: R`Mit $W=450 J$ wird ein Wagen durch die Kraft $90 N$ geschoben. Wie lang ist der Weg?`, l: R`$s=5 m$`, w: R`$s=\frac{W}{F}$`, p: '450*J/(90*N)', min: 1 },
      { a: R`Woran wird beim Hochheben eines Rucksacks Arbeit verrichtet, und welche Energie nimmt dabei zu?`, l: 'am Rucksack, seine Höhenenergie nimmt zu', min: 1 },
    ],
  ] },
  { id: 'flaschenzug', name: 'Flaschenzug', saetze: [
    [
      { a: R`Eine Last mit der Gewichtskraft $400 N$ hängt an den gezeichneten Seilstücken (ohne Reibung und Rollengewicht). **Berechne** die Zugkraft am Seil.`, l: R`$F=100 N$`, w: '4 tragende Seilstücke', p: '400*N/4', min: 1, bild: seile(4, '400 N') },
      { a: R`Mit einem Flaschenzug braucht man nur ein Viertel der Kraft. Wie ändert sich der Seilweg?`, l: 'Er ist viermal so lang.', min: .5 },
      { a: R`**Formuliere** die Goldene Regel der Mechanik.`, l: 'Was man an Kraft spart, muss man an Weg zusetzen.', min: .5 },
      { a: R`Ida sagt: „Mit dem Flaschenzug spare ich Arbeit.“ **Korrigiere**.`, l: R`Man spart nur Kraft. Die Arbeit $W=F\cdot s$ bleibt gleich.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Was bewirkt eine feste Rolle, was eine lose Rolle?`, l: R`fest: ändert die Kraftrichtung, lose: halbiert die Zugkraft`, min: 1 },
      { a: R`Eine Last wird mit zwei tragenden Seilstücken $3 m$ gehoben. Wie viel Seil muss man ziehen?`, l: R`$6 m$`, p: '2*3*m', w: 'Jedes Seilstück wird 3 m kürzer.', min: .5 },
      { a: R`Eine Last von $600 N$ soll mit höchstens $150 N$ gehoben werden. Wie viele tragende Seilstücke braucht man (ohne Reibung)?`, l: R`$4$`, w: R`$600 N:150 N$`, p: '600/150', min: 1 },
      { a: R`Warum ist die Zugkraft bei einem echten Flaschenzug größer als berechnet?`, l: 'wegen der Reibung und der Gewichtskraft der losen Rollen', min: 1, afb: 2 },
    ],
  ] },
  { id: 'mechanisch', name: 'Höhen- und kinetische Energie', saetze: [
    [
      { a: R`**Gib** die Gleichung für die Höhenenergie **an**.`, l: R`$E=m\cdot g\cdot h$`, min: .5 },
      { a: R`Ein Koffer mit $20 kg$ liegt $1,5 m$ über dem Boden ($g=10 N/kg$). **Berechne** seine Höhenenergie.`, l: R`$E=300 J$`, p: '20*kg*g_*1.5*m', min: 1 },
      { a: R`Ein Körper bewegt sich doppelt so schnell. Wie ändert sich seine kinetische Energie?`, l: 'Sie vervierfacht sich.', w: R`$E$ hängt von $v^2$ ab.`, min: 1 },
      { a: R`Von welchen Größen hängt die kinetische Energie ab?`, l: R`von Masse $m$ und Geschwindigkeit $v$`, min: .5 },
    ],
    [
      { a: R`**Gib** die Gleichung für die kinetische Energie **an**.`, l: R`$E=\frac{1}{2}\cdot m\cdot v^2$`, min: .5 },
      { a: R`Ein Ball mit $0,4 kg$ fliegt mit $10 m/s$. **Berechne** seine kinetische Energie.`, l: R`$E=20 J$`, w: R`$\frac{1}{2}\cdot 0,4 kg\cdot 100 m^2/s^2$`, p: '0.4*kg*(10*m/s)**2/2', min: 1 },
      { a: R`Ein Körper wird auf die doppelte Höhe gehoben. Wie ändert sich seine Höhenenergie?`, l: 'Sie verdoppelt sich.', min: .5 },
      { a: R`Milo berechnet für $m=2 kg$ und $v=3 m/s$: $E=\frac{1}{2}\cdot 2\cdot 3=3 J$. **Korrigiere**.`, l: R`$E=9 J$, die Geschwindigkeit muss quadriert werden.`, p: '2*kg*(3*m/s)**2/2', min: 1, afb: 2 },
    ],
    [
      { a: R`An welchem Punkt der Bahn ist die kinetische Energie der Kugel am größten (ohne Reibung, Start in A)?`, l: 'in B, dem tiefsten Punkt', min: .5,
        bild: { graph: { x: [0, 10], y: [0, 5], f: [(x) => x <= 4 ? 4 * (1 - x / 4) ** 2 : x <= 6 ? .5 * (x - 4) ** 2 : 4 - .5 * (x - 8) ** 2], punkte: { A: [0, 4], B: [4, 0], C: [8, 4] }, nx: '$s$ in m', ny: '$h$ in m' } } },
      { a: R`Ein Stein fällt aus $5 m$ Höhe ($g=10 m/s^2$, ohne Luftwiderstand). Wie schnell ist er kurz vor dem Boden?`, l: R`$v=10 m/s$`, w: R`$m\cdot g\cdot h=\frac{1}{2}mv^2$, $v^2=100 m^2/s^2$`, p: 'sqrt(2*10*m/s**2*5*m)', min: 1.5, afb: 2 },
      { a: R`Wann ist die Höhenenergie eines Pendels am größten?`, l: 'in den Umkehrpunkten', min: .5 },
    ],
    [
      { a: R`Eine Kugel hat oben $12 J$ Höhenenergie und rollt reibungsfrei bis ganz nach unten. Wie groß ist dort ihre gesamte kinetische Energie?`, l: R`$12 J$`, p: '12*J', w: 'Start aus der Ruhe', min: .5 },
      { a: R`Ein Körper hat $500 J$ Höhenenergie in $10 m$ Höhe ($g=10 N/kg$). **Berechne** seine Masse.`, l: R`$m=5 kg$`, w: R`$m=\frac{E}{g\cdot h}$`, p: '500*J/(g_*10*m)', min: 1 },
      { a: R`Ein Pkw fährt $100 km/h$ statt $50 km/h$. Auf das Wievielfache steigt der Bremsweg bei gleicher Bremskraft?`, wahl: ['auf das Doppelte', 'auf das Dreifache', 'auf das Vierfache'], l: 'C: auf das Vierfache', w: R`vierfache kinetische Energie, $W=F\cdot s$`, min: 1, afb: 2 },
      { a: R`**Vergleiche** die Höhenenergie einer Kiste auf dem Mond mit der auf der Erde bei gleicher Höhe.`, l: R`Auf dem Mond ist sie kleiner, weil $g$ kleiner ist.`, min: 1 },
    ],
  ] },
  { id: 'leistung', name: 'Leistung', saetze: [
    [
      { a: R`Was gibt die Leistung an?`, l: 'wie viel Energie pro Zeit umgesetzt (umgewandelt oder übertragen) wird', min: .5 },
      { a: R`**Gib** Formelzeichen und Einheit der Leistung **an**.`, l: R`Formelzeichen $P$, Einheit Watt (W)`, min: .5 },
      { a: R`In $10 s$ wird die Energie $2000 J$ umgewandelt. **Berechne** die Leistung.`, l: R`$P=200 W$`, w: R`$P=\frac{E}{t}$`, p: '2000*J/(10*s)', min: .5 },
      { a: R`Zwei gleich schwere Personen steigen dieselbe Treppe, eine schneller. **Vergleiche** Arbeit und Leistung.`, l: 'gleiche Arbeit, bei der schnelleren größere Leistung', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Wasserkocher mit $2000 W$ läuft $3 min$. Wie viel Energie wandelt er um?`, l: R`$360 kJ$`, w: R`$2000 W\cdot 180 s$`, p: '2000*W*3*min', min: 1.5 },
      { a: R`**Gib** die Gleichung für die elektrische Leistung mit Spannung und Stromstärke **an**.`, l: R`$P=U\cdot I$`, min: .5 },
      { a: R`An einer Lampe liegen $12 V$ an, es fließen $0,5 A$. **Berechne** die Leistung.`, l: R`$P=6 W$`, p: '12*V*0.5*A', min: .5 },
      { a: R`Ole sagt: „Das Gerät hat eine Leistung von 2 Kilowattstunden.“ **Korrigiere**.`, l: 'kWh ist eine Einheit der Energie, die Leistung misst man in W oder kW.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Gerät wandelt am meisten Energie um?`, l: R`Backofen: $2 kWh$`, w: R`Lampe: $0,1 kWh$, Computer: $0,8 kWh$`, p: 'max(2*1,0.01*10,0.2*4)*kWh', min: 1.5, bild: { tabelle: [['Gerät', 'Backofen', 'Lampe', 'Computer'], ['$P$ in kW', '2', '$0,01$', '$0,2$'], ['$t$ in h', '1', '10', '4']] } },
      { a: R`Ein Heizlüfter mit $1,5 kW$ läuft $4 h$. **Berechne** die Energie in Kilowattstunden.`, l: R`$6 kWh$`, p: '1.5*kW*4*h', min: .5 },
      { a: R`Ein Motor leistet $500 W$. Wie lange braucht er für die Arbeit $2000 J$?`, l: R`$4 s$`, w: R`$t=\frac{W}{P}$`, p: '2000*J/(500*W)', min: 1 },
      { a: R`Welche Einheit ist gleich $1 J/s$?`, l: R`$1 W$ (Watt)`, p: '1*J/s', min: .5 },
    ],
  ] },
  { id: 'wirkungsgrad', name: 'Wirkungsgrad, Energieerhaltung', saetze: [
    [
      { a: R`**Gib** die Gleichung für den Wirkungsgrad **an**.`, l: R`$\eta=\frac{E_\text{nutz}}{E_\text{zu}}$`, min: .5 },
      { a: R`Einer Lampe werden $50 J$ zugeführt, $20 J$ werden als Licht abgegeben. **Berechne** den Wirkungsgrad.`, l: R`$40 %$`, w: R`$\frac{20}{50}$`, p: '20*J/(50*J)', min: 1 },
      { a: R`**Formuliere** den Energieerhaltungssatz.`, l: 'In einem abgeschlossenen System bleibt die Gesamtenergie gleich.', min: .5 },
      { a: R`Kann ein Motor einen Wirkungsgrad von $110 %$ haben? **Begründe**.`, l: 'Nein, er gäbe mehr Energie ab, als ihm zugeführt wird.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** die nutzbare Energie.`, l: R`$25 J$`, w: R`$100 J-75 J$`, p: '100*J-75*J', min: .5,
        bild: { punkte: { A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2], X: [-3, 1], Y: [0, 1], U: [3, 1], V: [6, 1], S: [1.5, 0], T: [1.5, -2] }, linien: ['AB', 'BC', 'CD', 'DA'], pfeile: ['XY', 'UV', 'ST'], breit: 9, texte: { 'XY<': '100 J', 'UV<': '?', 'ST<': '75 J' } } },
      { a: R`Ein Elektromotor hat den Wirkungsgrad $90 %$. Ihm werden $200 J$ zugeführt. Wie viel ist nutzbar?`, l: R`$180 J$`, p: '90*Prozent*200*J', min: 1 },
      { a: R`Ein Pendel kommt nach einiger Zeit zur Ruhe. Widerspricht das der Energieerhaltung? **Begründe**.`, l: 'Nein, die Energie wurde durch Reibung in thermische Energie umgewandelt.', min: 1, afb: 2 },
      { a: R`Was bedeutet ein Wirkungsgrad von $30 %$?`, l: R`$30 %$ der zugeführten Energie werden in die gewünschte Form umgewandelt.`, min: .5 },
    ],
    [
      { a: R`**Ergänze:** Energie kann weder erzeugt noch …`, l: '… vernichtet werden, nur umgewandelt oder übertragen.', min: .5 },
      { a: R`Zwei Geräte mit den Wirkungsgraden $50 %$ und $40 %$ arbeiten hintereinander. Wie groß ist der gesamte Wirkungsgrad?`, l: R`$20 %$`, w: R`$0,5\cdot 0,4$`, p: '50*Prozent*40*Prozent', min: 1, afb: 2 },
      { a: R`Ein Gerät soll $60 J$ nutzbare Energie abgeben, sein Wirkungsgrad ist $20 %$. Wie viel Energie muss man zuführen?`, l: R`$300 J$`, w: R`$60 J:0,2$`, p: '60*J/(20*Prozent)', min: 1 },
      { a: R`In welche Energieform wird die nicht nutzbare Energie bei Maschinen meist umgewandelt?`, l: 'in thermische Energie', min: .5 },
    ],
  ] },
] });
})();

/* Physik 7 – Magnetismus. Datenformat: README.md */
'use strict';
(() => {
// Zwei Stabmagnete nebeneinander, Pole als Buchstaben: a, b links, c, d rechts
const zwei = (a, b, c, d) => ({
  punkte: { A: [0, 0], B: [3, 0], C: [3, 1.2], D: [0, 1.2], E: [4.5, 0], F: [7.5, 0], G: [7.5, 1.2], H: [4.5, 1.2], p: [.7, .6], q: [2.3, .6], r: [5.2, .6], s: [6.8, .6] },
  linien: ['AB', 'BC', 'CD', 'DA', 'EF', 'FG', 'GH', 'HE'], kreise: [['p', 0], ['q', 0], ['r', 0], ['s', 0]], namen: { p: a, q: b, r: c, s: d }, breit: 7.5, hoch: 2,
});
// Ein Stabmagnet mit den Punkten P (am Pol), Q (über der Mitte), R (weit weg)
const punkte = {
  punkte: { A: [0, 0], B: [3, 0], C: [3, 1.2], D: [0, 1.2], n: [.7, .6], s: [2.3, .6], P: [3.4, .6], Q: [1.5, 2.6], R: [6.5, .6] },
  linien: ['AB', 'BC', 'CD', 'DA'], kreise: [['n', 0], ['s', 0]], namen: { n: 'N', s: 'S', P: 'P', Q: 'Q', R: 'R' }, dots: 'PQR', breit: 7.5, hoch: 3.2,
};

WARMUP.thema('p7-magnetismus', { unterthemen: [
  { id: 'pole', name: 'Pole', saetze: [
    [
      { a: R`Wie heißen die beiden Pole eines Magneten?`, l: 'Nordpol und Südpol', min: .5 },
      { a: R`Ziehen sich die beiden Magnete an oder stoßen sie sich ab?`, l: 'Sie ziehen sich an.', w: 'Ungleiche Pole ziehen sich an.', min: .5, bild: zwei('N', 'S', 'N', 'S') },
      { a: R`Wo ist die Wirkung eines Stabmagneten am stärksten?`, l: 'an den Polen (Enden)', min: .5 },
      { a: R`Zwei Metallstäbe ziehen sich an. Sind sicher beide Magnete? **Begründe**.`, l: 'Nein, ein Magnet zieht auch einen Eisenstab an, der kein Magnet ist.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Ergänze:** Gleiche Pole …, ungleiche Pole …`, l: 'Gleiche Pole stoßen sich ab, ungleiche Pole ziehen sich an.', min: .5 },
      { a: R`Der Nordpol eines Magneten stößt den Pol $X$ eines anderen Magneten ab. Welcher Pol ist $X$?`, l: 'ein Nordpol', min: .5 },
      { a: R`Welche Farbe hat bei Schulmagneten meist der Nordpol, welche der Südpol?`, l: 'Nordpol rot, Südpol grün', min: .5 },
      { a: R`Wie kannst du bei zwei gleich aussehenden Stäben zeigen, dass beide Magnete sind?`, l: 'Enden aneinanderhalten: Bei einer Kombination stoßen sie sich ab.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie wirken die beiden Magnete aufeinander?`, l: 'Sie stoßen sich ab.', w: 'Zwei Südpole stehen sich gegenüber.', min: .5, bild: zwei('N', 'S', 'S', 'N') },
      { a: R`Ein Scheibenmagnet schwebt auf einem Stab über einem anderen. Welche Pole liegen sich gegenüber?`, l: 'gleiche Pole', w: 'Sie stoßen sich ab.', min: 1 },
      { a: R`Wo haften an einem Stabmagneten die wenigsten Büroklammern?`, wahl: ['am Nordpol', 'in der Mitte', 'am Südpol'], l: 'B: in der Mitte', min: .5 },
      { a: R`Wirkt ein Magnet auch, ohne einen Eisennagel zu berühren?`, l: 'Ja, durch sein Magnetfeld, schwächer mit wachsendem Abstand.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'stoffe', name: 'Magnetische Stoffe, Abschirmung', saetze: [
    [
      { a: R`**Nenne** die drei Metalle, die ein Magnet bei Raumtemperatur stark anzieht.`, l: 'Eisen, Nickel, Cobalt', min: .5 },
      { a: R`Wird es vom Magneten angezogen? **Ordne** zu: Eisennagel, Kupferdraht, Alufolie, Büroklammer aus Stahl.`, l: 'ja: Eisennagel, Büroklammer; nein: Kupferdraht, Alufolie', min: 1 },
      { a: R`Ein Magnet hält einen Zettel an einer Stahltür. Wirkt der Magnet durch Papier hindurch?`, l: 'ja', min: .5 },
      { a: R`Paul sagt: „Magnete ziehen alle Metalle an.“ **Korrigiere** mit einem Gegenbeispiel.`, l: 'Falsch, z. B. Kupfer oder Aluminium werden nicht angezogen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Mit welchem Stoff kann man ein Magnetfeld abschirmen?`, wahl: ['mit Eisen', 'mit Holz', 'mit Kunststoff'], l: 'A: mit Eisen', min: .5 },
      { a: R`Welche Gegenstände können aus Aluminium sein?`, l: 'Löffel und Dose', w: 'Ein Magnet zieht Aluminium nicht an.', min: .5, bild: { tabelle: [['Gegenstand', 'Löffel', 'Nagel', 'Dose', 'Schraube'], ['angezogen', 'nein', 'ja', 'nein', 'ja']] } },
      { a: R`Auf dem Schrottplatz sollen Eisen und Aluminium getrennt werden. Wie geht das einfach?`, l: 'mit einem Magneten, er zieht nur das Eisen an', min: .5 },
      { a: R`Zwischen Magnet und Büroklammer schiebt man eine dicke Eisenplatte. Die Klammer fällt herunter. **Begründe**.`, l: 'Das Eisen schirmt das Magnetfeld ab.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wirkt ein Magnet durch Glas und Wasser hindurch?`, l: 'Ja, beide schirmen das Magnetfeld nicht ab.', min: .5 },
      { a: R`Eine Büroklammer fällt in ein Glas Wasser. Wie holst du sie heraus, ohne nass zu werden?`, l: 'mit einem Magneten außen am Glas nach oben ziehen', min: .5 },
      { a: R`Eine $1$-Cent-Münze wird vom Magneten angezogen, obwohl sie wie Kupfer aussieht. Was folgt daraus?`, l: 'Sie hat einen Kern aus Stahl, nur die Hülle ist aus Kupfer.', min: 1, afb: 2 },
      { a: R`Warum soll man starke Magnete von Bankkarten mit Magnetstreifen fernhalten?`, l: 'Sie können die gespeicherten Daten löschen.', min: .5 },
    ],
  ] },
  { id: 'elementar', name: 'Elementarmagnete', saetze: [
    [
      { a: R`Woraus besteht Eisen im Modell der Elementarmagnete?`, l: 'aus vielen winzigen Magneten mit Nord- und Südpol', min: .5 },
      { a: R`Wie sind die Elementarmagnete in einem unmagnetisierten Eisennagel angeordnet?`, l: 'ungeordnet, die Wirkungen heben sich auf', min: .5 },
      { a: R`Ein Stabmagnet wird in der Mitte durchgebrochen. Welche Pole hat jedes Stück?`, l: 'einen Nordpol und einen Südpol', min: .5 },
      { a: R`Ein Magnet fällt mehrmals auf den Boden und wird schwächer. **Erkläre** mit dem Modell.`, l: 'Durch die Stöße geraten die Elementarmagnete in Unordnung.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie kannst du einen Eisennagel magnetisieren?`, l: 'mit einem Magneten mehrmals in derselben Richtung darüberstreichen', min: .5 },
      { a: R`Was geschieht mit den Elementarmagneten, wenn ein Eisennagel magnetisiert wird?`, l: 'Die Elementarmagnete richten sich gleich aus.', min: .5 },
      { a: R`Gibt es einen Magneten, der nur einen Nordpol hat? **Begründe**.`, l: 'Nein, schon jeder Elementarmagnet hat beide Pole.', min: 1, afb: 2 },
      { a: R`**Nenne** zwei Möglichkeiten, einen Magneten zu entmagnetisieren.`, l: 'z. B. stark erhitzen, stark erschüttern', min: .5 },
    ],
    [
      { a: R`Ein Stabmagnet wird in $4$ gleiche Stücke zerteilt. Wie viele Pole haben alle Stücke zusammen?`, l: R`$8$`, w: R`$4\cdot 2=8$`, p: '4*2', min: 1 },
      { a: R`Was geschieht, wenn man einen Magneten sehr stark erhitzt?`, wahl: ['Er wird stärker.', 'Seine Pole tauschen.', 'Er verliert seine Wirkung.'], l: 'C: Er verliert seine Wirkung.', min: .5 },
      { a: R`Ein Magnet zieht einen Eisennagel an. An dem Nagel haftet nun ein zweiter Nagel. **Erkläre**.`, l: 'Der Magnet ordnet die Elementarmagnete, der Nagel wird selbst Magnet.', min: 1.5, afb: 2 },
      { a: R`Warum spricht man bei den Elementarmagneten von einem Modell?`, l: 'Man sieht sie nicht, die Vorstellung erklärt aber Beobachtungen.', min: 1 },
    ],
  ] },
  { id: 'feld', name: 'Feldlinien, Erde, Kompass', saetze: [
    [
      { a: R`Womit kann man das Feld eines Magneten sichtbar machen?`, l: 'mit Eisenfeilspänen oder kleinen Kompassnadeln', min: .5 },
      { a: R`In welche Richtung zeigen Feldlinien außerhalb eines Magneten?`, l: 'vom Nordpol zum Südpol', min: .5 },
      { a: R`An welchem der Punkte $P$, $Q$, $R$ ist das Magnetfeld am stärksten?`, l: R`bei $P$`, w: 'direkt am Pol', min: .5, bild: punkte },
      { a: R`Können sich zwei Feldlinien schneiden? **Begründe**.`, l: 'Nein, eine Kompassnadel zeigt an jedem Ort nur in eine Richtung.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`In welche Himmelsrichtung zeigt der Nordpol einer Kompassnadel?`, l: 'nach Norden', min: .5 },
      { a: R`Was gibt die Dichte der Feldlinien an?`, l: 'die Stärke des Magnetfelds: je dichter, desto stärker', min: .5 },
      { a: R`Welcher Magnetpol der Erde liegt in der Nähe des geografischen Nordpols?`, l: 'ein magnetischer Südpol', w: 'Er zieht den Nordpol der Kompassnadel an.', min: 1, afb: 2 },
      { a: R`Warum zeigt ein Kompass neben einem Eisenschrank oft falsch an?`, l: 'Der Schrank verändert das Magnetfeld in seiner Nähe.', min: .5 },
    ],
    [
      { a: R`Woraus besteht die Nadel eines Kompasses?`, l: 'aus einem kleinen, drehbar gelagerten Magneten', min: .5 },
      { a: R`Ein Kompass wird nah an den Südpol eines Stabmagneten gestellt. Welches Ende der Nadel zeigt zum Magneten?`, l: 'der Nordpol der Nadel', min: .5 },
      { a: R`Zwischen zwei Magneten verlaufen Feldlinien direkt von einem zum anderen. Ziehen sie sich an oder stoßen sie sich ab?`, l: 'Sie ziehen sich an.', w: 'Nordpol liegt gegenüber Südpol.', min: 1, afb: 2 },
      { a: R`Du gehst nach Osten. Wohin zeigt der Nordpol der Kompassnadel, von dir aus gesehen?`, wahl: ['nach vorn', 'nach links', 'nach rechts'], l: 'B: nach links', min: 1 },
    ],
  ] },
] });
})();

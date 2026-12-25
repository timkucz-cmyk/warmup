/* Physik 9 – Elektromagnetismus (Handregeln: linke Hand, Elektronen von Minus nach Plus). Datenformat: README.md */
'use strict';
(() => {
// Magnetfeld senkrecht zur Zeichenebene: Kreuze (hinein) oder Punkte (heraus), dazu ein Pfeil für die Elektronen im Leiter
const feld = (hinein, von, nach) => {
  const punkte = { E: von, F: nach }, linien = []; let dots = '';
  const z = [...'abcdefghijklmnopqrstuvwxyzGHIJKLMNOPQRSTUVWXYZΓΔΘΛ'], d = .16;
  for (const y of [0, 1.5, 3]) for (const x of [0, 1.5, 3, 4.5]) {
    if (hinein) { const [p, q, r, s] = z.splice(0, 4); Object.assign(punkte, { [p]: [x - d, y - d], [q]: [x + d, y + d], [r]: [x - d, y + d], [s]: [x + d, y - d] }); linien.push(p + q, r + s); }
    else { const p = z.shift(); punkte[p] = [x, y]; dots += p; }
  }
  return { punkte, linien, dots, pfeile: ['EF'], texte: { EF: 'e⁻' } };
};
const RE = [[.75, .75], [3.75, .75]], HO = [[2.25, .2], [2.25, 1.4]];   // Pfeil nach rechts, nach oben
// Leiter M von oben mit zwei Feldlinien, Punkt P
const leiter = (P) => ({ punkte: { M: [0, 0], P }, kreise: [['M', 1], ['M', 2]], dots: 'MP', namen: { P: '$P$', M: '$M$' } });
// Spule mit Kern, Pole l und r an den Enden, Punkt P rechts daneben
const spule = (l, r) => ({
  punkte: { A: [0, 0], B: [5, 0], C: [5, 1.4], D: [0, 1.4], a: [.6, -.2], b: [1, 1.6], c: [1.4, -.2], d: [1.8, 1.6], e: [2.2, -.2], f: [2.6, 1.6], g: [3, -.2], h: [3.4, 1.6], i: [3.8, -.2], k: [4.2, 1.6], L: [0, .7], R: [5, .7], P: [6.6, .7] },
  flaeche: 'ABCD', rot: ['ab', 'cd', 'ef', 'gh', 'ik'], dots: 'P', namen: { L: l, R: r, P: '$P$' }, breit: 7.5, hoch: 3,
});

WARMUP.thema('p9-elektromagnetismus', { unterthemen: [
  { id: 'leiter', name: 'Magnetfeld eines Leiters', saetze: [
    [
      { a: R`Was entdeckte Ørsted mit einer Kompassnadel neben einem Draht?`, l: 'Ein stromdurchflossener Leiter hat ein Magnetfeld.', min: .5 },
      { a: R`Welche Form haben die Feldlinien um einen geraden, stromdurchflossenen Leiter?`, l: 'Kreise um den Leiter', min: .5 },
      { a: R`Der Strom in einem Leiter wird umgepolt. Was macht eine Kompassnadel daneben?`, l: 'Sie dreht sich in die entgegengesetzte Richtung.', min: 1 },
      { a: R`Die Stromstärke im Leiter wird größer. Wie ändert sich das Magnetfeld?`, l: 'Es wird stärker.', min: .5 },
    ],
    [
      { a: R`Was zeigen Daumen und Finger bei der Linke-Faust-Regel an?`, l: 'Daumen: Bewegung der Elektronen; Finger: Richtung der Feldlinien', min: .5 },
      { a: R`In welche Richtung bewegen sich die Elektronen in einem Leiter?`, l: 'vom Minuspol zum Pluspol', min: .5 },
      { a: R`Im Leiter $M$ kommen die Elektronen aus der Zeichenebene heraus auf dich zu. Wohin zeigt das Magnetfeld im Punkt $P$?`, l: 'nach unten', w: 'linke Faust, Daumen zu dir: Feld im Uhrzeigersinn', min: 1.5, afb: 2, bild: leiter([2, 0]) },
      { a: R`Wo ist das Magnetfeld eines Leiters stärker, $1 cm$ oder $5 cm$ vom Leiter entfernt?`, l: R`$1 cm$ vom Leiter entfernt`, min: .5 },
    ],
    [
      { a: R`Was gibt die Richtung einer Feldlinie an einem Punkt an?`, l: 'wohin der Nordpol einer Kompassnadel dort zeigt', min: 1 },
      { a: R`Ein Draht aus Kupfer wird nicht vom Magneten angezogen. Hat er ein Magnetfeld, wenn Strom fließt?`, l: 'Ja, jeder stromdurchflossene Leiter hat ein Magnetfeld.', min: 1 },
      { a: R`Hin- und Rückleiter eines Kabels liegen dicht nebeneinander. Warum misst man außen kaum ein Magnetfeld?`, l: 'Die Ströme sind entgegengesetzt, ihre Felder heben sich fast auf.', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'spule', name: 'Magnetfeld einer Spule', saetze: [
    [
      { a: R`Welchem Dauermagneten ähnelt das Magnetfeld einer Spule?`, l: 'einem Stabmagneten', min: .5 },
      { a: R`Im Punkt $P$ steht eine Kompassnadel. In welche Richtung zeigt ihr Nordpol?`, l: 'nach links, zum Südpol der Spule', min: 1, bild: spule('N', 'S') },
      { a: R`**Nenne** zwei Möglichkeiten, das Magnetfeld einer Spule zu verstärken.`, l: 'z. B. größere Stromstärke, mehr Windungen, Eisenkern', min: .5 },
      { a: R`Was geschieht mit den Polen einer Spule, wenn man den Strom umpolt?`, l: 'Nordpol und Südpol tauschen die Plätze.', min: .5 },
    ],
    [
      { a: R`Wie verlaufen die Feldlinien im Inneren einer langen Spule?`, l: 'parallel zueinander, gleich dicht', w: 'Das Feld ist dort homogen.', min: .5 },
      { a: R`Wie verlaufen die Feldlinien außerhalb einer Spule?`, l: 'vom Nordpol zum Südpol', min: .5 },
      { a: R`Zwei Spulen hängen nebeneinander, ihre Nordpole zeigen zueinander. Was passiert?`, l: 'Die Spulen stoßen sich ab.', min: .5 },
      { a: R`Spule 1 hat $100$ Windungen auf $10 cm$, Spule 2 hat $200$ Windungen auf $20 cm$, die Stromstärke ist gleich. In welcher ist das Feld stärker?`, l: 'In beiden ist es etwa gleich stark.', w: R`je $10$ Windungen pro cm`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Im Punkt $P$ steht eine Kompassnadel. Ihr Nordpol zeigt nach rechts. Welcher Pol liegt am rechten Ende der Spule?`, l: 'der Nordpol', w: 'Dort treten die Feldlinien aus.', min: 1, bild: spule('?', '?') },
      { a: R`Warum verstärkt ein Eisenkern das Magnetfeld einer Spule?`, l: 'Die Elementarmagnete im Eisen richten sich im Feld aus.', min: 1 },
      { a: R`Welcher Kern verstärkt das Magnetfeld einer Spule deutlich?`, wahl: ['Aluminium', 'Eisen', 'Kupfer'], l: 'B: Eisen', min: .5 },
      { a: R`Kai sagt: „Eine Spule aus Kupferdraht kann kein Magnet sein, denn Kupfer ist nicht magnetisch.“ **Widerlege** das.`, l: 'Das Magnetfeld entsteht durch den Strom, nicht durch das Kupfer.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'elektromagnet', name: 'Elektromagnet und Anwendungen', saetze: [
    [
      { a: R`Woraus besteht ein Elektromagnet?`, l: 'aus einer stromdurchflossenen Spule mit Eisenkern', min: .5 },
      { a: R`**Nenne** einen Vorteil des Elektromagneten gegenüber dem Dauermagneten.`, l: 'z. B. an- und ausschaltbar, Stärke regelbar, umpolbar', min: .5 },
      { a: R`**Nenne** zwei Geräte, in denen ein Elektromagnet steckt.`, l: 'z. B. Klingel, Relais, Lautsprecher, Kran auf dem Schrottplatz', min: .5 },
      { a: R`Warum nimmt man für den Kern Weicheisen und keinen Stahl?`, l: 'Weicheisen verliert den Magnetismus fast ganz, wenn der Strom aus ist.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wozu dient ein Relais?`, l: 'Ein kleiner Strom schaltet damit einen anderen, oft großen Strom.', min: 1 },
      { a: R`Ein Schrottkran hebt Eisenteile mit einem Elektromagneten. Wie lässt er sie wieder los?`, l: 'Der Strom wird ausgeschaltet.', min: .5 },
      { a: R`Welches Metall kann der Schrottkran mit Elektromagnet nicht heben?`, wahl: ['Stahl', 'Eisen', 'Aluminium'], l: 'C: Aluminium', min: .5 },
      { a: R`Ein Elektromagnet wird umgepolt. Zieht er einen Eisennagel noch an? **Begründe**.`, l: 'Ja, Nordpol und Südpol ziehen Eisen beide an.', min: 1, afb: 2 },
    ],
    [
      { a: R`Bei der elektrischen Klingel zieht der Elektromagnet den Klöppel an. Was passiert dabei mit dem Stromkreis?`, l: 'Er wird unterbrochen, der Klöppel schwingt zurück.', min: 1 },
      { a: R`Ein Lautsprecher bekommt Wechselstrom. Was macht die Membran?`, l: 'Sie schwingt hin und her und erzeugt Schall.', min: 1 },
      { a: R`Eine Magnetschwebebahn wird von Elektromagneten gehalten. Was müsste man ändern, damit die Kraft größer wird?`, l: 'die Stromstärke in den Spulen erhöhen', min: 1 },
      { a: R`Im Türöffner sitzt ein Elektromagnet. Was tut er, wenn man auf den Knopf drückt?`, l: 'Es fließt Strom, er wird magnetisch und zieht den Riegel weg.', min: .5 },
    ],
  ] },
  { id: 'kraft', name: 'Kraft auf Leiter', saetze: [
    [
      { a: R`Was passiert mit einem stromdurchflossenen Leiter quer zu einem Magnetfeld?`, l: 'Auf ihn wirkt eine Kraft, er wird ausgelenkt.', min: .5 },
      { a: R`Das Magnetfeld zeigt in die Zeichenebene hinein. Die Elektronen im Leiter bewegen sich nach rechts. Wohin wirkt die Kraft?`, l: 'nach unten', w: 'linke Hand: Daumen rechts, Zeigefinger hinein', min: 1.5, afb: 2, bild: feld(true, ...RE) },
      { a: R`Was zeigen die drei Finger der linken Hand bei der Drei-Finger-Regel?`, l: 'Daumen: Elektronen, Zeigefinger: Magnetfeld, Mittelfinger: Kraft', min: 1 },
      { a: R`Wovon hängt die Größe der Kraft auf den Leiter ab? **Nenne** zwei Größen.`, l: 'z. B. Stromstärke, Stärke des Magnetfelds, Länge im Feld', min: .5 },
    ],
    [
      { a: R`Welche Richtung hat die Kraft auf den Leiter im Vergleich zu Strom und Magnetfeld?`, l: 'Sie ist orthogonal zu beiden.', min: .5 },
      { a: R`Bei einer Leiterschaukel wird der Strom umgepolt. Was ändert sich?`, l: 'Die Schaukel schwingt zur anderen Seite aus.', min: .5 },
      { a: R`Bei einer Leiterschaukel werden Strom und Magnet beide umgepolt. Wie ändert sich die Richtung der Kraft?`, l: 'gar nicht', w: 'Zweimal umkehren hebt sich auf.', min: 1, afb: 2 },
      { a: R`Ein Leiter liegt parallel zu den Feldlinien. Wie groß ist die Kraft auf ihn?`, l: R`$F=0 N$, es wirkt keine Kraft.`, min: 1 },
    ],
    [
      { a: R`Das Magnetfeld zeigt aus der Zeichenebene heraus. Die Elektronen im Leiter bewegen sich nach oben. Wohin wirkt die Kraft?`, l: 'nach links', w: 'linke Hand: Daumen oben, Zeigefinger zu dir', min: 1.5, afb: 2, bild: feld(false, ...HO) },
      { a: R`In welchem Gerät nutzt man die Kraft auf einen stromdurchflossenen Leiter? **Nenne** eines.`, l: 'z. B. Elektromotor, Lautsprecher', min: .5 },
      { a: R`Wie heißt die Kraft auf bewegte Ladungen im Magnetfeld?`, l: 'Lorentzkraft', min: .5 },
      { a: R`Ein Leiter wird im Magnetfeld ausgelenkt. Wie kann man die Auslenkung vergrößern?`, l: 'z. B. größere Stromstärke, stärkerer Magnet', min: .5 },
    ],
  ] },
  { id: 'motor', name: 'Elektromotor', saetze: [
    [
      { a: R`Welche Energieumwandlung findet im Elektromotor statt?`, l: 'elektrische Energie in Bewegungsenergie (und Wärme)', min: .5 },
      { a: R`Wie heißen das feste und das drehbare Teil eines Elektromotors?`, l: 'Stator (fest) und Rotor (drehbar)', min: .5 },
      { a: R`Was ist die Aufgabe des Kommutators?`, l: 'Er polt den Strom im Rotor nach jeder halben Umdrehung um.', min: 1 },
      { a: R`Ein Gleichstrommotor hat keinen Kommutator. Was passiert mit dem Rotor?`, l: 'Er bleibt nach höchstens einer halben Drehung stehen.', w: 'Ungleichnamige Pole stehen sich dann gegenüber.', min: 1, afb: 2 },
    ],
    [
      { a: R`Die Pfeile zeigen die Kräfte auf die beiden Seiten einer Leiterschleife. In welche Richtung dreht sie sich um $M$?`, l: 'im Uhrzeigersinn', min: 1,
        bild: { punkte: { A: [-2, 0], B: [2, 0], M: [0, 0], C: [-2, 1.4], D: [2, -1.4], N: [0, -.25] }, linien: ['AB'], pfeile: ['AC', 'BD'], dots: 'ABM', texte: { AC: '$F$', BD: '$F$' }, namen: { N: '$M$' }, breit: 6, hoch: 3.4 } },
      { a: R`**Nenne** zwei Geräte mit Elektromotor.`, l: 'z. B. Mixer, Bohrmaschine, E-Bike, Waschmaschine', min: .5 },
      { a: R`Wie kann man die Drehrichtung eines Gleichstrommotors mit Dauermagnet umkehren?`, l: 'die Anschlüsse der Batterie vertauschen', min: 1 },
      { a: R`Warum dreht sich der Rotor über den Totpunkt hinweg?`, l: 'wegen seines Schwungs, er ist träge', min: 1, afb: 2 },
    ],
    [
      { a: R`Über welche Bauteile gelangt der Strom auf den drehenden Kommutator?`, l: 'über Schleifkontakte (Bürsten)', min: .5 },
      { a: R`Rotor und Stator stehen so, dass sich zwei Nordpole gegenüberstehen. Was passiert?`, l: 'Sie stoßen sich ab, der Rotor dreht sich weiter.', min: .5 },
      { a: R`Wie kann man einen Elektromotor stärker machen? **Nenne** zwei Möglichkeiten.`, l: 'z. B. mehr Windungen, größere Stromstärke, stärkere Magnete', min: 1 },
      { a: R`Ein Motor nimmt $100 J$ elektrische Energie auf und gibt $80 J$ Bewegungsenergie ab. Wie viel Energie wird zu Wärme?`, l: R`$20 J$`, w: R`$100 J-80 J$`, p: '100*J-80*J', min: .5 },
    ],
  ] },
] });
})();

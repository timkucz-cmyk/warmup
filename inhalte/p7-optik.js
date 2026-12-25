/* Physik 7 – Optik. Datenformat: README.md */
'use strict';
(() => {
// Spiegel mit Lot und zwei Strahlen, Einfallswinkel w zum Lot
const spiegel = (w, winkel) => {
  const x = 3 * Math.sin(w * Math.PI / 180), y = 3 * Math.cos(w * Math.PI / 180);
  return { punkte: { A: [-3.5, 0], B: [3.5, 0], O: [0, 0], L: [0, 3.2], P: [-x, y], Q: [x, y] }, linien: ['AB'], verdeckt: ['OL'], pfeile: ['PO', 'OQ'], winkel, namen: { L: 'Lot' }, breit: 7, hoch: 3.6 };
};
// Lampe L, Gegenstand AB, Schirm CD, Schatten PQ
const schatten = {
  punkte: { L: [0, 1.5], A: [2, 1], B: [2, 2], C: [6, -.6], D: [6, 3.6], P: [6, 0], Q: [6, 3] },
  linien: ['AB', 'CD'], rot: ['LP', 'LQ'], dots: 'L', namen: { L: 'Lampe', D: 'Schirm' }, breit: 7, hoch: 4.4,
};
// Lochkamera: Gegenstand FG, Bild BK; Loch zwischen O und N
const kamera = (texte) => ({
  punkte: { F: [0, 0], G: [0, 2], O: [4, .85], N: [4, 1.15], U: [4, -.4], V: [4, 2.4], W: [6, -.4], X: [6, 2.4], B: [6, .5], K: [6, 1.5] },
  linien: ['UW', 'VX', 'WX', 'UO', 'NV'], rot: ['GB', 'FK'], pfeile: ['FG', 'KB'], texte, breit: 7.5, hoch: 4,
});

WARMUP.thema('p7-optik', { unterthemen: [
  { id: 'sehen', name: 'Sender, Empfänger, Sehen', saetze: [
    [
      { a: R`Wann können wir einen Gegenstand sehen?`, l: 'wenn Licht von ihm in unser Auge gelangt', min: .5 },
      { a: R`Selbstleuchtend oder beleuchtet? **Ordne** zu: Sonne, Mond, Kerzenflamme, Buch.`, l: 'selbstleuchtend: Sonne, Kerzenflamme; beleuchtet: Mond, Buch', min: 1 },
      { a: R`Du liest bei Lampenlicht ein Buch. **Gib** den Weg des Lichts **an**.`, l: 'Lampe → Buch → Auge', min: .5 },
      { a: R`Kim sagt: „Zum Sehen sendet das Auge Sehstrahlen aus.“ **Widerlege** das.`, l: 'Dann könnten wir auch im völlig dunklen Raum sehen.', w: 'Das Auge ist ein Empfänger.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ist das Auge ein Sender oder ein Empfänger von Licht?`, l: 'ein Empfänger', min: .5 },
      { a: R`**Nenne** zwei Lichtquellen, die selbst Licht erzeugen.`, l: 'z. B. Sonne, Kerze, LED, Sterne', min: .5 },
      { a: R`Was geschieht mit Licht, das auf ein weißes Blatt Papier trifft?`, wahl: ['Es wird vollständig verschluckt.', 'Es bleibt auf dem Blatt liegen.', 'Es wird in alle Richtungen gestreut.'], l: 'C: Es wird in alle Richtungen gestreut.', min: 1 },
      { a: R`Warum ist ein Radfahrer nachts mit heller Kleidung besser zu sehen als mit dunkler?`, l: 'Helle Kleidung streut mehr Licht, dunkle verschluckt es.', min: 1, afb: 2 },
    ],
    [
      { a: R`Kann man in einem völlig dunklen Raum ein weißes Hemd sehen?`, l: 'Nein, es streut nur Licht, das darauf fällt.', min: .5 },
      { a: R`Warum sind Reflektoren am Fahrrad keine Lichtquellen?`, l: 'Sie werfen nur Licht zurück, das auf sie trifft.', min: 1 },
      { a: R`**Ordne** die Begriffe durchsichtig, durchscheinend, undurchsichtig zu: Fensterglas, Holzbrett, Milchglas.`, l: 'Fensterglas durchsichtig, Holz undurchsichtig, Milchglas durchscheinend', min: 1 },
      { a: R`Ein Laserstrahl läuft durch saubere Luft und ist von der Seite unsichtbar. Warum sieht man ihn im Nebel?`, l: 'Nebeltröpfchen streuen Licht zu unserem Auge.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'schatten', name: 'Lichtausbreitung und Schatten', saetze: [
    [
      { a: R`Wie breitet sich Licht in Luft aus?`, l: 'geradlinig und in alle Richtungen von der Quelle aus', min: .5 },
      { a: R`Wie entsteht ein Schatten?`, l: 'Ein undurchsichtiger Gegenstand hält Licht ab.', min: .5 },
      { a: R`Der Gegenstand wird näher an die Lampe geschoben. Wie ändert sich der Schatten auf dem Schirm?`, l: 'Er wird größer.', min: 1, bild: schatten },
      { a: R`Ein Baum steht zwischen dir und einer Lampe. Du siehst die Lampe nicht. Welche Eigenschaft des Lichts zeigt das?`, l: 'Licht läuft geradlinig, nicht um den Baum herum.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was ist ein Lichtstrahl in der Physik?`, l: 'ein Modell: eine gerade Linie, die den Weg des Lichts zeigt', min: .5 },
      { a: R`Wie viele Schatten hat ein Stab, der von zwei Lampen an verschiedenen Orten beleuchtet wird?`, l: 'zwei', min: .5 },
      { a: R`Wie heißt der Bereich hinter einem Gegenstand, in den von zwei Lampen gar kein Licht fällt?`, l: 'Kernschatten', min: .5 },
      { a: R`Halbschatten bei zwei Lampen: Wie viel Licht kommt dort an?`, wahl: ['nur das Licht einer Lampe', 'das Licht beider Lampen', 'gar kein Licht'], l: 'A: nur das Licht einer Lampe', min: 1, afb: 2 },
    ],
    [
      { a: R`Wann ist dein Schatten in der Sonne länger, mittags oder abends?`, l: 'abends', w: 'Die Sonne steht dann tiefer.', min: .5 },
      { a: R`Licht legt in einer Sekunde etwa $300000 km$ zurück. Wie weit kommt es in $2 s$?`, l: R`$600000 km$`, p: '300000*km*2', min: .5 },
      { a: R`Dein Schatten liegt genau vor dir. Wo steht die Sonne?`, l: 'hinter dir', min: .5 },
      { a: R`Bei einem Gewitter siehst du den Blitz vor dem Donner. **Begründe**.`, l: 'Licht ist viel schneller als Schall.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Gegenstand steht zwischen Lampe und Schirm. Der Schirm wird weiter weg geschoben. Wie ändert sich der Schatten?`, l: 'Er wird größer.', min: 1 },
      { a: R`Warum ist es auf der Nachtseite der Erde dunkel?`, l: 'Sie ist von der Sonne abgewandt, sie liegt im Schatten der Erde.', min: .5 },
      { a: R`Licht braucht von der Sonne zur Erde etwa $500 s$ und legt $300000 km$ je Sekunde zurück. Wie weit ist die Sonne entfernt?`, l: R`$150000000 km$`, w: '150 Millionen Kilometer', p: '300000*km*500', min: 1.5, afb: 2 },
      { a: R`**Ergänze:** Je näher ein Gegenstand an der Lampe steht, desto … ist sein Schatten auf dem Schirm.`, l: '… größer …', min: .5 },
    ],
  ] },
  { id: 'mond', name: 'Mondphasen und Finsternisse', saetze: [
    [
      { a: R`Warum leuchtet der Mond?`, l: 'Er wird von der Sonne beleuchtet und streut ihr Licht.', min: .5 },
      { a: R`**Nenne** die vier wichtigsten Mondphasen der Reihe nach, beginnend mit Neumond.`, l: 'Neumond, zunehmender Halbmond, Vollmond, abnehmender Halbmond', min: 1 },
      { a: R`Welcher Himmelskörper steht bei einer Mondfinsternis in der Mitte?`, l: 'die Erde', w: 'Sonne, Erde, Mond', min: .5 },
      { a: R`Lena sagt: „Bei Halbmond liegt die dunkle Hälfte im Schatten der Erde.“ **Korrigiere**.`, l: 'Nein, die dunkle Seite ist nur von der Sonne abgewandt.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie lange dauert es ungefähr von einem Vollmond bis zum nächsten?`, wahl: ['etwa 1 Woche', 'etwa 4 Wochen', 'etwa 12 Wochen'], l: 'B: etwa 4 Wochen', w: R`rund $29,5$ Tage`, min: .5 },
      { a: R`Welcher Himmelskörper steht bei einer Sonnenfinsternis in der Mitte?`, l: 'der Mond', w: 'Sonne, Mond, Erde', min: .5 },
      { a: R`Bei welcher Mondphase kann eine Sonnenfinsternis entstehen?`, l: 'nur bei Neumond', min: .5 },
      { a: R`Warum gibt es nicht bei jedem Vollmond eine Mondfinsternis?`, l: 'Die Mondbahn ist geneigt, meist läuft der Mond am Erdschatten vorbei.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Finsternis zeigt die Skizze (S Sonne, E Erde, M Mond, nicht maßstäblich)?`, l: 'eine Mondfinsternis', w: 'Der Mond ist im Schatten der Erde.', min: .5,
        bild: { punkte: { S: [0, 0], E: [5, 0], M: [8, 0] }, kreise: [['S', 1.3], ['E', .9], ['M', .6]], namen: { S: 'S', E: 'E', M: 'M' }, breit: 9, hoch: 3 } },
      { a: R`Welcher Teil des Mondes wird bei Vollmond von der Sonne beleuchtet: die ganze Kugel oder die Hälfte?`, l: 'die Hälfte, bei Vollmond sehen wir sie ganz', min: 1 },
      { a: R`Warum sehen nur Menschen in einem schmalen Gebiet eine totale Sonnenfinsternis?`, l: 'Der Kernschatten des Mondes trifft nur einen kleinen Teil der Erde.', min: 1, afb: 2 },
      { a: R`Womit schützt man die Augen beim Beobachten einer Sonnenfinsternis?`, l: 'mit einer speziellen Sonnenfinsternisbrille', w: 'Eine Sonnenbrille reicht nicht.', min: .5 },
    ],
  ] },
  { id: 'lochkamera', name: 'Lochkamera', saetze: [
    [
      { a: R`Wie steht das Bild in einer Lochkamera im Vergleich zum Gegenstand?`, l: 'auf dem Kopf und seitenverkehrt', min: .5 },
      { a: R`**Ergänze** die Gleichung zur Lochkamera: $B:G=$ …`, l: R`$b:g$`, w: 'Bildweite zu Gegenstandsweite', min: .5 },
      { a: R`Lochkamera: Ein Baum ist $4 m$ hoch und $8 m$ vom Loch entfernt, die Bildweite ist $20 cm$. **Berechne** die Bildgröße.`, l: R`$B=10 cm$`, w: 'halb so groß wie die Bildweite', p: '4*m*20*cm/(8*m)', min: 1.5, afb: 2 },
      { a: R`Eine Lochkamera wird näher an den Gegenstand gebracht. Wird das Bild größer oder kleiner?`, l: 'größer', min: .5 },
    ],
    [
      { a: R`Welche Eigenschaft des Lichts erklärt, dass das Bild in der Lochkamera auf dem Kopf steht?`, l: 'die geradlinige Ausbreitung', min: .5, bild: kamera({}) },
      { a: R`Wofür stehen bei der Lochkamera $G$ und $g$?`, l: R`$G$ Gegenstandsgröße, $g$ Gegenstandsweite`, min: .5 },
      { a: R`Das Loch einer Lochkamera wird größer gemacht. Wie ändert sich das Bild?`, wahl: ['heller und schärfer', 'dunkler und schärfer', 'heller und unschärfer'], l: 'C: heller und unschärfer', min: 1, afb: 2 },
      { a: R`Lochkamera: $g=30 cm$, $b=10 cm$. Der Gegenstand ist $6 cm$ groß. **Berechne** die Bildgröße.`, l: R`$B=2 cm$`, w: R`$b:g=1:3$`, p: '6*cm*10*cm/(30*cm)', min: 1 },
    ],
    [
      { a: R`Bei einer Lochkamera ist die Bildweite genauso groß wie die Gegenstandsweite. Wie groß ist das Bild?`, l: 'genauso groß wie der Gegenstand', w: R`$B:G=b:g=1:1$`, min: 1 },
      { a: R`Der Schirm einer Lochkamera wird vom Loch weggezogen. Wie ändert sich das Bild?`, l: 'Es wird größer und dunkler.', min: .5 },
      { a: R`Eine $3 cm$ hohe Kerzenflamme steht $15 cm$ vor einer Lochkamera, ihr Bild ist $2 cm$ hoch. **Berechne** die Bildweite.`, l: R`$b=10 cm$`, w: R`$b=\frac{2}{3}\cdot 15 cm$`, p: '2*cm*15*cm/(3*cm)', min: 1.5, afb: 2 },
      { a: R`Eine Flamme bewegt sich nach links. In welche Richtung bewegt sich ihr Bild in der Lochkamera?`, l: 'nach rechts', w: 'von hinter der Kamera aus gesehen', min: .5 },
    ],
  ] },
  { id: 'reflexion', name: 'Reflexion', saetze: [
    [
      { a: R`**Nenne** das Reflexionsgesetz.`, l: 'Einfallswinkel gleich Reflexionswinkel', min: .5 },
      { a: R`**Gib** den Einfallswinkel und den Reflexionswinkel **an**.`, l: R`beide $40°$`, w: 'gemessen zum Lot', p: '40', min: .5, bild: spiegel(40, { POL: '$40°$' }) },
      { a: R`Der Winkel zwischen Lichtstrahl und Spiegelfläche beträgt $30°$. Wie groß ist der Einfallswinkel?`, l: R`$60°$`, w: R`$90°-30°$`, p: '90-30', min: 1, afb: 2 },
      { a: R`Wie heißt die Hilfslinie, die im Auftreffpunkt senkrecht auf dem Spiegel steht?`, l: 'Lot', min: .5 },
    ],
    [
      { a: R`Ein Lichtstrahl trifft senkrecht auf einen Spiegel. Wohin wird er reflektiert?`, l: 'auf demselben Weg zurück', w: R`Einfallswinkel $0°$`, min: .5 },
      { a: R`Der Winkel zwischen einfallendem und reflektiertem Strahl ist $100°$. Wie groß ist der Einfallswinkel?`, l: R`$50°$`, w: R`$100°:2$`, p: '100/2', min: 1 },
      { a: R`Worin unterscheidet sich die Reflexion an einem Spiegel von der Streuung an einer weißen Wand?`, l: 'Spiegel: eine Richtung, Wand: viele Richtungen', min: 1 },
      { a: R`Mia misst den Einfallswinkel zwischen Strahl und Spiegel. **Korrigiere**.`, l: 'Man misst ihn zwischen Strahl und Lot.', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Einfallswinkel ist $25°$. **Berechne** den Winkel zwischen einfallendem und reflektiertem Strahl.`, l: R`$50°$`, w: R`$2\cdot 25°$`, p: '2*25', min: .5 },
      { a: R`Du stehst $2 m$ vor einem ebenen Spiegel. Wie weit scheint dein Spiegelbild von dir entfernt zu sein?`, l: R`$4 m$`, w: R`$2 m$ bis zum Spiegel, $2 m$ dahinter`, p: '2*2*m', min: 1, afb: 2 },
      { a: R`Wie groß ist dein Spiegelbild in einem ebenen Spiegel im Vergleich zu dir?`, wahl: ['genauso groß', 'halb so groß', 'je nach Abstand verschieden'], l: 'A: genauso groß', min: .5 },
      { a: R`**Nenne** eine Anwendung im Straßenverkehr, die Reflexion am Spiegel nutzt.`, l: 'z. B. Rückspiegel, Verkehrsspiegel', min: .5 },
    ],
  ] },
] });
})();

/* Physik 10 – Klima. Datenformat: README.md */
'use strict';
(() => {
const co2 = R`$\text{CO}_2$`;
// CO2-Gehalt der Luft (Mauna Loa, gerundet)
const kurve = { graph: { x: [1960, 2020], y: [300, 420], ex: 10, ey: 20, linien: [[[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414]]], nx: 'Jahr', ny: 'Anteil in ppm' } };

WARMUP.thema('p10-klima', { hinweis: 'gerundete Beispielwerte', unterthemen: [
  { id: 'wetter', name: 'Wetter und Klima', saetze: [
    [
      { a: R`Was ist der Unterschied zwischen Wetter und Klima?`, l: 'Wetter: kurzfristiger Zustand der Luft, Klima: Mittel über lange Zeit', min: 1 },
      { a: R`Über welchen Zeitraum mittelt man üblicherweise, um das Klima zu beschreiben?`, l: R`über $30$ Jahre`, min: .5 },
      { a: R`Wetter oder Klima? „Am Samstag regnet es in Hamburg.“`, l: 'Wetter', min: .5 },
      { a: R`Jannis sagt: „Letzter Winter war sehr kalt, also gibt es keinen Klimawandel.“ **Korrigiere**.`, l: 'Ein Winter ist Wetter. Klima zeigt sich erst im Mittel vieler Jahre.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** drei Größen, mit denen man das Wetter beschreibt.`, l: 'z. B. Temperatur, Niederschlag, Wind, Luftdruck, Luftfeuchte', min: .5 },
      { a: R`Wetter oder Klima? „In der Sahara fallen im Jahr weniger als $100 mm$ Regen.“`, l: 'Klima', min: .5 },
      { a: R`**Berechne** die mittlere Temperatur.`, l: R`$12 °C$`, w: R`$48:4$`, p: '(8+12+18+10)/4*Celsius', min: 1, bild: { tabelle: [['Uhrzeit', '1', '7', '13', '19'], ['Temperatur in °C', '8', '12', '18', '10']] } },
      { a: R`Warum kann man das Klima für das Jahr 2080 abschätzen, aber nicht das Wetter am 1. Mai 2080?`, l: 'Klima ist ein Mittelwert, einzelne Tage sind nicht vorhersagbar.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'treibhaus', name: 'Treibhauseffekt', saetze: [
    [
      { a: R`Welche Strahlung kommt von der Sonne vor allem an, welche gibt die Erdoberfläche ab?`, l: 'Sonne: vor allem sichtbares Licht, Erde: Infrarotstrahlung', min: .5 },
      { a: R`Was machen Treibhausgase mit der Infrarotstrahlung der Erde?`, l: 'Sie absorbieren sie und strahlen einen Teil zur Erde zurück.', min: .5 },
      { a: R`Ohne natürlichen Treibhauseffekt wäre es im Mittel $-18 °C$ kalt, mit ihm sind es etwa $15 °C$. Wie groß ist der Unterschied?`, l: R`$33 K$`, w: R`$15-(-18)$`, p: '(15-(-18))*K', min: .5 },
      { a: R`Ist der Treibhauseffekt grundsätzlich schädlich? **Begründe**.`, l: 'Nein, der natürliche macht Leben möglich. Problematisch ist die Verstärkung.', min: 1, afb: 2 },
    ],
    [
      { a: R`Links kommt Sonnenlicht an, rechts geht Infrarotstrahlung ins All (je Quadratmeter, Gleichgewicht). Wie viel wird in der Mitte reflektiert?`, l: R`$100 W$`, w: R`$340 W-240 W$`, p: '340*W-240*W', min: 1,
        bild: { punkte: { A: [0, 0], B: [7, 0], P: [1, 3], Q: [2, 0], T: [2.4, 0], U: [3.4, 3], X: [5.5, 0], Y: [5.5, 3] }, linien: ['AB'], pfeile: ['PQ', 'TU', 'XY'], breit: 9, texte: { PQ: '340 W', 'TU<': '?', XY: '240 W' } } },
      { a: R`Was gilt für ein- und ausgehende Strahlungsleistung, wenn die mittlere Temperatur der Erde gleich bleibt?`, l: 'Sie sind gleich groß (Strahlungsgleichgewicht).', min: .5 },
      { a: R`Warum heizt sich die Erde auf, wenn mehr Treibhausgase in der Luft sind?`, l: 'Zunächst wird weniger Energie ins All abgestrahlt, als ankommt.', min: 1, afb: 2 },
      { a: R`**Ergänze:** Helle Flächen wie Eis reflektieren … Sonnenlicht als dunkle Flächen wie Meer.`, l: '… mehr …', min: .5 },
    ],
    [
      { a: R`Was ist der Unterschied zwischen natürlichem und anthropogenem Treibhauseffekt?`, l: 'natürlich: ohne den Menschen, anthropogen: vom Menschen verursacht', min: .5 },
      { a: R`Welche Aussage zum Treibhauseffekt ist richtig?`, wahl: ['Er entsteht durch das Ozonloch.', 'Treibhausgase halten das Sonnenlicht ab.', 'Treibhausgase absorbieren Infrarotstrahlung.'], l: 'C: Treibhausgase absorbieren Infrarotstrahlung.', min: 1 },
      { a: R`Ein Körper wird wärmer. Wie ändert sich die Strahlungsleistung, die er abgibt?`, l: 'Sie wird größer.', w: 'Darum stellt sich ein neues Gleichgewicht ein.', min: .5 },
      { a: R`Die Venus hat eine dichte Atmosphäre aus Kohlenstoffdioxid. Was folgt daraus für ihre Temperatur?`, l: 'Sie ist sehr hoch, weil der Treibhauseffekt sehr stark ist.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gase', name: 'Treibhausgase', saetze: [
    [
      { a: R`**Nenne** drei Treibhausgase.`, l: 'z. B. Kohlenstoffdioxid, Methan, Wasserdampf, Lachgas', min: .5 },
      { a: `**Lies ab**, wie hoch der ${co2}-Anteil im Jahr 2010 war.`, l: R`etwa $390$ ppm`, p: "'390 ppm'", min: .5, bild: kurve },
      { a: `Durch welche Vorgänge gelangt vor allem zusätzliches ${co2} in die Luft?`, l: 'durch das Verbrennen fossiler Brennstoffe (auch durch Rodung)', min: .5 },
      { a: `Warum gilt das Verbrennen von Holz bei nachwachsendem Wald als weniger klimaschädlich als das von Kohle?`, l: `Der Wald nimmt das ${co2} beim Nachwachsen wieder auf.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Woher stammt Methan, das der Mensch verursacht? **Nenne** zwei Quellen.`, l: 'z. B. Rinderhaltung, Reisfelder, Mülldeponien, Lecks bei Erdgas', min: 1 },
      { a: `$1 kg$ Methan wirkt in 100 Jahren etwa wie $28 kg$ ${co2}. Wie viel ${co2} entsprechen $10 kg$ Methan?`, l: R`$280 kg$`, p: '28*kg*10', min: .5 },
      { a: R`Welche beiden Gase machen den größten Teil der Luft aus? Sind sie Treibhausgase?`, l: 'Stickstoff und Sauerstoff, sie sind keine Treibhausgase', min: 1 },
      { a: `Der ${co2}-Anteil stieg seit der Industrialisierung von $280$ ppm auf etwa $420$ ppm. Um wie viel Prozent ist das?`, l: R`um $50 %$`, w: R`$\frac{140}{280}$`, p: '(420-280)/280', min: 1, afb: 2 },
    ],
    [
      { a: R`Was bedeutet die Angabe $400$ ppm?`, l: R`$400$ Teilchen je eine Million Luftteilchen`, min: .5 },
      { a: R`**Gib** $400$ ppm in Prozent **an**.`, l: R`$0,04 %$`, w: R`$\frac{400}{1000000}$`, p: '400/1000000', min: 1 },
      { a: `Lotta sagt: „So wenig ${co2} in der Luft kann gar nichts bewirken.“ **Korrigiere**.`, l: `Schon kleine Anteile absorbieren viel Infrarotstrahlung.`, w: 'Stickstoff und Sauerstoff absorbieren sie kaum.', min: 1, afb: 2 },
      { a: `Wer nimmt ${co2} aus der Luft auf? **Nenne** zwei natürliche Speicher.`, l: 'z. B. Wälder, Ozeane, Moore und Böden', min: .5 },
    ],
  ] },
  { id: 'belege', name: 'Belege und Folgen', saetze: [
    [
      { a: R`**Nenne** zwei Messungen oder Beobachtungen, die die Erwärmung der Erde belegen.`, l: 'z. B. steigende Mitteltemperatur, Gletscherschwund, Meeresspiegelanstieg', min: .5 },
      { a: R`Warum steigt der Meeresspiegel? **Nenne** die zwei wichtigsten Ursachen.`, l: 'Landeis schmilzt und wärmeres Wasser dehnt sich aus.', min: 1 },
      { a: R`Der Meeresspiegel steigt um etwa $4 mm$ pro Jahr. Wie viel Zentimeter sind das in $50$ Jahren bei gleichem Tempo?`, l: R`$20 cm$`, p: '4*mm*50', min: 1 },
      { a: R`Lässt schmelzendes Meereis, das im Wasser schwimmt, den Meeresspiegel deutlich steigen? **Begründe**.`, l: 'Nein, es verdrängt schon vorher so viel Wasser, wie es beim Schmelzen ergibt.', min: 1, afb: 2 },
    ],
    [
      { a: R`Um wie viel ppm stieg der Anteil von Kohlenstoffdioxid von 1990 bis 2010 etwa?`, l: R`um etwa $35$ ppm`, w: R`von etwa $355$ auf $390$`, min: 1, bild: kurve },
      { a: R`Wie kann man den Kohlenstoffdioxid-Gehalt der Luft vor vielen tausend Jahren bestimmen?`, l: 'aus Luftbläschen in Eisbohrkernen', min: .5 },
      { a: R`**Nenne** zwei Folgen des Klimawandels für Norddeutschland.`, l: 'z. B. höhere Sturmfluten, Starkregen, Hitze und Dürre', min: .5 },
      { a: R`Die obere Atmosphäre kühlt ab, während sich die untere erwärmt. Was sagt das über die Sonne als Ursache?`, l: 'Sie ist nicht die Ursache, sonst würden sich beide erwärmen.', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'rueckkopplung', name: 'Rückkopplung', saetze: [
    [
      { a: R`Was ist eine verstärkende (positive) Rückkopplung im Klimasystem?`, l: 'Eine Folge der Erwärmung verstärkt die Erwärmung weiter.', min: .5 },
      { a: R`**Ergänze** die Eis-Rückkopplung: Es wird wärmer → Eis schmilzt → dunkle Flächen reflektieren … → …`, l: '… weniger Sonnenlicht → es wird noch wärmer', min: 1 },
      { a: R`Verstärkend oder abschwächend? „Bei höherer Temperatur strahlt die Erde mehr Infrarotstrahlung ab.“`, l: 'abschwächend', w: 'Mehr Abstrahlung kühlt.', min: 1, afb: 2 },
      { a: R`Welches Gas wird frei, wenn Permafrostböden auftauen und Pflanzenreste ohne Sauerstoff verrotten?`, l: 'Methan', w: 'mit Sauerstoff entsteht Kohlenstoffdioxid', min: .5 },
    ],
    [
      { a: R`Frisches Eis reflektiert $80 %$ des Sonnenlichts, Meerwasser $10 %$. Wie viel von $200 W$ absorbiert jede Fläche?`, l: R`Eis $40 W$, Wasser $180 W$`, p: '(200*W*(100-80)/100,200*W*(100-10)/100)', min: 1.5, afb: 2 },
      { a: R`Warum verstärkt mehr Wasserdampf in der Luft die Erwärmung?`, l: 'Wasserdampf ist selbst ein Treibhausgas.', min: .5 },
      { a: R`Was versteht man unter einem Kippelement im Klimasystem?`, l: 'ein Teil, der sich ab einer Schwelle stark und oft unumkehrbar ändert', min: 1 },
      { a: R`**Nenne** ein Kippelement des Klimasystems.`, l: 'z. B. Grönlandeis, Amazonas-Regenwald, Permafrost', min: .5 },
    ],
  ] },
  { id: 'schutz', name: 'Klimaschutz', saetze: [
    [
      { a: R`Welches Ziel für die Erwärmung nennt das Pariser Klimaabkommen?`, l: R`deutlich unter $2 °C$, möglichst $1,5 °C$`, w: 'gegenüber der vorindustriellen Zeit', min: .5 },
      { a: `Was bedeutet „klimaneutral“?`, l: 'Es gelangen nicht mehr Treibhausgase in die Luft, als wieder gebunden werden.', min: .5 },
      { a: `Ein Auto stößt $150 g$ ${co2} je Kilometer aus. Wie viel ist das auf $1000 km$?`, l: R`$150 kg$`, p: '150*g*1000', min: 1 },
      { a: R`Klimaschutz oder Klimaanpassung? „Eine Stadt erhöht ihren Deich.“`, l: 'Anpassung', w: 'Der Deich verringert den Ausstoß nicht.', min: 1, afb: 2 },
    ],
    [
      { a: `Mit welchem Verkehrsmittel entsteht auf $100 km$ je Person am wenigsten ${co2}? Wie viel Kilogramm sind es?`, l: R`mit der Bahn, $3 kg$`, w: R`$30 g\cdot 100=3000 g$`, p: '30*100*g', min: 1, bild: { tabelle: [['g je Person und km', 'Auto', 'Bahn', 'Flugzeug'], ['Beispielwerte', '150', '30', '230']] } },
      { a: R`**Nenne** zwei Maßnahmen, mit denen ein Haushalt Treibhausgase einspart.`, l: 'z. B. dämmen, Wärmepumpe, weniger fliegen, Rad statt Auto', min: .5 },
      { a: R`Warum hilft Wärmedämmung dem Klima?`, l: 'Es wird weniger geheizt, also weniger Brennstoff verbrannt.', min: .5 },
      { a: R`Eine LED mit $10 W$ ersetzt eine Glühlampe mit $60 W$. Wie viel Energie spart das in $100 h$?`, l: R`$5 kWh$`, w: R`$50 W\cdot 100 h$`, p: '(60*W-10*W)*100*h', min: 1.5, afb: 2 },
    ],
    [
      { a: `Beim Erzeugen von $1 kWh$ in einem Kohlekraftwerk entsteht etwa $1 kg$ ${co2}. Wie viel spart eine Solaranlage mit $5000 kWh$ im Jahr?`, l: R`etwa $5000 kg=5 t$`, p: '5000*kg', min: 1 },
      { a: R`Eine Wärmepumpe macht aus $1 kWh$ elektrischer Energie etwa $3 kWh$ Wärme. Widerspricht das der Energieerhaltung?`, l: R`Nein, $2 kWh$ kommen aus der Umgebung (Luft, Boden).`, min: 1, afb: 2 },
      { a: `Wie kann der Preis für ${co2} zum Klimaschutz beitragen?`, l: 'Fossile Brennstoffe werden teurer, Einsparen lohnt sich mehr.', min: 1 },
      { a: R`Ein Elektroauto wird mit Strom aus Windenergie geladen. Welche Energieform nutzt das Windrad?`, l: 'kinetische Energie der Luft', min: .5 },
    ],
  ] },
] });
})();

/* Physik 7 – Wärmelehre. Datenformat: README.md */
'use strict';
(() => {
const verlauf = (linien, x, y, ex, ey, nx = '$t$ in min') => ({ graph: { x, y, ex, ey, nx, ny: 'Temperatur in °C', linien: [linien] } });

WARMUP.thema('p7-waerme', { unterthemen: [
  { id: 'skalen', name: 'Temperatur, Celsius, Kelvin', saetze: [
    [
      { a: R`Bei welcher Temperatur schmilzt Eis, bei welcher siedet Wasser (auf Meereshöhe)?`, l: R`$0 °C$ und $100 °C$`, min: .5 },
      { a: R`**Rechne** $20 °C$ in Kelvin **um** ($0 °C$ sind $273 K$).`, l: R`$293 K$`, w: R`$20+273=293$`, p: '(20+273)*K', min: .5 },
      { a: R`Wie groß ist der Temperaturunterschied zwischen $-5 °C$ und $12 °C$?`, l: R`$17 K$`, w: R`$12-(-5)=17$`, p: '(12-(-5))*K', min: 1 },
      { a: R`Ali sagt: „$20 °C$ ist doppelt so warm wie $10 °C$.“ Stimmt das?`, l: R`Nein, in Kelvin sind es $293 K$ und $283 K$.`, w: R`Die Celsius-Skala beginnt nicht beim absoluten Nullpunkt.`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie heißt die tiefste mögliche Temperatur, und wie groß ist sie in Kelvin?`, l: R`absoluter Nullpunkt, $0 K$`, min: .5 },
      { a: R`**Rechne** $300 K$ in Grad Celsius **um** ($0 °C$ sind $273 K$).`, l: R`$27 °C$`, w: R`$300-273=27$`, p: '(300-273)*Celsius', min: .5 },
      { a: R`Morgens sind es $-3 °C$, mittags $8 °C$ mehr. Welche Temperatur ist es mittags?`, l: R`$5 °C$`, w: R`$-3+8=5$`, p: '(-3+8)*Celsius', min: .5 },
      { a: R`Gibt es eine Temperatur von $-300 °C$? **Begründe**.`, l: R`Nein, unter $-273 °C$ geht es nicht.`, w: 'absoluter Nullpunkt', p: '-300>=-273', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie hat Celsius seine Skala festgelegt?`, l: 'Schmelz- und Siedepunkt von Wasser, dazwischen 100 gleiche Teile', min: 1 },
      { a: R`Wasser wird von $15 °C$ auf $60 °C$ erwärmt. **Gib** den Temperaturunterschied in Kelvin **an**.`, l: R`$45 K$`, w: R`$60-15=45$`, p: '(60-15)*K', min: .5 },
      { a: R`Welche Körpertemperatur ist für einen gesunden Menschen normal?`, wahl: [R`etwa $37 °C$`, R`etwa $33 °C$`, R`etwa $41 °C$`], l: R`A: etwa $37 °C$`, min: .5 },
      { a: R`Eine Temperatur steigt um $10 °C$. Um wie viel Kelvin steigt sie?`, l: R`um $10 K$`, w: 'Die Schritte beider Skalen sind gleich groß.', p: '10*K', min: 1, afb: 2 },
    ],
  ] },
  { id: 'thermometer', name: 'Thermometer und Diagramme', saetze: [
    [
      { a: R`Warum steigt die Flüssigkeit im Thermometer, wenn es wärmer wird?`, l: 'Sie dehnt sich beim Erwärmen aus.', min: .5 },
      { a: R`Die Skala zeigt ein Stück eines Thermometers in Grad Celsius. **Lies** die markierte Temperatur **ab**.`, l: R`$14 °C$`, w: R`ein Teilstrich: $2 °C$`, p: '14*Celsius', min: .5, bild: { strahl: { von: 0, bis: 30, schritt: 10, teil: 5, zahlen: [0, 10, 20, 30], marken: { T: 14 } } } },
      { a: R`Worauf musst du achten, wenn du die Temperatur einer Flüssigkeit misst?`, l: 'eintauchen, umrühren, warten, auf Augenhöhe ablesen', min: 1 },
      { a: R`Eine Hand war in kaltem, eine in warmem Wasser. Beide kommen in lauwarmes Wasser. Was zeigt der Versuch?`, l: 'Unser Gefühl täuscht, zum Messen braucht man ein Thermometer.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** aus dem Diagramm die Temperatur nach $4 min$ **ab**.`, l: R`$60 °C$`, p: '60*Celsius', min: .5, bild: verlauf([[0, 20], [8, 100]], [0, 8], [0, 100], 1, 20) },
      { a: R`Wasser kühlt in $5 min$ von $80 °C$ auf $65 °C$ ab. Um wie viel Kelvin je Minute sinkt die Temperatur im Mittel?`, l: R`um $3 K$ je Minute`, w: R`$15:5=3$`, p: '(80-65)/5*K', min: 1 },
      { a: R`Welche Größe steht bei einem Temperaturverlauf an der waagerechten Achse?`, l: 'die Zeit', min: .5 },
      { a: R`Heißer Tee steht lange in der Küche ($20 °C$). Wie kalt wird er?`, l: R`auf $20 °C$, die Raumtemperatur`, p: '20*Celsius', min: 1, afb: 2 },
    ],
    [
      { a: R`Was bedeutet im Zeit-Temperatur-Diagramm ein waagerechter Abschnitt?`, l: 'Die Temperatur bleibt gleich.', min: .5 },
      { a: R`Das Diagramm zeigt die Temperatur an einem Tag. Wann war es am wärmsten?`, l: 'um 15 Uhr', min: .5, bild: verlauf([[0, 6], [6, 4], [15, 18], [24, 8]], [0, 24], [0, 20], 3, 4, 'Uhrzeit') },
      { a: R`Auf einem Thermometer liegen zwischen $20 °C$ und $30 °C$ genau $10$ gleiche Abstände. Welcher Wert gehört zu einem Abstand?`, l: R`$1 °C$`, w: R`$10:10=1$`, p: '(30-20)/10*Celsius', min: .5 },
      { a: R`Zwei Thermometer haben gleich viel Flüssigkeit, eines ein dünneres Rohr. Bei welchem steigt die Flüssigkeit höher? **Begründe**.`, l: 'beim dünneren, die Ausdehnung ergibt dort mehr Höhe', min: 1, afb: 2 },
    ],
  ] },
  { id: 'zustaende', name: 'Aggregatzustände', saetze: [
    [
      { a: R`**Nenne** die drei Aggregatzustände.`, l: 'fest, flüssig, gasförmig', min: .5 },
      { a: R`Wie heißt der Übergang von flüssig zu gasförmig bei $100 °C$ in kochendem Wasser?`, l: 'Sieden (Verdampfen)', min: .5 },
      { a: R`Eis schmilzt in einem Glas und wird dabei erwärmt. Welche Temperatur zeigt das Thermometer, solange noch Eis da ist?`, l: R`$0 °C$`, min: 1 },
      { a: R`Nasse Wäsche trocknet auch bei $15 °C$. **Begründe**.`, l: 'Wasser verdunstet auch weit unter der Siedetemperatur.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie heißt der Übergang von gasförmig zu flüssig?`, l: 'Kondensieren', min: .5 },
      { a: R`Das Diagramm zeigt, wie Eis erwärmt wird. In welchem Zeitraum schmilzt es?`, l: R`von $2 min$ bis $6 min$`, w: R`Die Temperatur bleibt bei $0 °C$.`, p: '(2*min,6*min)', min: 1, bild: verlauf([[0, -20], [2, 0], [6, 0], [9, 30]], [0, 9], [-20, 40], 1, 10) },
      { a: R`Beschlagene Brille: Woher kommt das Wasser, wenn du im Winter in einen warmen Raum kommst?`, l: 'Wasserdampf aus der Luft kondensiert am kalten Glas.', min: 1 },
      { a: R`Wasser kocht im Topf. Man dreht den Herd höher. Wird das Wasser heißer als $100 °C$?`, l: 'Nein, es verdampft nur schneller.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie heißt der direkte Übergang von fest zu gasförmig?`, wahl: ['Kondensieren', 'Sublimieren', 'Erstarren'], l: 'B: Sublimieren', min: .5 },
      { a: R`Welchen Zustand hat Alkohol bei $20 °C$? Schmelztemperatur $-114 °C$, Siedetemperatur $78 °C$.`, l: 'flüssig', w: R`$20 °C$ liegt dazwischen.`, min: 1 },
      { a: R`Eine volle Glasflasche mit Wasser wird eingefroren und platzt. **Begründe**.`, l: 'Wasser dehnt sich beim Gefrieren aus.', min: 1, afb: 2 },
      { a: R`Bei welcher Temperatur erstarrt flüssiges Wasser?`, l: R`bei $0 °C$, wie beim Schmelzen`, min: .5 },
    ],
  ] },
  { id: 'teilchen', name: 'Teilchenmodell', saetze: [
    [
      { a: R`In welchem Aggregatzustand schwingen die Teilchen um feste Plätze?`, l: 'im festen', min: .5 },
      { a: R`Was ändert sich an der Bewegung der Teilchen, wenn ein Körper wärmer wird?`, l: 'Sie bewegen sich im Mittel schneller.', min: .5 },
      { a: R`Beim Erwärmen dehnt sich ein Eisenstab aus. Werden die Teilchen größer? **Begründe**.`, l: 'Nein, nur ihre Abstände werden größer.', min: 1, afb: 2 },
      { a: R`In welchem Aggregatzustand sind die Abstände zwischen den Teilchen am größten?`, l: 'im gasförmigen', min: .5 },
    ],
    [
      { a: R`Tinte verteilt sich in Wasser von allein. **Erkläre** mit dem Teilchenmodell.`, l: 'Die Teilchen bewegen sich ständig und mischen sich dadurch.', w: 'Diffusion', min: 1 },
      { a: R`In welchem Wasser verteilt sich Tinte schneller, in kaltem oder in warmem?`, l: 'in warmem', w: 'Die Teilchen sind dort schneller.', min: .5 },
      { a: R`Warum lässt sich Luft in einer Spritze zusammendrücken, Wasser aber kaum?`, l: 'In Luft ist viel Platz zwischen den Teilchen, in Wasser kaum.', min: 1, afb: 2 },
      { a: R`Was ist am absoluten Nullpunkt mit der Bewegung der Teilchen?`, l: 'Sie ist so klein wie möglich.', min: .5 },
    ],
    [
      { a: R`Was befindet sich im Teilchenmodell zwischen den Teilchen eines Gases?`, wahl: ['Luft', 'Staub', 'nichts'], l: 'C: nichts', min: .5 },
      { a: R`Welcher Aggregatzustand passt? „Die Teilchen liegen dicht, können sich aber gegeneinander verschieben.“`, l: 'flüssig', min: .5 },
      { a: R`Warum haben Brücken aus Stahl Dehnungsfugen?`, l: 'Stahl dehnt sich bei Wärme aus und braucht Platz.', min: 1 },
      { a: R`Einem schmelzenden Eiswürfel wird Energie zugeführt, seine Temperatur bleibt aber gleich. Wofür wird die Energie gebraucht?`, l: 'um die Teilchen von ihren festen Plätzen zu lösen', min: 1, afb: 2 },
    ],
  ] },
  { id: 'transport', name: 'Wärmetransport', saetze: [
    [
      { a: R`**Nenne** die drei Arten des Wärmetransports.`, l: 'Wärmeleitung, Wärmeströmung (Konvektion), Wärmestrahlung', min: .5 },
      { a: R`Ein Metalllöffel steckt in heißem Tee, der Griff wird warm. Welche Art des Wärmetransports ist das?`, l: 'Wärmeleitung', min: .5 },
      { a: R`Auf welche Art gelangt Wärme von der Sonne zur Erde?`, l: 'durch Wärmestrahlung', w: 'Dazwischen ist fast kein Stoff.', min: .5 },
      { a: R`Eine Fliese und ein Teppich haben beide $20 °C$. Warum fühlt sich die Fliese kälter an?`, l: 'Sie leitet die Wärme schneller vom Fuß weg.', min: 1, afb: 2 },
    ],
    [
      { a: R`In welche Richtung fließt Wärme von selbst?`, l: 'vom wärmeren zum kälteren Körper', min: .5 },
      { a: R`Guter oder schlechter Wärmeleiter? **Ordne** zu: Kupfer, Styropor, Luft, Aluminium.`, l: 'gut: Kupfer, Aluminium; schlecht: Styropor, Luft', min: 1 },
      { a: R`Warum steigt warme Luft über einer Heizung nach oben?`, l: 'Sie dehnt sich aus und ist leichter als gleich viel kalte Luft.', w: 'geringere Dichte', min: 1 },
      { a: R`Ein Schneemann bekommt einen dicken Wintermantel an. Schmilzt er in der Sonne schneller oder langsamer?`, l: 'langsamer, der Mantel hält die Wärme von außen ab', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Art des Wärmetransports kommt ohne Stoff aus?`, wahl: ['Wärmestrahlung', 'Wärmeströmung', 'Wärmeleitung'], l: 'A: Wärmestrahlung', min: .5 },
      { a: R`Warum hält eine Daunenjacke warm?`, l: 'Die Luft zwischen den Daunen leitet Wärme schlecht.', min: 1 },
      { a: R`Wozu hat eine Thermoskanne verspiegelte Innenwände?`, l: 'Sie werfen Wärmestrahlung zurück.', min: .5 },
      { a: R`Finn sagt: „Die Kälte kommt durch das offene Fenster herein.“ **Verbessere** den Satz physikalisch.`, l: 'Warme Luft strömt hinaus, kalte Luft herein, der Raum gibt Wärme ab.', min: 1.5, afb: 2 },
    ],
  ] },
] });
})();

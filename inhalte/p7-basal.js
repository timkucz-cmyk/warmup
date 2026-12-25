/* Physik 7 – Basal: Einheiten, Größen und Alltagswissen aus Klasse 5 und 6. Datenformat: README.md */
'use strict';
WARMUP.thema('p7-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Längen', a: R`**Wandle** $3 m$ in Zentimeter **um**.`, l: R`$300 cm$`, p: '3*m', min: .5 },
      { t: 'Zeit', a: R`Wie viele Minuten sind $2,5 h$?`, l: R`$150 min$`, w: R`$2,5\cdot 60=150$`, p: '2.5*h', min: .5 },
      { t: 'Wetter', a: R`Mit welchem Gerät misst man die Temperatur?`, l: 'mit einem Thermometer', min: .5 },
      { t: 'Winkel', a: R`Wie groß ist ein rechter Winkel?`, l: R`$90°$`, min: .5 },
    ],
    [
      { t: 'Massen', a: R`**Wandle** $1,5 kg$ in Gramm **um**.`, l: R`$1500 g$`, p: '1.5*kg', min: .5 },
      { t: 'Zahlenstrahl', a: R`Welche Zahl gehört zu $A$?`, l: R`$0,6$`, w: R`ein Teilstrich: $0,2$`, p: '0.6', min: .5, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 5, zahlen: [0, 1, 2], marken: { A: .6 } } } },
      { t: 'Wasser', a: R`Wie heißt gefrorenes Wasser?`, l: 'Eis', min: .5 },
      { t: 'Dezimalzahlen', a: R`**Berechne** $4,5\cdot 10$.`, l: R`$45$`, p: '4.5*10', min: .5 },
    ],
    [
      { t: 'Einheiten', a: R`Welche Einheit passt? „Ein Türrahmen ist etwa $2$ … hoch.“`, l: 'Meter', min: .5 },
      { t: 'Strom', a: R`**Nenne** zwei Geräte zu Hause, die elektrischen Strom brauchen.`, l: 'z. B. Kühlschrank, Fernseher, Waschmaschine', min: .5 },
      { t: 'Negative Zahlen', a: R`Welche Temperatur ist niedriger, $-7 °C$ oder $-2 °C$?`, l: R`$-7 °C$`, p: '-7*Celsius', min: .5 },
      { t: 'Dividieren', a: R`Ein Seil von $6 m$ wird in $4$ gleich lange Stücke geschnitten. Wie lang ist ein Stück?`, l: R`$1,5 m$`, w: R`$6:4=1,5$`, p: '6*m/4', min: 1 },
    ],
    [
      { t: 'Diagramme', a: R`An welchem Tag war es am wärmsten? **Gib** die Temperatur **an**.`, l: R`am Mittwoch, $20 °C$`, p: '20*Celsius', min: .5, bild: { saeulen: { werte: { Mo: 12, Di: 16, Mi: 20, Do: 14 }, schritt: 4, ny: 'Temperatur in °C' } } },
      { t: 'Zeit', a: R`Wie viele Sekunden hat eine Stunde?`, l: R`$3600 s$`, w: R`$60\cdot 60=3600$`, p: '1*h', min: .5 },
      { t: 'Licht', a: R`**Nenne** drei Lichtquellen.`, l: 'z. B. Sonne, Kerze, Taschenlampe', min: .5 },
      { t: 'Längen', a: R`**Wandle** $45 mm$ in Zentimeter **um**.`, l: R`$4,5 cm$`, p: '45*mm', min: .5 },
    ],
    [
      { t: 'Volumen', a: R`Wie viele Milliliter sind $0,5 l$?`, l: R`$500 ml$`, p: '0.5*l', min: .5 },
      { t: 'Magnete', a: R`Was zieht ein Magnet an?`, wahl: ['eine Glasmurmel', 'einen Holzstift', 'einen Eisennagel'], l: 'C: einen Eisennagel', min: .5 },
      { t: 'Brüche', a: R`**Schreibe** $\frac{1}{4}$ als Dezimalzahl.`, l: R`$0,25$`, p: 'Rational(1,4)', min: .5 },
      { t: 'Geschwindigkeit', a: R`Ein Radfahrer fährt in $1 h$ gleichmäßig $15 km$. Wie weit kommt er in $20 min$?`, l: R`$5 km$`, w: R`$20 min$ sind ein Drittel von $1 h$.`, p: '15*km*(20*min)/(1*h)', min: 1, afb: 2 },
    ],
    [
      { t: 'Sicherheit', a: R`Warum darf man nichts in eine Steckdose stecken?`, l: 'Es droht ein lebensgefährlicher Stromschlag.', min: .5 },
      { t: 'Massen', a: R`Welche Masse passt zu einer Tafel Schokolade?`, wahl: ['$100 g$', '$10 kg$', '$1 g$'], l: R`A: $100 g$`, min: .5 },
      { t: 'Runden', a: R`**Runde** $7,86 m$ auf eine Nachkommastelle.`, l: R`$7,9 m$`, p: 'runde(7.86,1)*m', min: .5 },
      { t: 'Temperatur', a: R`Es sind $4 °C$. Nachts wird es $9$ Grad kälter. Welche Temperatur ist es dann?`, l: R`$-5 °C$`, w: R`$4-9=-5$`, p: '(4-9)*Celsius', min: .5 },
    ],
    [
      { t: 'Messen', a: R`Mit welchem Gerät misst man die Masse?`, l: 'mit einer Waage', min: .5 },
      { t: 'Wasser', a: R`Was geschieht mit einer Pfütze an einem warmen Tag?`, l: 'Das Wasser verdunstet.', min: .5 },
      { t: 'Winkel', a: R`Ist der Winkel spitz, recht oder stumpf?`, l: 'spitz', w: R`kleiner als $90°$`, min: .5, bild: { punkte: { S: [0, 0], A: [4, 0], B: [2.6, 2.6] }, linien: ['SA', 'SB'], winkel: { ASB: '$\\alpha$' }, hoch: 3 } },
      { t: 'Längen', a: R`**Wandle** $2,3 km$ in Meter **um**.`, l: R`$2300 m$`, p: '2.3*km', min: .5 },
    ],
    [
      { t: 'Himmel', a: R`Wie lange braucht die Erde für eine Drehung um sich selbst?`, l: R`etwa $24 h$ (ein Tag)`, min: .5 },
      { t: 'Mittelwert', a: R`Drei Messungen ergeben $4 s$, $5 s$ und $6 s$. **Berechne** den Mittelwert.`, l: R`$5 s$`, w: R`$15:3=5$`, p: '(4+5+6)*s/3', min: 1 },
      { t: 'Zeit', a: R`Ein Film beginnt um 19:45 Uhr und dauert $90 min$. Wann endet er?`, l: 'um 21:15 Uhr', min: 1 },
      { t: 'Dezimalzahlen', a: R`**Berechne** $1,2 m+0,35 m$.`, l: R`$1,55 m$`, p: '1.2*m+0.35*m', min: .5 },
    ],
    [
      { t: 'Einheiten', a: R`**Ordne** nach der Größe, beginnend mit der kleinsten: $1 m$, $1 mm$, $1 km$, $1 cm$.`, l: R`$1 mm<1 cm<1 m<1 km$`, min: .5 },
      { t: 'Schatten', a: R`Was brauchst du, damit ein Schatten entsteht?`, l: 'eine Lichtquelle und einen undurchsichtigen Gegenstand', min: .5 },
      { t: 'Tabelle', a: R`Die Pflanze wächst gleichmäßig. **Ergänze** die fehlende Höhe.`, l: R`$9 cm$`, w: R`jede Woche $2 cm$ mehr`, p: '7*cm+2*cm', min: .5, bild: { tabelle: [['Woche', '1', '2', '3', '4'], ['Höhe in cm', '3', '5', '7', '?']] } },
      { t: 'Massen', a: R`**Wandle** $250 g$ in Kilogramm **um**.`, l: R`$0,25 kg$`, p: '250*g', min: .5 },
    ],
    [
      { t: 'Wärme', a: R`Warum trägt man im Winter mehrere Kleidungsschichten?`, l: 'Die Luft dazwischen hält die Körperwärme zurück.', min: 1 },
      { t: 'Zeit', a: R`Wie viele Sekunden sind $1,5 min$?`, l: R`$90 s$`, w: R`$60+30$`, p: '1.5*min', min: .5 },
      { t: 'Prozent', a: R`Wie viel sind $50 %$ von $80 g$?`, l: R`$40 g$`, w: 'die Hälfte', p: '80*g*50/100', min: .5 },
      { t: 'Maßstab', a: R`Auf einer Karte steht $1:1000$. Wie lang sind $3 cm$ auf der Karte in Wirklichkeit?`, l: R`$30 m$`, w: R`$3000 cm$`, p: '3*cm*1000', min: 1, afb: 2 },
    ],
    [
      { t: 'Batterien', a: R`Mit welchen zwei Zeichen sind die Enden einer Batterie markiert?`, l: 'mit Plus (+) und Minus (−)', min: .5 },
      { t: 'Multiplizieren', a: R`**Berechne** $0,5\cdot 0,4$.`, l: R`$0,2$`, p: '0.5*0.4', min: .5 },
      { t: 'Kreis', a: R`Wie viel Grad hat ein voller Kreis?`, l: R`$360°$`, min: .5 },
      { t: 'Volumen', a: R`Ein Wasserhahn füllt in $1 min$ einen Eimer mit $8 l$. Wie viel Wasser fließt in $5 min$?`, l: R`$40 l$`, w: R`$5\cdot 8=40$`, p: '5*8*l', min: .5 },
    ],
    [
      { t: 'Schall', a: R`Womit nehmen wir Schall wahr?`, l: 'mit den Ohren', min: .5 },
      { t: 'Diagramme', a: R`Das Diagramm zeigt eine Wanderung. Wie lange dauerte die Pause?`, l: R`$1 h$`, w: 'Der Weg bleibt dort gleich.', p: '1*h', min: 1, afb: 2, bild: { graph: { x: [0, 5], y: [0, 12], ex: 1, ey: 2, nx: '$t$ in h', ny: 'Weg in km', linien: [[[0, 0], [2, 8], [3, 8], [4, 12]]] } } },
      { t: 'Schätzen', a: R`Wie lang ist ein Auto ungefähr?`, wahl: ['etwa $1 m$', 'etwa $4 m$', 'etwa $12 m$'], l: R`B: etwa $4 m$`, min: .5 },
      { t: 'Dividieren', a: R`**Berechne** $36:100$.`, l: R`$0,36$`, p: '36/100', min: .5 },
    ],
  ] },
] });

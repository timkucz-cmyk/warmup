/* Physik 10 – Basal: je Satz vier Themen aus Klasse 7 und 9. Datenformat: README.md */
'use strict';
WARMUP.thema('p10-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Einheiten', a: R`**Wandle** $2,5 km$ in Meter **um**.`, l: R`$2500 m$`, p: '2.5*km', min: .5 },
      { t: 'Kraft', a: R`**Berechne** die Gewichtskraft auf einen Körper mit $4 kg$ ($g=10 N/kg$).`, l: R`$F_G=40 N$`, w: R`$F_G=m\cdot g$`, p: '4*kg*g_', min: .5 },
      { t: 'Stromkreis', a: R`Warum leuchtet die Lampe nicht?`, l: 'Der Schalter ist offen, der Stromkreis ist nicht geschlossen.', min: .5, bild: { schaltung: { quelle: '6 V', reihe: ['L:', 'S:'] } } },
      { t: 'Formeln umstellen', a: R`**Stelle** $\rho=\frac{m}{V}$ nach $m$ **um**.`, l: R`$m=\rho\cdot V$`, min: 1 },
    ],
    [
      { t: 'Zehnerpotenzen', a: R`**Schreibe** $45000$ mit Zehnerpotenz.`, l: R`$4,5\cdot 10^4$`, p: '45000', min: .5 },
      { t: 'Dichte', a: R`$20 cm^3$ eines Stoffes haben die Masse $54 g$. **Berechne** die Dichte.`, l: R`$2,7 g/cm^3$`, w: 'Das passt zu Aluminium.', p: '54*g/(20*cm**3)', min: 1 },
      { t: 'Optik', a: R`Ein Lichtstrahl trifft unter dem Einfallswinkel $30°$ auf einen Spiegel. Wie groß ist der Reflexionswinkel?`, l: R`$30°$`, w: 'Einfallswinkel = Reflexionswinkel', min: .5 },
      { t: 'Wärme', a: R`**Wandle** $20 °C$ in Kelvin **um** (gerundet).`, l: R`$293 K$`, w: R`$20+273$`, p: '(20+273)*K', min: .5 },
    ],
    [
      { t: 'Diagramme', a: R`Um wie viel dehnt sich die Feder bei $3 N$? **Lies ab**.`, l: R`um $6 cm$`, p: '6*cm', min: .5, bild: { graph: { x: [0, 5], y: [0, 12], ey: 2, linien: [[[0, 0], [5, 10]]], nx: '$F$ in N', ny: '$s$ in cm' } } },
      { t: 'Magnetismus', a: R`Was passiert, wenn man zwei Nordpole aneinander hält?`, l: 'Sie stoßen sich ab.', min: .5 },
      { t: 'Radioaktivität', a: R`Aus welchen Teilchen besteht ein Atomkern?`, l: 'aus Protonen und Neutronen', min: .5 },
      { t: 'Druck', a: R`Eine Kraft von $200 N$ wirkt auf eine Fläche von $0,5 m^2$. **Berechne** den Druck.`, l: R`$400 Pa$`, w: R`$p=\frac{F}{A}$`, p: '200*N/(0.5*m**2)', min: 1 },
    ],
    [
      { t: 'Einheiten', a: R`**Wandle** $1,5 h$ in Sekunden **um**.`, l: R`$5400 s$`, w: R`$1,5\cdot 3600$`, p: '1.5*h', min: 1 },
      { t: 'Hebel', a: R`Links hängen $6 N$ im Abstand $20 cm$ vom Drehpunkt. Welche Kraft hält rechts im Abstand $30 cm$ das Gleichgewicht?`, l: R`$4 N$`, w: R`$6 N\cdot 20 cm=F\cdot 30 cm$`, p: '6*N*20*cm/(30*cm)', min: 1 },
      { t: 'Stromkreis', a: R`**Nenne** zwei Stoffe, die den elektrischen Strom gut leiten.`, l: 'z. B. Kupfer, Aluminium, Eisen, Graphit', min: .5 },
      { t: 'Teilchenmodell', a: R`Was ändert sich an der Bewegung der Teilchen, wenn ein Körper wärmer wird?`, l: 'Sie bewegen sich im Mittel schneller.', min: .5 },
    ],
    [
      { t: 'Formeln umstellen', a: R`**Stelle** $F=D\cdot s$ nach $s$ **um**.`, l: R`$s=\frac{F}{D}$`, min: .5 },
      { t: 'Radioaktivität', a: R`Welche Strahlung wird schon durch ein Blatt Papier abgeschirmt?`, l: 'Alphastrahlung', min: .5 },
      { t: 'Größenordnung', a: R`Welche Masse hat ein Pkw etwa?`, wahl: [R`$150 kg$`, R`$1500 kg$`, R`$15 t$`], l: R`B: $1500 kg$`, min: 1 },
      { t: 'Kraft', a: R`**Berechne** die Gesamtkraft auf den Körper.`, l: R`$5 N$ nach rechts`, w: R`$8 N-3 N$`, p: '8*N-3*N', min: 1, bild: { punkte: { A: [0, 0], B: [2, 0], C: [2, 1.2], D: [0, 1.2], L: [0, .6], M: [2, .6], F: [5.2, .6], G: [-1.2, .6] }, linien: ['AB', 'BC', 'CD', 'DA'], pfeile: ['MF', 'LG'], texte: { 'MF<': '8 N', 'LG': '3 N' } } },
    ],
    [
      { t: 'Halbwertszeit', a: R`Von $80 mg$ eines Stoffes sind nach einer Zeit noch $20 mg$ übrig, die Halbwertszeit ist $5$ Tage. Wie viel Zeit ist vergangen?`, l: R`$10$ Tage`, w: 'zwei Halbwertszeiten', p: '2*5', min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $350 g$ in Kilogramm **um**.`, l: R`$0,35 kg$`, p: '350*g', min: .5 },
      { t: 'Elektromagnet', a: R`**Nenne** zwei Möglichkeiten, einen Elektromagneten zu verstärken.`, l: 'z. B. mehr Windungen, größere Stromstärke, Eisenkern', min: 1 },
      { t: 'Auftrieb', a: R`Ein Körper mit der Dichte $0,9 g/cm^3$ liegt im Wasser ($1 g/cm^3$). Schwimmt er oder sinkt er?`, l: 'Er schwimmt.', w: 'Seine Dichte ist kleiner als die von Wasser.', min: .5 },
    ],
    [
      { t: 'Zehnerpotenzen', a: R`**Schreibe** $0,003$ mit Zehnerpotenz.`, l: R`$3\cdot 10^{-3}$`, p: '0.003', min: .5 },
      { t: 'Optik', a: R`Was macht eine Sammellinse mit parallel einfallendem Licht?`, l: 'Sie bündelt es im Brennpunkt.', min: .5 },
      { t: 'Stromkreis', a: R`Zwei Lampen sind parallel geschaltet, eine fällt aus. Leuchtet die andere weiter?`, l: 'Ja, jeder Zweig bildet einen eigenen Stromkreis.', min: .5 },
      { t: 'Diagramme', a: R`Um wie viel Grad steigt die Temperatur in den ersten $4 min$?`, l: R`um $40 °C$`, w: R`von $20 °C$ auf $60 °C$`, p: '(60-20)*Celsius', min: 1, bild: { graph: { x: [0, 8], y: [0, 100], ey: 20, linien: [[[0, 20], [8, 100]]], punkte: { P: [4, 60] }, nx: '$t$ in min', ny: 'Temperatur in °C' } } },
    ],
    [
      { t: 'Masse und Gewichtskraft', a: R`Eine Astronautin fliegt zum Mond. Was ändert sich: Masse oder Gewichtskraft?`, l: 'die Gewichtskraft', w: 'Die Masse bleibt gleich.', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $3000 cm^3$ in Liter **um**.`, l: R`$3 l$`, w: R`$1 l=1000 cm^3$`, p: '3000*cm**3', min: .5 },
      { t: 'Zerfallsgleichung', a: R`Ein Kern sendet ein Alphateilchen aus. Um wie viel nimmt seine Massenzahl ab?`, l: R`um $4$`, w: '2 Protonen und 2 Neutronen', min: .5 },
      { t: 'Formeln umstellen', a: R`Es gilt $p=\frac{F}{A}$. **Berechne** $F$ für $p=500 Pa$ und $A=2 m^2$.`, l: R`$F=1000 N$`, w: R`$F=p\cdot A$`, p: '500*Pa*2*m**2', min: 1 },
    ],
    [
      { t: 'Federkraft', a: R`Eine Feder mit $D=50 N/m$ wird um $0,2 m$ gedehnt. **Berechne** die Kraft.`, l: R`$F=10 N$`, w: R`$F=D\cdot s$`, p: '50*N/m*0.2*m', min: 1 },
      { t: 'Wärmetransport', a: R`**Nenne** die drei Arten des Wärmetransports.`, l: 'Wärmeleitung, Konvektion (Wärmeströmung), Wärmestrahlung', min: .5 },
      { t: 'Größenordnung', a: R`**Ordne** nach der Größe, beginne mit der kleinsten: Zelle, Atom, Atomkern`, l: 'Atomkern, Atom, Zelle', min: .5 },
      { t: 'Messwerte', a: R`Sind $m$ und $V$ proportional? **Prüfe** mit den Messwerten.`, l: R`Ja, $\frac{m}{V}$ ist immer $3 g/cm^3$.`, p: '6/2==12/4==15/5', min: 1, bild: { tabelle: [['$V$ in $\\text{cm}^3$', '2', '4', '5'], ['$m$ in g', '6', '12', '15']] } },
    ],
    [
      { t: 'Isotope', a: R`Worin unterscheiden sich C-12 und C-14?`, l: R`C-14 hat zwei Neutronen mehr, die Protonenzahl ist gleich.`, min: 1 },
      { t: 'Stromstärke', a: R`Welches Messgerät misst die Stromstärke und in welcher Einheit?`, l: 'das Amperemeter, in Ampere (A)', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $0,4 m^2$ in $\text{cm}^2$ **um**.`, l: R`$4000 cm^2$`, w: R`$1 m^2=10000 cm^2$`, p: '0.4*m**2', min: 1 },
      { t: 'Kraft', a: R`Auf einen ruhenden Ball wirken nach oben und unten je $5 N$. Wie groß ist die Gesamtkraft?`, l: R`$0 N$`, w: 'Kräftegleichgewicht', p: '5*N-5*N', min: .5 },
    ],
    [
      { t: 'Kraft auf Leiter', a: R`Ein stromdurchflossener Leiter liegt quer im Magnetfeld. Was passiert mit ihm?`, l: 'Auf ihn wirkt eine Kraft, er wird ausgelenkt.', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Berechne** $3\cdot 10^4\cdot 2\cdot 10^3$.`, l: R`$6\cdot 10^7$`, w: R`Exponenten addieren: $4+3$`, p: '3*10**4*2*10**3', min: 1 },
      { t: 'Schweredruck', a: R`Um wie viel Bar steigt der Druck im Wasser etwa je $10 m$ Tiefe?`, l: R`um etwa $1 bar$`, min: .5 },
      { t: 'Optik', a: R`Das Licht tritt von Luft in Wasser über. Wird es zum Lot hin oder vom Lot weg gebrochen?`, l: 'zum Lot hin', w: 'schräger Einfall', min: .5 },
    ],
    [
      { t: 'Diagramme', a: R`**Lies ab**, nach welcher Zeit die Hälfte der Kerne zerfallen ist.`, l: R`nach $2 h$`, w: R`von $80$ auf $40$`, p: '2*h', min: .5, bild: { graph: { x: [0, 8], y: [0, 100], ey: 20, f: [(x) => 80 * .5 ** (x / 2)], punkte: { P: [2, 40] }, nx: '$t$ in h', ny: 'Anzahl der Kerne' } } },
      { t: 'Einheiten', a: R`**Wandle** $1 g/cm^3$ in $\text{kg/m}^3$ **um**.`, l: R`$1000 kg/m^3$`, p: '1*g/cm**3', min: 1 },
      { t: 'Elektromotor', a: R`Welche Aufgabe hat der Kommutator im Elektromotor?`, l: 'Er kehrt die Stromrichtung in der Spule jede halbe Drehung um.', min: 1 },
      { t: 'Aggregatzustände', a: R`Wie heißt der Übergang vom flüssigen in den gasförmigen Zustand?`, l: 'Verdampfen (oder Verdunsten)', min: .5 },
    ],
  ] },
] });

/* Physik 9 – Basal: je Satz vier Themen aus Klasse 7 und Mathematik bis Klasse 8. Datenformat: README.md */
'use strict';
WARMUP.thema('p9-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Einheiten', a: R`**Wandle** $3,5 kg$ in Gramm **um**.`, l: R`$3500 g$`, p: '3.5*kg', min: .5 },
      { t: 'Stromkreis', a: R`Welche Bedingung muss erfüllt sein, damit in einem Stromkreis Strom fließt?`, l: 'Er muss geschlossen sein und eine Quelle enthalten.', min: .5 },
      { t: 'Optik', a: R`Ein Lichtstrahl trifft unter dem Einfallswinkel $40°$ auf einen Spiegel. **Gib** den Reflexionswinkel **an**.`, l: R`$40°$`, w: 'Beide Winkel misst man zum Lot.', p: '40', min: .5 },
      { t: 'Wärme', a: R`Wie heißt der Übergang von flüssig zu gasförmig?`, l: 'Verdampfen (oder Verdunsten)', min: .5 },
    ],
    [
      { t: 'Magnetismus', a: R`Was passiert, wenn man einen Nordpol und einen Südpol zueinander hält?`, l: 'Sie ziehen sich an.', min: .5 },
      { t: 'Formeln umstellen', a: R`**Stelle** $F=m\cdot g$ nach $m$ **um**.`, l: R`$m=\frac{F}{g}$`, p: "'m=\\\\frac{F}{g}'", min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $250 cm$ in Meter **um**.`, l: R`$2,5 m$`, p: '250*cm', min: .5 },
      { t: 'Stromkreis', a: R`Lampe $L_1$ wird herausgedreht. Leuchtet $L_2$ weiter?`, l: 'Nein, bei der Reihenschaltung ist der Stromkreis dann offen.', min: 1, bild: { schaltung: { quelle: '6 V', reihe: ['L:$L_1$', 'L:$L_2$'] } } },
    ],
    [
      { t: 'Wärme', a: R`Bei welchen Temperaturen schmilzt Eis und siedet Wasser (bei normalem Luftdruck)?`, l: R`Eis schmilzt bei $0 °C$, Wasser siedet bei $100 °C$.`, min: .5 },
      { t: 'Diagramme', a: R`Wie warm ist das Wasser nach $4$ Minuten? **Lies ab**.`, l: R`$60 °C$`, p: '60*Celsius', min: .5, bild: { graph: { x: [0, 6], y: [0, 100], ey: 20, linien: [[[0, 20], [6, 80]]], nx: '$t$ in min', ny: 'Temperatur in °C' } } },
      { t: 'Optik', a: R`Wo liegt der Schatten eines Baumes, von der Sonne aus gesehen?`, l: 'hinter dem Baum', w: 'Licht breitet sich geradlinig aus.', min: .5 },
      { t: 'Dreisatz', a: R`$4$ gleiche Schrauben haben zusammen die Masse $20 g$. Welche Masse haben $10$ Schrauben?`, l: R`$50 g$`, w: R`eine Schraube: $5 g$`, p: '20*g/4*10', min: 1 },
    ],
    [
      { t: 'Stromkreis', a: R`**Nenne** je einen Stoff, der den elektrischen Strom gut leitet und der ihn nicht leitet.`, l: 'z. B. Kupfer leitet, Kunststoff leitet nicht', min: .5 },
      { t: 'Brüche', a: R`**Berechne** $\frac{12}{0,5}$.`, l: R`$24$`, w: R`$12:\frac{1}{2}=12\cdot 2$`, p: '12/0.5', min: .5 },
      { t: 'Teilchenmodell', a: R`In welchem Zustand haben die Teilchen feste Plätze?`, wahl: ['im festen', 'im flüssigen', 'im gasförmigen'], l: 'A: im festen', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $2 m^2$ in $cm^2$ **um**.`, l: R`$20000 cm^2$`, w: R`$1 m^2=10000 cm^2$`, p: '2*m**2', min: 1 },
    ],
    [
      { t: 'Magnetismus', a: R`Welche drei Metalle zieht ein Magnet an?`, l: 'Eisen, Nickel, Cobalt', min: .5 },
      { t: 'Gleichungen', a: R`**Löse** die Gleichung $6\cdot x=30\cdot 2$.`, l: R`$x=10$`, w: R`$60:6$`, p: 'loese(6*x-30*2,x)', min: .5 },
      { t: 'Wärme', a: R`**Wandle** $27 °C$ in Kelvin **um** (gerundet).`, l: R`$300 K$`, w: R`$27+273$`, p: '(27+273)*K', min: .5 },
      { t: 'Optik', a: R`Warum sehen wir den Mond, obwohl er kein Licht erzeugt?`, l: 'Er streut Licht von der Sonne zu uns.', min: 1 },
    ],
    [
      { t: 'Volumen', a: R`Ein Quader ist $5 cm$ lang, $4 cm$ breit und $2 cm$ hoch. **Berechne** das Volumen.`, l: R`$V=40 cm^3$`, p: '5*cm*4*cm*2*cm', min: .5 },
      { t: 'Stromkreis', a: R`Lampe $L_1$ wird herausgedreht. Leuchtet $L_2$ weiter?`, l: R`Ja, $L_2$ hat einen eigenen Stromkreis.`, w: 'Parallelschaltung', min: 1, bild: { schaltung: { quelle: '6 V', parallel: ['L:$L_1$', 'L:$L_2$'] } } },
      { t: 'Wärme', a: R`**Nenne** die drei Arten des Wärmetransports.`, l: 'Wärmeleitung, Wärmeströmung (Konvektion), Wärmestrahlung', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $1 l$ in $cm^3$ **um**.`, l: R`$1000 cm^3$`, p: '1*l', min: .5 },
    ],
    [
      { t: 'Messgeräte', a: R`Mit welchem Gerät misst man die Stromstärke, mit welchem die Spannung?`, l: 'Stromstärke: Amperemeter; Spannung: Voltmeter', min: .5 },
      { t: 'Formeln umstellen', a: R`**Stelle** $p=\frac{F}{A}$ nach $F$ **um**.`, l: R`$F=p\cdot A$`, p: "'F=p\\\\cdot A'", min: .5 },
      { t: 'Magnetismus', a: R`Ein Stabmagnet wird in der Mitte durchgebrochen. Was erhält man?`, l: 'zwei Magnete, jeder mit Nordpol und Südpol', min: .5 },
      { t: 'Optik', a: R`Der Winkel zwischen Lichtstrahl und Spiegel ist $30°$. Wie groß ist der Einfallswinkel?`, l: R`$60°$`, w: R`gemessen zum Lot: $90°-30°$`, p: '90-30', min: 1, afb: 2 },
    ],
    [
      { t: 'Teilchenmodell', a: R`Was machen die Teilchen eines Gases, wenn es wärmer wird?`, l: 'Sie bewegen sich im Mittel schneller.', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $300 mA$ in Ampere **um**.`, l: R`$0,3 A$`, p: '300*mA', min: .5 },
      { t: 'Proportionalität', a: R`Die Werte sind proportional. **Ergänze** den fehlenden Wert.`, l: R`$24$`, w: R`$y$ ist immer das Vierfache von $x$.`, p: '8/2*6', min: .5, bild: { tabelle: [['$x$', '2', '3', '6'], ['$y$', '8', '12', '?']] } },
      { t: 'Magnetismus', a: R`Warum zeigt eine Kompassnadel nach Norden?`, l: 'Die Erde hat ein Magnetfeld, die Nadel richtet sich darin aus.', min: 1 },
    ],
    [
      { t: 'Optik', a: R`Wie steht das Bild in einer Lochkamera im Vergleich zum Gegenstand?`, l: 'auf dem Kopf und seitenverkehrt', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $90 min$ in Stunden **um**.`, l: R`$1,5 h$`, p: '90*60*s', min: .5 },
      { t: 'Sicherheit', a: R`Was ist ein Kurzschluss?`, l: 'eine direkte Verbindung der Pole ohne Gerät dazwischen', w: 'Es fließt ein sehr großer Strom.', min: 1 },
      { t: 'Prozente', a: R`**Berechne** $20 %$ von $150 J$.`, l: R`$30 J$`, p: '20*Prozent*150*J', min: .5 },
    ],
    [
      { t: 'Wärme', a: R`Was zeigt ein Thermometer an, während Eis im Wasser schmilzt?`, l: R`$0 °C$, die Temperatur bleibt dabei gleich.`, min: 1 },
      { t: 'Stromkreis', a: R`Welche Teilchen bewegen sich in einem Metalldraht, wenn Strom fließt?`, l: 'Elektronen', min: .5 },
      { t: 'Gleichungen', a: R`**Löse** die Gleichung $\frac{x}{4}=5$.`, l: R`$x=20$`, w: R`$5\cdot 4$`, p: 'loese(x/4-5,x)', min: .5 },
      { t: 'Magnetismus', a: R`An welchen Stellen ist ein Stabmagnet am stärksten?`, l: 'an den Polen', min: .5 },
    ],
    [
      { t: 'Einheiten', a: R`**Wandle** $0,2 kV$ in Volt **um**.`, l: R`$200 V$`, p: '0.2*kV', min: .5 },
      { t: 'Optik', a: R`Was sieht man bei einer Mondfinsternis und wer wirft dabei den Schatten?`, l: 'Der Mond wird dunkel, er liegt im Schatten der Erde.', min: 1 },
      { t: 'Diagramme', a: R`Wie viel Volt sind es bei $3 A$? **Lies ab**.`, l: R`$6 V$`, p: '6*V', min: .5, bild: { graph: { x: [0, 5], y: [0, 10], ey: 2, linien: [[[0, 0], [5, 10]]], nx: '$I$ in A', ny: '$U$ in V' } } },
      { t: 'Aggregatzustände', a: R`Welcher Übergang ist das: Wasserdampf wird an der kalten Scheibe zu Tropfen?`, l: 'Kondensieren', min: .5 },
    ],
    [
      { t: 'Mittelwert', a: R`Drei Messungen ergeben $4,8 s$, $5,0 s$ und $5,2 s$. **Berechne** den Mittelwert.`, l: R`$5 s$`, w: R`$15 s:3$`, p: '(4.8*s+5.0*s+5.2*s)/3', min: 1 },
      { t: 'Stromkreis', a: R`Zwei Schalter liegen in Reihe mit einer Lampe. Wann leuchtet die Lampe?`, l: 'nur, wenn beide Schalter geschlossen sind', w: 'UND-Schaltung', min: .5 },
      { t: 'Wärme', a: R`Warum hält eine Daunenjacke warm?`, l: 'Die eingeschlossene Luft leitet Wärme schlecht.', min: 1 },
      { t: 'Magnetismus', a: R`Wie verlaufen die Feldlinien eines Stabmagneten außerhalb des Magneten?`, l: 'vom Nordpol zum Südpol', min: .5 },
    ],
  ] },
] });

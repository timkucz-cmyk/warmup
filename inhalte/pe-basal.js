/* Physik E – Basal (Stoff bis Klasse 10). Datenformat: README.md */
'use strict';
(() => {
WARMUP.thema('pe-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Einheiten', a: R`**Rechnen Sie** $72 km/h$ in $\text{m/s}$ **um**.`, l: R`$20 m/s$`, w: R`$72:3,6$`, p: '72*km/h', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $U=R\cdot I$ nach $I$ **um**.`, l: R`$I=\frac{U}{R}$`, min: .5 },
      { t: 'Kraft', a: R`Wie unterscheiden sich Masse und Gewichtskraft auf Erde und Mond?`, l: 'Die Masse ist gleich, die Gewichtskraft ist auf dem Mond kleiner.', min: 1 },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $3\cdot 10^4\cdot 2\cdot 10^{-6}$.`, l: R`$6\cdot 10^{-2}=0,06$`, p: '3*10**4*2*10**-6', min: 1 },
    ],
    [
      { t: 'Diagramme', a: R`**Bestimmen Sie** den Widerstand aus der Kennlinie.`, l: R`$20 Ω$`, w: R`$R=\frac{U}{I}=\frac{8 V}{0,4 A}$`, p: '8*V/(0.4*A)', min: 1,
        bild: { graph: { x: [0, 10], y: [0, 0.6], ex: 2, ey: 0.1, nx: '$U$ in V', ny: '$I$ in A', linien: [[[0, 0], [10, 0.5]]], punkte: { P: [8, 0.4] } } } },
      { t: 'Einheiten', a: R`**Rechnen Sie** $250 g$ in $\text{kg}$ **um**.`, l: R`$0,25 kg$`, p: '250*g', min: .5 },
      { t: 'Energie', a: R`**Nennen Sie** die Energieumwandlung in einem Elektromotor.`, l: 'elektrische Energie in Bewegungsenergie (und innere Energie)', min: .5 },
      { t: 'Bewegung', a: R`Ein Rad fährt $6 m/s$. Wie weit kommt es in $1 min$?`, l: R`$360 m$`, w: R`$6 m/s\cdot 60 s$`, p: '6*m/s*1*min', min: 1 },
    ],
    [
      { t: 'Leistung', a: R`Ein Wasserkocher ($2000 W$) läuft $3 min$. **Berechnen Sie** die übertragene Energie in $\text{kJ}$.`, l: R`$360 kJ$`, w: R`$2 kW\cdot 180 s$`, p: '2000*W*3*min', min: 1 },
      { t: 'Zehnerpotenzen', a: R`**Schreiben Sie** $0,00045$ in der Form $a\cdot 10^n$ mit $1\leq a<10$.`, l: R`$4,5\cdot 10^{-4}$`, p: '0.00045', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $s=v\cdot t$ nach $t$ **um**.`, l: R`$t=\frac{s}{v}$`, min: .5 },
      { t: 'Dichte', a: R`Ein Körper hat $54 g$ Masse und $20 cm^3$ Volumen. **Berechnen Sie** seine Dichte.`, l: R`$2,7 g/cm^3$`, w: R`$\rho=\frac{m}{V}$`, p: '54*g/(20*cm**3)', min: 1 },
    ],
    [
      { t: 'Stromkreis', a: R`**Berechnen Sie** die Stromstärke im Stromkreis.`, l: R`$0,3 A$`, w: R`$R=40 Ω$`, p: '12*V/(10*Ohm+30*Ohm)', min: 1, bild: { schaltung: { quelle: '12 V', reihe: ['R:10 Ω', 'R:30 Ω'] } } },
      { t: 'Größenordnung', a: R`Welche Masse hat ein Liter Wasser etwa?`, wahl: [R`$100 g$`, R`$1 kg$`, R`$10 kg$`], l: R`B: $1 kg$`, w: R`Dichte $1 g/cm^3$`, min: .5 },
      { t: 'Kraft', a: R`Zwei gleich große Kräfte wirken auf derselben Linie entgegengesetzt auf einen ruhenden Körper. Was passiert?`, l: 'Er bleibt in Ruhe (Kräftegleichgewicht).', min: .5 },
      { t: 'Einheiten', a: R`**Rechnen Sie** $1,5 h$ in Sekunden **um**.`, l: R`$5400 s$`, w: R`$1,5\cdot 3600$`, p: '1.5*h', min: 1 },
    ],
    [
      { t: 'Kraft', a: R`Welche Gewichtskraft wirkt auf einen Rucksack mit $8 kg$ ($g=10 N/kg$)?`, l: R`$80 N$`, p: '8*kg*10*N/kg', min: .5 },
      { t: 'Wärme', a: R`**Nennen Sie** die drei Arten der Wärmeübertragung.`, l: 'Wärmeleitung, Konvektion (Wärmeströmung), Wärmestrahlung', min: .5 },
      { t: 'Vorsätze', a: R`**Geben Sie** $4 mA$ in Ampere als Zehnerpotenz **an**.`, l: R`$4\cdot 10^{-3} A$`, p: '4*mA', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $E=\frac{1}{2}\cdot m\cdot v^2$ nach $v^2$ **um**.`, l: R`$v^2=\frac{2\cdot E}{m}$`, min: 1, afb: 2 },
    ],
    [
      { t: 'Diagramme', a: R`Wie weit bewegt sich der Körper zwischen $t=2 s$ und $t=6 s$?`, l: R`$8 m$`, w: R`von $4 m$ bis $12 m$`, p: '12*m/(6*s)*(6*s-2*s)', min: .5, bild: { graph: { x: [0, 8], y: [0, 14], ex: 1, ey: 2, nx: '$t$ in s', ny: '$s$ in m', linien: [[[0, 0], [6, 12]]] } } },
      { t: 'Druck', a: R`Eine Kraft von $200 N$ wirkt senkrecht auf $0,01 m^2$. **Berechnen Sie** den Druck.`, l: R`$20000 Pa$`, w: R`$p=\frac{F}{A}$`, p: '200*N/(0.01*m**2)', min: 1 },
      { t: 'Magnetismus', a: R`Wie verlaufen die Magnetfeldlinien außerhalb eines Stabmagneten?`, l: 'vom Nordpol zum Südpol', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $\frac{8\cdot 10^7}{2\cdot 10^3}$.`, l: R`$4\cdot 10^4$`, p: '8*10**7/(2*10**3)', min: .5 },
    ],
    [
      { t: 'Energie', a: R`Welche Höhenenergie gewinnt ein Koffer ($15 kg$), wenn man ihn $2 m$ hochhebt ($g=10 N/kg$)?`, l: R`$300 J$`, w: R`$E=m\cdot g\cdot h$`, p: '15*kg*10*N/kg*2*m', min: 1 },
      { t: 'Stromkreis', a: R`Wie schaltet man ein Amperemeter und wie ein Voltmeter?`, l: 'Amperemeter in Reihe, Voltmeter parallel zum Bauteil', min: .5 },
      { t: 'Einheiten', a: R`**Rechnen Sie** $1 kWh$ in Joule **um**.`, l: R`$3,6\cdot 10^6 J$`, w: R`$1000 W\cdot 3600 s$`, p: '1*kWh', min: 1 },
      { t: 'Größenordnung', a: R`Wie groß ist die Schallgeschwindigkeit in Luft etwa?`, wahl: [R`$34 m/s$`, R`$3400 m/s$`, R`$340 m/s$`], l: R`C: $340 m/s$`, min: .5 },
    ],
    [
      { t: 'Vektoren', a: R`Zwei Kräfte von $6 N$ und $8 N$ wirken senkrecht zueinander. **Berechnen Sie** den Betrag der Gesamtkraft.`, l: R`$10 N$`, w: R`$\sqrt{36+64}$`, p: 'sqrt((6*N)**2+(8*N)**2)', min: 1 },
      { t: 'Wirkungsgrad', a: R`Ein Motor nimmt $500 J$ auf und gibt $400 J$ nutzbar ab. **Berechnen Sie** den Wirkungsgrad.`, l: R`$80 %$`, w: R`$\frac{400}{500}$`, p: '400*J/(500*J)', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $\rho=\frac{m}{V}$ nach $V$ **um**.`, l: R`$V=\frac{m}{\rho}$`, min: .5 },
      { t: 'Bewegung', a: R`Was zeigt eine waagerechte Gerade im t-s-Diagramm?`, l: 'Der Körper steht.', min: .5 },
    ],
    [
      { t: 'Stromkreis', a: R`Zwei gleiche Lampen sind parallel an $6 V$ angeschlossen. Welche Spannung liegt an jeder Lampe an?`, l: R`$6 V$`, w: 'In der Parallelschaltung ist die Spannung überall gleich.', p: '6*V', min: .5, bild: { schaltung: { quelle: '6 V', parallel: ['L:', 'L:'] } } },
      { t: 'Vorsätze', a: R`**Geben Sie** $3 µC$ in Coulomb als Zehnerpotenz **an**.`, l: R`$3\cdot 10^{-6} C$`, p: '3*uC', min: .5 },
      { t: 'Winkelfunktionen', a: R`Im rechtwinkligen Dreieck ist die Gegenkathete von $\alpha$ $3 cm$ lang, die Hypotenuse $6 cm$. **Bestimmen Sie** $\sin(\alpha)$.`, l: R`$\sin(\alpha)=0,5$`, w: 'Gegenkathete durch Hypotenuse', p: '3*cm/(6*cm)', min: .5 },
      { t: 'Kraft', a: R`Mina sagt: „Ein Auto braucht für konstante Geschwindigkeit keine Motorkraft.“ Was übersieht sie?`, l: 'Reibung und Luftwiderstand, die der Antrieb ausgleichen muss', min: 1, afb: 2 },
    ],
    [
      { t: 'Induktion', a: R`Wann entsteht in einer Spule eine Induktionsspannung?`, l: 'wenn sich das Magnetfeld in der Spule ändert', min: .5 },
      { t: 'Federkraft', a: R`Eine Feder hat $D=50 N/m$. Welche Kraft dehnt sie um $0,2 m$?`, l: R`$10 N$`, w: R`$F=D\cdot s$`, p: '50*N/m*0.2*m', min: .5 },
      { t: 'Einheiten', a: R`**Rechnen Sie** $300 cm^2$ in $\text{m}^2$ **um**.`, l: R`$0,03 m^2$`, w: R`$1 m^2=10000 cm^2$`, p: '300*cm**2', min: 1 },
      { t: 'Zehnerpotenzen', a: R`Cem rechnet $(2\cdot 10^3)^2=4\cdot 10^5$. **Korrigieren Sie**.`, l: R`$4\cdot 10^6$`, w: R`Exponenten multiplizieren: $3\cdot 2$`, p: '(2*10**3)**2', min: 1, afb: 2 },
    ],
    [
      { t: 'Bewegung', a: R`Ein Auto beschleunigt in $4 s$ gleichmäßig von $0$ auf $12 m/s$. **Berechnen Sie** die Beschleunigung.`, l: R`$3 m/s^2$`, p: '12*m/s/(4*s)', min: .5 },
      { t: 'Größenordnung', a: R`Wie groß ist die Lichtgeschwindigkeit im Vakuum etwa?`, wahl: [R`$3\cdot 10^8 m/s$`, R`$3\cdot 10^5 m/s$`, R`$3\cdot 10^{10} m/s$`], l: R`A: $3\cdot 10^8 m/s$`, w: R`Das sind $300000 km/s$.`, p: 'c_', min: .5 },
      { t: 'Leistung', a: R`An einer Lampe liegen $12 V$ an, es fließen $0,5 A$. **Berechnen Sie** die Leistung.`, l: R`$6 W$`, w: R`$P=U\cdot I$`, p: '12*V*0.5*A', min: .5 },
      { t: 'Proportionalität', a: R`Die Kraft $F$ ist proportional zur Dehnung $s$ einer Feder. **Ergänzen Sie** den fehlenden Wert.`, l: R`$F=9 N$`, w: R`$3 N$ je $1 cm$`, p: '6*N/(2*cm)*3*cm', min: 1, bild: { tabelle: [['$s$ in cm', '1', '2', '3'], ['$F$ in N', '3', '6', '?']] } },
    ],
    [
      { t: 'Energie', a: R`Was sagt der Energieerhaltungssatz aus?`, l: 'Energie geht nicht verloren, sie wird nur umgewandelt oder übertragen.', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $F=\frac{k}{r^2}$ nach $r$ **um** ($r>0$).`, l: R`$r=\sqrt{\frac{k}{F}}$`, min: 1, afb: 2 },
      { t: 'Vorsätze', a: R`**Ordnen Sie** nach der Größe, beginnen Sie mit der kleinsten: $1 mm$, $1 nm$, $1 µm$.`, l: R`$1 nm<1 µm<1 mm$`, min: .5 },
      { t: 'Kreis', a: R`Ein Rad hat den Radius $0,5 m$. **Geben Sie** seinen Umfang als Vielfaches von $\pi$ **an**.`, l: R`$\pi m\approx 3,1 m$`, w: R`$U=2\pi\cdot r$`, p: '2*pi*0.5*m', min: 1 },
    ],
  ] },
] });
})();

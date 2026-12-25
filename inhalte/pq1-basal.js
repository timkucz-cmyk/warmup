/* Physik Q1 – Basal (Stoff bis E-Phase). Datenformat: README.md */
'use strict';
(() => {
WARMUP.thema('pq1-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Kreisbewegung', a: R`**Geben Sie** die Zentripetalkraft mit $m$, $v$ und $r$ **an**.`, l: R`$F_Z=\frac{m\cdot v^2}{r}$`, min: .5 },
      { t: 'Vorsätze', a: R`**Schreiben Sie** $25 mT$ in Tesla als Dezimalzahl.`, l: R`$0,025 T$`, p: '25*mT', min: .5 },
      { t: 'Elektrisches Feld', a: R`Zwischen zwei Platten ($d=2 cm$) liegt die Spannung $100 V$ an. **Berechnen Sie** die elektrische Feldstärke.`, l: R`$E=5000 V/m$`, w: R`$E=\frac{U}{d}$`, p: '100*V/(2*cm)', min: 1 },
      { t: 'Bewegung', a: R`**Bestimmen Sie** die Beschleunigung aus dem Diagramm.`, l: R`$a=3 m/s^2$`, w: R`$\frac{12 m/s}{4 s}$`, p: '12*m/s/(4*s)', min: 1,
        bild: { graph: { x: [0, 5], y: [0, 15], ex: 1, ey: 3, nx: '$t$ in s', ny: '$v$ in m/s', linien: [[[0, 0], [5, 15]]], punkte: { ' ': [4, 12] } } } },
    ],
    [
      { t: 'Umstellen', a: R`**Stellen Sie** $F=m\cdot a$ nach $a$ **um**.`, l: R`$a=\frac{F}{m}$`, min: .5 },
      { t: 'Energie', a: R`**Berechnen Sie** die kinetische Energie eines Balls ($0,4 kg$) bei $10 m/s$.`, l: R`$20 J$`, w: R`$E=\frac{1}{2}\cdot m\cdot v^2$`, p: '1/2*0.4*kg*(10*m/s)**2', min: 1 },
      { t: 'Ladung', a: R`Welche Ladung hat ein Elektron: positiv, negativ oder keine? Und ein Neutron?`, l: 'Elektron: negativ, Neutron: keine', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $\frac{6\cdot 10^{-3}}{2\cdot 10^{-7}}$.`, l: R`$3\cdot 10^4$`, w: R`$10^{-3-(-7)}=10^4$`, p: '6*10**-3/(2*10**-7)', min: 1 },
    ],
    [
      { t: 'Stromkreis', a: R`**Berechnen Sie** die Stromstärke, die die Batterie liefert.`, l: R`$I=3 A$`, w: R`$1 A+2 A$`, p: '12*V/(12*Ohm)+12*V/(6*Ohm)', min: 1.5, afb: 2, bild: { schaltung: { quelle: '12 V', parallel: ['R:12 Ω', 'R:6 Ω'] } } },
      { t: 'Kreisbewegung', a: R`Eine Zentrifuge dreht sich $3000$-mal pro Minute. **Berechnen Sie** die Frequenz.`, l: R`$f=50 Hz$`, w: R`$3000:60 s$`, p: '3000/(60*s)', min: .5 },
      { t: 'Kraft', a: R`Was sagt der Trägheitssatz (1. Newtonsches Gesetz)?`, l: 'Ohne resultierende Kraft bleibt ein Körper in Ruhe oder gleichförmiger Bewegung.', min: 1 },
      { t: 'Einheiten', a: R`**Rechnen Sie** $5 cm^2$ in Quadratmeter **um**.`, l: R`$5\cdot 10^{-4} m^2$`, p: '5*cm**2', min: .5 },
    ],
    [
      { t: 'Magnetismus', a: R`Wie verhalten sich zwei gleichnamige Magnetpole zueinander?`, l: 'Sie stoßen sich ab.', min: .5 },
      { t: 'Kondensator', a: R`Ein Kondensator speichert bei $10 V$ die Ladung $2 mC$. **Berechnen Sie** die Kapazität.`, l: R`$C=200 µF$`, w: R`$C=\frac{Q}{U}$`, p: '2*mC/(10*V)', min: 1.5 },
      { t: 'Bewegung', a: R`Ein Stein fällt $3 s$ lang frei ($g=10 m/s^2$). **Berechnen Sie** seine Geschwindigkeit.`, l: R`$30 m/s$`, w: R`$v=g\cdot t$`, p: '10*m/s**2*3*s', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $F=\frac{m\cdot v^2}{r}$ nach $v$ **um** ($v>0$).`, l: R`$v=\sqrt{\frac{F\cdot r}{m}}$`, min: 1.5, afb: 2 },
    ],
    [
      { t: 'Energie', a: R`Eine Ladung $q$ durchläuft die Spannung $U$. **Geben Sie** die übertragene Energie **an**.`, l: R`$E=q\cdot U$`, min: .5 },
      { t: 'Vorsätze', a: R`**Schreiben Sie** $600 nm$ in Metern als Zehnerpotenz.`, l: R`$6\cdot 10^{-7} m$`, p: '600*nm', min: .5 },
      { t: 'Kreisbewegung', a: R`Der Körper läuft auf dem Kreis gegen den Uhrzeigersinn. In welche Richtung zeigt seine Geschwindigkeit im Punkt P?`, l: 'nach oben', w: 'tangential zum Kreis', min: 1, bild: { punkte: { M: [0, 0], P: [1, 0] }, kreise: [['M', 1]], dots: 'MP', namen: { M: 'M', P: 'P' } } },
      { t: 'Stromkreis', a: R`An einem Widerstand liegen $6 V$ an, es fließen $20 mA$. **Berechnen Sie** den Widerstand.`, l: R`$R=300 Ω$`, w: R`$\frac{6 V}{0,02 A}$`, p: '6*V/(20*mA)', min: 1 },
    ],
    [
      { t: 'Elektrisches Feld', a: R`Welche Richtung haben elektrische Feldlinien?`, l: 'von der positiven zur negativen Ladung', min: .5 },
      { t: 'Impuls', a: R`**Berechnen Sie** den Impuls eines Wagens mit $3 kg$ und $2 m/s$.`, l: R`$p= {6 kg} m/s$`, w: R`$p=m\cdot v$`, p: '3*kg*2*m/s', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Schreiben Sie** $\frac{1}{10^{-6}}$ als Zehnerpotenz mit positivem Exponenten.`, l: R`$10^6$`, p: '1/10**-6', min: .5 },
      { t: 'Diagramme', a: R`Welchen Weg legt der Körper in den $4 s$ zurück?`, l: R`$24 m$`, w: R`Dreieck unter dem Graphen: $\frac{1}{2}\cdot 4 s\cdot 12 m/s$`, p: '1/2*4*s*12*m/s', min: 1.5, afb: 2, bild: { graph: { x: [0, 5], y: [0, 15], ex: 1, ey: 3, nx: '$t$ in s', ny: '$v$ in m/s', linien: [[[0, 12], [4, 0]]] } } },
    ],
    [
      { t: 'Coulomb', a: R`Der Abstand zweier Punktladungen wird verdoppelt. Wie ändert sich die Kraft zwischen ihnen?`, l: 'Sie sinkt auf ein Viertel.', w: R`$F\sim\frac{1}{r^2}$`, min: 1, afb: 2 },
      { t: 'Einheiten', a: R`**Drücken Sie** $1 N$ durch Kilogramm, Meter und Sekunde **aus**.`, l: R`$1 N=1 kg\cdot 1 m/s^2$`, p: '1*N', min: .5 },
      { t: 'Leistung', a: R`Ein Netzteil gibt $5 V$ und $2 A$ ab. **Berechnen Sie** die elektrische Leistung.`, l: R`$P=10 W$`, w: R`$P=U\cdot I$`, p: '5*V*2*A', min: .5 },
      { t: 'Kreisbewegung', a: R`**Geben Sie** die Winkelgeschwindigkeit mit der Frequenz $f$ **an**.`, l: R`$\omega=2\pi\cdot f$`, min: .5 },
    ],
    [
      { t: 'Kraft', a: R`Eine Feder mit $D=50 N/m$ wird um $0,1 m$ gedehnt. **Berechnen Sie** die Federkraft.`, l: R`$F=5 N$`, w: R`$F=D\cdot s$`, p: '50*N/m*0.1*m', min: .5 },
      { t: 'Kondensator', a: R`Wie verläuft das elektrische Feld zwischen den Platten eines Plattenkondensators?`, l: 'homogen, Feldlinien parallel von Plus nach Minus', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $E=\frac{1}{2}\cdot D\cdot s^2$ nach $D$ **um**.`, l: R`$D=\frac{2\cdot E}{s^2}$`, min: 1, afb: 2 },
      { t: 'Größenordnung', a: R`Wie groß ist die Lichtgeschwindigkeit im Vakuum etwa?`, wahl: [R`$3\cdot 10^5 m/s$`, R`$3\cdot 10^6 m/s$`, R`$3\cdot 10^8 m/s$`], l: R`C: $3\cdot 10^8 m/s$`, min: .5 },
    ],
    [
      { t: 'Vorsätze', a: R`**Rechnen Sie** $0,5 µF$ in Farad **um** (Zehnerpotenz).`, l: R`$5\cdot 10^{-7} F$`, p: '0.5*uF', min: .5 },
      { t: 'Energie', a: R`Ein Ball fällt aus $5 m$ Höhe ($g=10 m/s^2$, ohne Luftwiderstand). **Berechnen Sie** seine Geschwindigkeit am Boden.`, l: R`$10 m/s$`, w: R`$v=\sqrt{2\cdot g\cdot h}$`, p: 'sqrt(2*10*m/s**2*5*m)', min: 1.5, afb: 2 },
      { t: 'Induktion', a: R`Wie erzeugt man mit Magnet und Spule eine elektrische Spannung?`, l: 'Man bewegt den Magneten relativ zur Spule.', min: .5 },
      { t: 'Kraft', a: R`Auf einen Körper mit $2 kg$ wirkt die Kraft $8 N$. **Berechnen Sie** die Beschleunigung.`, l: R`$a=4 m/s^2$`, w: R`$a=\frac{F}{m}$`, p: '8*N/(2*kg)', min: .5 },
    ],
    [
      { t: 'Ladung', a: R`Auf eine Ladung von $2 µC$ wirkt in einem elektrischen Feld die Kraft $0,01 N$. **Berechnen Sie** die Feldstärke.`, l: R`$E=5000 N/C$`, w: R`$E=\frac{F}{q}$`, p: '0.01*N/(2*uC)', min: 1.5, afb: 2 },
      { t: 'Bewegung', a: R`**Rechnen Sie** $30 m/s$ in $\text{km/h}$ **um**.`, l: R`$108 km/h$`, w: R`$30\cdot 3,6$`, p: '30*m/s', min: .5 },
      { t: 'Kreisbewegung', a: R`Welche Richtung hat die Zentripetalkraft?`, l: 'zum Kreismittelpunkt', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $(2\cdot 10^3)^2$.`, l: R`$4\cdot 10^6$`, p: '(2*10**3)**2', min: .5 },
    ],
    [
      { t: 'Stromkreis', a: R`Zwei gleiche Widerstände liegen in Reihe an $10 V$. Welche Spannung liegt an jedem an?`, l: R`$5 V$`, p: '10*V/2', min: .5 },
      { t: 'Gravitation', a: R`Welche Kraft hält den Mond auf seiner Bahn um die Erde?`, l: 'die Gravitationskraft der Erde', min: .5 },
      { t: 'Umstellen', a: R`**Stellen Sie** $f=\frac{1}{T}$ nach $T$ **um**.`, l: R`$T=\frac{1}{f}$`, min: .5 },
      { t: 'Diagramme', a: R`**Bestimmen Sie** die Kapazität des Kondensators aus dem Diagramm.`, l: R`$C=20 µF$`, w: R`$C=\frac{Q}{U}=\frac{80 µC}{4 V}$`, p: '80*uC/(4*V)', min: 1.5, afb: 2, bild: { graph: { x: [0, 5], y: [0, 100], ex: 1, ey: 20, nx: '$U$ in V', ny: '$Q$ in µC', linien: [[[0, 0], [5, 100]]], punkte: { ' ': [4, 80] } } } },
    ],
    [
      { t: 'Einheiten', a: R`Ein Elektron durchläuft $300 V$. **Geben Sie** seine Energiezunahme in Elektronenvolt **an**.`, l: R`$300 eV$`, p: '300*eV', min: .5 },
      { t: 'Kraft', a: R`Zwei Magnete ziehen sich an. Der eine ist doppelt so stark. **Vergleichen Sie** die Kräfte auf die beiden.`, l: 'gleich groß, entgegengesetzt gerichtet', w: 'Wechselwirkungsprinzip', min: 1, afb: 2 },
      { t: 'Bewegung', a: R`Schall legt in $1 s$ etwa $340 m$ zurück. Wie weit ist ein Gewitter entfernt, wenn der Donner $6 s$ nach dem Blitz kommt?`, l: R`$2040 m$ (etwa $2 km$)`, p: '340*m/s*6*s', min: 1 },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $1,6\cdot 10^{-19}\cdot 5\cdot 10^{6}$.`, l: R`$8\cdot 10^{-13}$`, p: '1.6*10**-19*5*10**6', min: 1 },
    ],
  ] },
] });
})();

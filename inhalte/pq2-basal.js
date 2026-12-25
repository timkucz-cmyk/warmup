/* Physik Q2 – Basal: je Satz vier Themen aus Sek I, E und Q1. Datenformat: README.md */
'use strict';
WARMUP.thema('pq2-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Einheiten', a: R`**Geben Sie** $450 nm$ in Metern mit Zehnerpotenz **an**.`, l: R`$4,5\cdot 10^{-7} m$`, p: '450*nm', min: .5 },
      { t: 'Wellen', a: R`Eine Welle hat $\lambda=2 m$ und $f=5 Hz$. **Berechnen Sie** die Ausbreitungsgeschwindigkeit.`, l: R`$c=10 m/s$`, w: R`$c=\lambda\cdot f$`, p: '2*m*5*Hz', min: .5 },
      { t: 'Formeln umstellen', a: R`**Stellen Sie** $E=\frac{1}{2}m\cdot v^2$ nach $v$ **um** ($v>0$).`, l: R`$v=\sqrt{\frac{2E}{m}}$`, min: 1 },
      { t: 'Elektrisches Feld', a: R`In welche Richtung wirkt die Kraft auf ein Elektron im elektrischen Feld?`, l: 'entgegen der Feldrichtung', w: 'Es ist negativ geladen.', min: .5 },
    ],
    [
      { t: 'Diagramme', a: R`**Lesen Sie** die Periodendauer der Schwingung **ab**.`, l: R`$T=4 s$`, p: '4*s', min: .5, bild: { graph: { x: [0, 8], y: [-3, 3], nx: '$t$ in s', ny: '$s$ in cm', f: [(t) => 2 * Math.sin(Math.PI * t / 2)] } } },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $\frac{6\cdot 10^{-19}}{2\cdot 10^{-3}}$.`, l: R`$3\cdot 10^{-16}$`, p: '6*10**(-19)/(2*10**(-3))', min: 1 },
      { t: 'Energie', a: R`Ein Körper ($m=2 kg$) bewegt sich mit $3 m/s$. **Berechnen Sie** seine kinetische Energie.`, l: R`$9 J$`, w: R`$\frac{1}{2}\cdot 2\cdot 9=9$`, p: '2*kg*(3*m/s)**2/2', min: 1 },
      { t: 'Magnetfeld', a: R`Ein Elektron fliegt parallel zu den Feldlinien eines Magnetfelds. Wie groß ist die Lorentzkraft?`, l: R`$0$`, w: 'Sie wirkt nur bei Bewegung quer zum Feld.', p: '0', min: .5 },
    ],
    [
      { t: 'Impuls', a: R`Ein Wagen ($m=3 kg$) fährt mit $4 m/s$. **Berechnen Sie** seinen Impuls.`, l: R`$p={12 kg} m/s$`, w: R`$p=m\cdot v$`, p: '3*kg*4*m/s', min: .5 },
      { t: 'Stromkreis', a: R`An einem Widerstand liegen $12 V$ an, es fließen $0,5 A$. **Berechnen Sie** den Widerstand.`, l: R`$R=24 Ω$`, w: R`$R=\frac{U}{I}$`, p: '12*V/(0.5*A)', min: .5 },
      { t: 'Licht', a: R`Welches Licht hat die größere Wellenlänge, rotes oder blaues?`, l: 'rotes', min: .5 },
      { t: 'Induktion', a: R`Eine Spule ruht in einem zeitlich konstanten Magnetfeld. Wird eine Spannung induziert? **Begründen Sie**.`, l: 'Nein, der magnetische Fluss durch die Spule ändert sich nicht.', min: 1, afb: 2 },
    ],
    [
      { t: 'Energie im Feld', a: R`Ein Elektron durchläuft die Spannung $200 V$. **Geben Sie** seine Energiezunahme in eV **an**.`, l: R`$200 eV$`, p: '200*eV', min: .5 },
      { t: 'Kinematik', a: R`Ein Auto beschleunigt aus dem Stand mit $2 m/s^2$. Wie schnell ist es nach $6 s$?`, l: R`$v=12 m/s$`, w: R`$v=a\cdot t$`, p: '2*m/s**2*6*s', min: .5 },
      { t: 'Größen', a: R`**Nennen Sie** Formelzeichen und Einheit der Frequenz.`, l: R`$f$, Hertz ($1 Hz=\frac{1}{s}$)`, min: .5 },
      { t: 'Formeln umstellen', a: R`**Stellen Sie** $C=\frac{Q}{U}$ nach $U$ **um**.`, l: R`$U=\frac{Q}{C}$`, min: 1 },
    ],
    [
      { t: 'Interferenz', a: R`Zwei gleiche Wellen treffen mit dem Gangunterschied $\frac{\lambda}{2}$ aufeinander. Verstärken sie sich oder löschen sie sich aus?`, l: 'Sie löschen sich aus.', w: 'Wellenberg trifft auf Wellental.', min: .5 },
      { t: 'Einheiten', a: R`**Rechnen Sie** $72 km/h$ in $m/s$ **um**.`, l: R`$20 m/s$`, w: R`$72:3,6=20$`, p: '72*km/h', min: .5 },
      { t: 'Ladung', a: R`Ein Körper hat $10^{10}$ Elektronen zu viel. **Berechnen Sie** seine Ladung ($e\approx 1,6\cdot 10^{-19} C$).`, l: R`$Q=-1,6\cdot 10^{-9} C$`, w: 'negativ wegen der Elektronen', p: '-10**10*1.6*10**(-19)*C', min: 1 },
      { t: 'Kraft', a: R`Ein Körper bewegt sich geradlinig mit konstanter Geschwindigkeit. Wie groß ist die resultierende Kraft auf ihn?`, l: R`$0 N$`, w: 'Trägheitsgesetz', min: .5 },
    ],
    [
      { t: 'Diagramme', a: R`**Bestimmen Sie** die Beschleunigung aus dem Diagramm.`, l: R`$a=2 m/s^2$`, w: R`$\frac{8 m/s}{4 s}$`, p: '8*m/s/(4*s)', min: 1, bild: { graph: { x: [0, 5], y: [0, 10], ex: 1, ey: 2, nx: '$t$ in s', ny: '$v$ in m/s', geraden: [[2, 0]], punkte: { ' ': [4, 8] } } } },
      { t: 'Kondensator', a: R`Ein Plattenkondensator ist an $300 V$ angeschlossen, der Plattenabstand ist $3 cm$. **Berechnen Sie** die Feldstärke.`, l: R`$E=10000 V/m$`, w: R`$E=\frac{U}{d}$`, p: '300*V/(3*cm)', min: 1 },
      { t: 'Elektromagnetische Wellen', a: R`**Ordnen Sie** nach steigender Wellenlänge: Infrarot, Gammastrahlung, sichtbares Licht.`, l: 'Gammastrahlung, sichtbares Licht, Infrarot', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Schreiben Sie** $0,00032$ mit einer Zehnerpotenz.`, l: R`$3,2\cdot 10^{-4}$`, p: '0.00032', min: .5 },
    ],
    [
      { t: 'Kreisbewegung', a: R`In welche Richtung zeigt die Zentripetalkraft?`, l: 'zum Mittelpunkt der Kreisbahn', min: .5 },
      { t: 'Gitter', a: R`Ein optisches Gitter hat $500$ Linien auf $1 mm$. **Berechnen Sie** die Gitterkonstante.`, l: R`$g=2\cdot 10^{-6} m=2 µm$`, w: R`$g=\frac{1 mm}{500}$`, p: '1*mm/500', min: 1 },
      { t: 'Leistung', a: R`Ein Laser gibt in $2 s$ die Energie $10 mJ$ ab. **Berechnen Sie** die Leistung.`, l: R`$P=5 mW$`, w: R`$P=\frac{E}{t}$`, p: '10*mJ/(2*s)', min: .5 },
      { t: 'Formeln umstellen', a: R`**Stellen Sie** $c=\lambda\cdot f$ nach $\lambda$ **um**.`, l: R`$\lambda=\frac{c}{f}$`, min: .5 },
    ],
    [
      { t: 'Atom', a: R`Ein Natriumatom hat $11$ Protonen und $12$ Neutronen. **Geben Sie** die Massenzahl **an**.`, l: R`$23$`, w: R`$11+12$`, p: '11+12', min: .5 },
      { t: 'Einheiten', a: R`**Rechnen Sie** $2 keV$ in Joule **um** ($1 eV\approx 1,6\cdot 10^{-19} J$).`, l: R`$3,2\cdot 10^{-16} J$`, w: R`$2000\cdot 1,6\cdot 10^{-19}$`, p: '2000*1.6*10**(-19)*J', min: 1 },
      { t: 'Schwingungen', a: R`Wie ändert sich die Periodendauer eines Fadenpendels, wenn nur die Masse verdoppelt wird?`, l: 'gar nicht', w: R`$T=2\pi\cdot\sqrt{\frac{l}{g}}$`, min: 1 },
      { t: 'Magnetfeld', a: R`Welche Form hat die Bahn eines Elektrons, das senkrecht zu den Feldlinien in ein homogenes Magnetfeld fliegt?`, l: 'Kreisbahn (oder Kreisbogen)', min: .5 },
    ],
    [
      { t: 'Doppelspalt', a: R`**Geben Sie** die Bedingung für den Gangunterschied $\Delta s$ im $k$-ten Maximum beim Doppelspalt **an**.`, l: R`$\Delta s=k\cdot\lambda$`, min: .5 },
      { t: 'Energieerhaltung', a: R`Ein Ball fällt aus $5 m$ Höhe. **Berechnen Sie** die Geschwindigkeit am Boden ($g=10 m/s^2$, ohne Reibung).`, l: R`$v=10 m/s$`, w: R`$v=\sqrt{2\cdot g\cdot h}$`, p: 'sqrt(2*10*m/s**2*5*m)', min: 1 },
      { t: 'Radioaktivität', a: R`Die Halbwertszeit eines Stoffes beträgt $8 d$. Welcher Anteil der Kerne ist nach $24 d$ noch vorhanden?`, l: R`$\frac{1}{8}$`, w: 'drei Halbwertszeiten', p: 'Rational(1,2)**(24/8)', min: 1 },
      { t: 'Vorsilben', a: R`**Ordnen Sie** nach der Größe, beginnend mit der kleinsten: $1 nm$, $1 pm$, $1 µm$.`, l: R`$1 pm<1 nm<1 µm$`, min: .5 },
    ],
    [
      { t: 'Feldlinien', a: R`Woran erkennt man im Feldlinienbild, wo ein elektrisches Feld besonders stark ist?`, l: 'Dort liegen die Feldlinien am dichtesten.', min: .5 },
      { t: 'Zehnerpotenzen', a: R`**Berechnen Sie** $4\cdot 10^{14}\cdot 5\cdot 10^{-7}$.`, l: R`$2\cdot 10^8$`, w: R`$20\cdot 10^7$`, p: '4*10**14*5*10**(-7)', min: 1 },
      { t: 'Kraft', a: R`Auf einen Körper mit $0,5 kg$ wirkt die Kraft $4 N$. **Berechnen Sie** die Beschleunigung.`, l: R`$a=8 m/s^2$`, w: R`$a=\frac{F}{m}$`, p: '4*N/(0.5*kg)', min: .5 },
      { t: 'Beugung', a: R`Wann ist die Beugung von Wellen an einem Spalt besonders deutlich?`, l: 'wenn die Spaltbreite etwa so groß wie die Wellenlänge ist', min: 1 },
    ],
    [
      { t: 'Schaltungen', a: R`**Berechnen Sie** den Gesamtwiderstand.`, l: R`$10 Ω$`, w: R`zwei gleiche parallel: $20 Ω:2$`, p: '20*Ohm/2', min: .5, bild: { schaltung: { quelle: '6 V', parallel: ['R:20 Ω', 'R:20 Ω'] } } },
      { t: 'Lichtgeschwindigkeit', a: R`Wie lange braucht Licht für $300 km$ im Vakuum ($c=3\cdot 10^8 m/s$)?`, l: R`$1 ms$`, w: R`$\frac{3\cdot 10^5}{3\cdot 10^8} s$`, p: '300*km/(3*10**8*m/s)', min: 1 },
      { t: 'Formeln umstellen', a: R`**Stellen Sie** $F=m\cdot\frac{v^2}{r}$ nach $r$ **um**.`, l: R`$r=\frac{m\cdot v^2}{F}$`, min: 1 },
      { t: 'Polarisation', a: R`Welche Art von Wellen lässt sich polarisieren, Längs- oder Querwellen?`, l: 'nur Querwellen (Transversalwellen)', min: .5 },
    ],
    [
      { t: 'Größenordnung', a: R`Wie groß ist der Durchmesser eines Atoms ungefähr?`, wahl: [R`$10^{-6} m$`, R`$10^{-10} m$`, R`$10^{-15} m$`], l: R`B: $10^{-10} m$`, min: .5 },
      { t: 'Impulserhaltung', a: R`Ein Wagen ($1 kg$, $4 m/s$) stößt auf einen gleich schweren, ruhenden Wagen und koppelt an. **Berechnen Sie** die gemeinsame Geschwindigkeit.`, l: R`$2 m/s$`, w: 'gleicher Impuls, doppelte Masse', p: '1*kg*4*m/s/(2*kg)', min: 1, afb: 2 },
      { t: 'Elektrische Kraft', a: R`Auf eine Ladung von $2 µC$ wirkt in einem Feld die Kraft $6 mN$. **Berechnen Sie** die Feldstärke.`, l: R`$E=3000 V/m$`, w: R`$E=\frac{F}{Q}$`, p: '6*mN/(2*uC)', min: 1 },
      { t: 'Frequenz', a: R`Eine Schwingung hat die Periodendauer $20 ms$. **Berechnen Sie** die Frequenz.`, l: R`$f=50 Hz$`, w: R`$f=\frac{1}{T}$`, p: '1/(20*ms)', min: .5 },
    ],
  ] },
] });

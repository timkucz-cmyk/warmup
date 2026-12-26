/* Physik E – Elektrisches Feld. Datenformat: README.md */
'use strict';
(() => {
// Radiales Feld einer Punktladung, Pfeile nach außen
const radial = (() => {
  const punkte = { M: [0, 0] }, pfeile = [];
  for (let i = 0; i < 8; i++) { const w = i * Math.PI / 4, [c, s] = [Math.cos(w), Math.sin(w)]; punkte['a' + i] = [.4 * c, .4 * s]; punkte['b' + i] = [2 * c, 2 * s]; pfeile.push(['a' + i, 'b' + i]); }
  return { punkte, pfeile, kreise: [['M', .4]] };
})();
// Zwei waagerechte Platten, Feldlinien von oben nach unten
const platten = (mehr) => {
  const punkte = { A: [0, 2.4], B: [6, 2.4], C: [0, 0], D: [6, 0], ...mehr.punkte }, pfeile = [];
  for (const x of [.6, 1.8, 3, 4.2, 5.4]) { punkte['o' + x] = [x, 2.4]; punkte['u' + x] = [x, 0]; pfeile.push(['o' + x, 'u' + x]); }
  if (punkte.P) pfeile.push('PQ');
  return { ...mehr, punkte, linien: ['AB', 'CD'], pfeile };
};

WARMUP.thema('pe-elektrisch', { unterthemen: [
  { id: 'ladung', name: 'Ladung, Influenz, Polarisation', saetze: [
    [
      { a: R`Welche Kräfte wirken zwischen gleichnamigen und zwischen ungleichnamigen Ladungen?`, l: 'gleichnamig: Abstoßung, ungleichnamig: Anziehung', min: .5 },
      { a: R`**Nennen Sie** die Einheit der elektrischen Ladung und drücken Sie sie mit Ampere und Sekunde aus.`, l: R`Coulomb, $1 C=1 As$`, p: '1*C', min: .5 },
      { a: R`Was ist die Elementarladung?`, l: R`kleinste freie Ladung, etwa $1,6\cdot 10^{-19} C$ (Betrag bei Elektron, Proton)`, min: 1 },
      { a: R`Ein Körper hat mehr Elektronen als Protonen. Wie ist er geladen?`, l: 'negativ', min: .5 },
    ],
    [
      { a: R`Was versteht man unter Influenz?`, l: 'Ladungstrennung in einem Leiter durch ein äußeres elektrisches Feld', min: .5 },
      { a: R`Was passiert, wenn man einen Kunststoffstab mit einem Tuch reibt?`, wahl: ['Elektronen gehen von einem Körper auf den anderen über.', 'Beim Reiben entstehen neue Ladungen.', 'Protonen gehen von einem Körper auf den anderen über.'], l: 'A: Elektronen gehen über', min: 1 },
      { a: R`Findet in einem Isolator Influenz oder Polarisation statt?`, l: 'Polarisation', w: 'Ladungen verschieben sich nur innerhalb der Moleküle.', min: .5 },
      { a: R`Ein geladener Stab zieht eine ungeladene Metallkugel an. **Erklären Sie** das mit Influenz.`, l: 'Die ungleichnamige Ladung sammelt sich näher am Stab, Anziehung überwiegt.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Ein Körper hat $10^{10}$ überschüssige Elektronen. **Berechnen Sie** den Betrag seiner Ladung ($e=1,6\cdot 10^{-19} C$).`, l: R`$1,6\cdot 10^{-9} C$`, w: R`$Q=N\cdot e$`, p: '10**10*q_e', min: 1 },
      { a: R`Ein Strom von $2 A$ fließt $5 s$ lang. **Berechnen Sie** die geflossene Ladung.`, l: R`$10 C$`, w: R`$Q=I\cdot t$`, p: '2*A*5*s', min: .5 },
      { a: R`Warum schlägt der Zeiger eines Elektroskops aus, wenn man es auflädt?`, l: 'Zeiger und Halterung sind gleichnamig geladen und stoßen sich ab.', min: 1 },
      { a: R`Zwei gleiche Metallkugeln tragen $6 nC$ und $-2 nC$. Sie berühren sich kurz. Welche Ladung hat danach jede?`, l: R`$2 nC$`, w: R`$4 nC$ verteilen sich gleichmäßig.`, p: '(6*nC-2*nC)/2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'coulomb', name: 'Coulomb’sches Gesetz', saetze: [
    [
      { a: R`**Geben Sie** das Coulomb’sche Gesetz für zwei Punktladungen $Q_1$, $Q_2$ im Abstand $r$ **an**.`, l: R`$F=\frac{1}{4\pi\varepsilon_0}\cdot\frac{Q_1\cdot Q_2}{r^2}$`, min: 1 },
      { a: R`Der Abstand zweier Punktladungen wird verdoppelt. Wie ändert sich die Kraft?`, l: 'Sie sinkt auf ein Viertel.', min: .5 },
      { a: R`Beide Punktladungen werden verdoppelt, der Abstand bleibt. Wie ändert sich die Kraft?`, l: 'Sie wird viermal so groß.', min: .5 },
      { a: R`**Vergleichen Sie** Coulomb- und Gravitationskraft: eine Gemeinsamkeit, ein Unterschied.`, l: R`beide $\sim\frac{1}{r^2}$; Gravitation zieht nur an, Coulombkraft stößt auch ab`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`In welche Richtung wirkt die Kraft auf die linke Kugel?`, l: 'nach rechts, zur negativen Kugel hin', min: .5, bild: { punkte: { A: [0, 0], B: [4, 0] }, kreise: [['A', .7], ['B', .7]], namen: { A: '$+Q$', B: '$-Q$' }, breit: 7 } },
      { a: R`Zwei Punktladungen von je $1 µC$ haben $1 m$ Abstand. **Berechnen Sie** $F$ mit $\frac{1}{4\pi\varepsilon_0}\approx 9\cdot 10^9$ (in SI-Einheiten).`, l: R`$9\cdot 10^{-3} N$`, w: R`$9\cdot 10^9\cdot 10^{-6}\cdot 10^{-6}$`, p: '9*10**9*N*m**2/C**2*(1*uC)**2/(1*m)**2', min: 1 },
      { a: R`Zwei Ladungen stoßen sich mit $2 mN$ ab. Der Abstand wird auf ein Drittel verkleinert. **Berechnen Sie** die neue Kraft.`, l: R`$18 mN$`, w: R`$2 mN\cdot 9$`, p: '2*mN*3**2', min: 1 },
      { a: R`Luca sagt: „Auf die kleinere der beiden Ladungen wirkt die größere Kraft.“ **Korrigieren Sie**.`, l: 'Auf beide wirkt eine gleich große Kraft (Wechselwirkung).', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie muss man den Abstand zweier Punktladungen ändern, damit die Kraft viermal so groß wird?`, l: 'halbieren', min: 1 },
      { a: R`Zwei Punktladungen ziehen sich mit $8 mN$ an. Eine Ladung wird halbiert. **Berechnen Sie** die neue Kraft.`, l: R`$4 mN$`, p: '8*mN/2', min: .5 },
      { a: R`Man misst die Coulombkraft $F$ bei verschiedenen Abständen $r$. Eine Ursprungsgerade entsteht, wenn man $F$ aufträgt gegen …`, wahl: [R`$r$`, R`$\frac{1}{r}$`, R`$\frac{1}{r^2}$`], l: R`C: $\frac{1}{r^2}$`, min: 1, afb: 2 },
      { a: R`Zwei Ladungen haben das gleiche Vorzeichen. Ziehen sie sich an oder stoßen sie sich ab?`, l: 'Sie stoßen sich ab.', min: .5 },
    ],
  ] },
  { id: 'feld', name: 'Feldstärke und Feldlinien', saetze: [
    [
      { a: R`Wie ist die elektrische Feldstärke festgelegt?`, l: R`$E=\frac{F}{q}$, Kraft auf eine Probeladung pro Ladung`, min: .5 },
      { a: R`**Nennen Sie** zwei gleichwertige Einheiten der elektrischen Feldstärke.`, l: R`$\frac{\text{N}}{\text{C}}$ und $\frac{\text{V}}{\text{m}}$`, min: .5 },
      { a: R`Auf eine Probeladung von $2 nC$ wirkt die Kraft $6 µN$. **Berechnen Sie** die Feldstärke.`, l: R`$3000 N/C$`, w: R`$\frac{6\cdot 10^{-6}}{2\cdot 10^{-9}}=3\cdot 10^3$`, p: '6*uN/(2*nC)', min: 1 },
      { a: R`Können sich zwei elektrische Feldlinien schneiden? **Begründen Sie**.`, l: 'Nein, die Kraft hat in jedem Punkt nur eine Richtung.', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Bild zeigt das Feld einer geladenen Kugel. Welches Vorzeichen hat die Ladung?`, l: 'positiv', w: 'Feldlinien beginnen bei positiven Ladungen.', min: .5, bild: radial },
      { a: R`Wohin zeigt die Kraft auf ein Elektron im elektrischen Feld?`, l: 'entgegen der Feldrichtung', w: 'Das Elektron ist negativ geladen.', min: .5 },
      { a: R`Eine Ladung von $4 µC$ befindet sich in einem Feld mit $E=500 N/C$. **Berechnen Sie** die Kraft.`, l: R`$2 mN$`, w: R`$F=q\cdot E$`, p: '4*uC*500*N/C', min: 1 },
      { a: R`Zwei gleiche positive Punktladungen stehen nebeneinander. Wie groß ist die Feldstärke genau in der Mitte zwischen ihnen?`, l: 'null, die beiden Felder heben sich auf', min: 1, afb: 2 },
    ],
    [
      { a: R`Im Abstand $1 m$ von einer Punktladung ist $E=800 V/m$. **Berechnen Sie** $E$ im Abstand $2 m$.`, l: R`$200 V/m$`, w: R`$E$ ist proportional zu $\frac{1}{r^2}$.`, p: '800*V/m/2**2', min: 1 },
      { a: R`Wie stehen Feldlinien auf der Oberfläche eines geladenen Leiters?`, l: 'senkrecht', min: .5 },
      { a: R`Wie groß ist die Feldstärke im Inneren eines geschlossenen Metallkäfigs (Faraday’scher Käfig) ohne Ladung im Inneren?`, l: 'null', min: .5 },
      { a: R`Wo ist die Feldstärke an einem geladenen Metallkörper mit Spitze am größten?`, l: 'an der Spitze', w: 'Das nutzt man beim Blitzableiter.', min: .5 },
    ],
  ] },
  { id: 'kondensator', name: 'Plattenkondensator', saetze: [
    [
      { a: R`Die Pfeile zeigen das elektrische Feld. Wohin wird ein Elektron beschleunigt?`, l: 'nach oben, zur positiven Platte', min: 1, bild: platten({}) },
      { a: R`**Geben Sie** die Feldstärke im Plattenkondensator mit Spannung $U$ und Plattenabstand $d$ **an**.`, l: R`$E=\frac{U}{d}$`, min: .5 },
      { a: R`An einem Plattenkondensator mit $d=2 cm$ liegen $200 V$ an. **Berechnen Sie** die Feldstärke.`, l: R`$10000 V/m$`, w: R`$\frac{200 V}{0,02 m}$`, p: '200*V/(2*cm)', min: 1 },
      { a: R`Eine Ladung wird im Plattenkondensator näher an eine Platte gebracht. Wie ändert sich die Kraft auf sie?`, l: 'gar nicht, das Feld ist homogen', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie nennt man das Feld zwischen den Platten und woran erkennt man es im Feldlinienbild?`, l: 'homogen: parallele Feldlinien mit gleichem Abstand', min: .5 },
      { a: R`Zwischen zwei Platten ($d=5 cm$) soll $E=3000 V/m$ sein. Welche Spannung ist nötig?`, l: R`$150 V$`, w: R`$U=E\cdot d$`, p: '3000*V/m*5*cm', min: 1 },
      { a: R`Ein Kondensator bleibt an der Spannungsquelle, der Plattenabstand wird verdoppelt. Wie ändert sich die Feldstärke?`, l: 'Sie halbiert sich.', w: R`$E=\frac{U}{d}$ mit konstantem $U$`, min: 1 },
      { a: R`Ein geladener Kondensator wird von der Quelle getrennt, dann der Plattenabstand verdoppelt. Wie ändern sich $E$ und $U$?`, l: R`$E$ bleibt gleich, $U$ verdoppelt sich.`, w: 'Die Ladung bleibt konstant.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Eine Ladung von $3 µC$ befindet sich im Kondensator bei $E=2000 V/m$. **Berechnen Sie** die Kraft.`, l: R`$6 mN$`, w: R`$F=q\cdot E$`, p: '3*uC*2000*V/m', min: 1 },
      { a: R`Auf eine Ladung von $2 µC$ wirkt im Plattenkondensator die Kraft $10 mN$. **Berechnen Sie** die Feldstärke.`, l: R`$5000 V/m$`, w: R`$E=\frac{F}{q}$`, p: '10*mN/(2*uC)', min: 1 },
      { a: R`Die Spannung an einem Plattenkondensator wird verdreifacht, der Abstand bleibt gleich. Wie ändert sich die Kraft auf eine Ladung im Feld?`, l: 'Sie wird dreimal so groß.', min: .5 },
      { a: R`Ein Proton und ein Elektron befinden sich im selben homogenen Feld. **Vergleichen Sie** die elektrischen Kräfte.`, l: 'gleich groß, entgegengesetzt gerichtet', min: 1, afb: 2 },
    ],
  ] },
  { id: 'spannung', name: 'Spannung, bewegte Ladungen', saetze: [
    [
      { a: R`Wie ist die elektrische Spannung festgelegt?`, l: R`$U=\frac{W}{q}$, übertragene Energie pro Ladung`, min: .5 },
      { a: R`**Drücken Sie** $1 V$ mit Joule und Coulomb **aus**.`, l: R`$1 V=1 J/C$`, p: '1*V', min: .5 },
      { a: R`Eine Ladung von $2 C$ durchläuft eine Spannung von $12 V$. **Berechnen Sie** die übertragene Energie.`, l: R`$24 J$`, w: R`$W=q\cdot U$`, p: '2*C*12*V', min: .5 },
      { a: R`Was bedeutet die Energie $1 eV$?`, l: R`Energie, die eine Elementarladung beim Durchlaufen von $1 V$ aufnimmt`, min: 1 },
    ],
    [
      { a: R`Ein Elektron wird aus der Ruhe mit $500 V$ beschleunigt. **Geben Sie** seine kinetische Energie in $\text{eV}$ **an**.`, l: R`$500 eV$`, p: '500*V*eV/V', min: .5 },
      { a: R`**Rechnen Sie** $100 eV$ in Joule **um** ($e=1,6\cdot 10^{-19} C$).`, l: R`$1,6\cdot 10^{-17} J$`, p: '100*q_e*V', min: 1 },
      { a: R`Ein Heliumkern (Ladung $2e$) durchläuft $100 V$. **Geben Sie** seine Energiezunahme in $\text{eV}$ **an**.`, l: R`$200 eV$`, p: '2*100*V*eV/V', min: .5 },
      { a: R`Die Beschleunigungsspannung für Elektronen wird vervierfacht. Wie ändert sich die Endgeschwindigkeit (nicht relativistisch)?`, l: 'Sie verdoppelt sich.', w: R`$v=\sqrt{\frac{2\cdot e\cdot U}{m}}$`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Ein Elektron fliegt von links waagerecht in das Feld. Welche Form hat seine Bahn und wohin biegt sie sich?`, l: 'Parabel, nach oben zur positiven Platte', min: 1, bild: platten({ punkte: { P: [-1.8, 1.2], Q: [-.4, 1.2] }, dots: 'P' }) },
      { a: R`**Geben Sie** den Energieansatz für ein Elektron **an**, das aus der Ruhe mit der Spannung $U$ beschleunigt wird.`, l: R`$e\cdot U=\frac{1}{2}\cdot m\cdot v^2$`, min: .5 },
      { a: R`Ein Elektron fliegt quer durch einen Plattenkondensator. Welcher Bewegung aus der Mechanik entspricht das?`, l: 'dem waagerechten Wurf', min: .5 },
      { a: R`Ein Elektron fliegt parallel zu den Platten in einen Kondensator. Wie ändert sich die Geschwindigkeit parallel zu den Platten?`, l: 'gar nicht, die Kraft wirkt nur senkrecht zu den Platten', min: 1, afb: 2 },
    ],
  ] },
  { id: 'kapazitaet', name: 'Kapazität, Laden, Entladen', saetze: [
    [
      { a: R`Wie ist die Kapazität eines Kondensators festgelegt?`, l: R`$C=\frac{Q}{U}$`, min: .5 },
      { a: R`Ein Kondensator mit $100 µF$ wird an $10 V$ angeschlossen. **Berechnen Sie** seine Ladung.`, l: R`$1 mC$`, w: R`$Q=C\cdot U$`, p: '100*uF*10*V', min: 1 },
      { a: R`**Nennen Sie** die Einheit der Kapazität und drücken Sie sie mit Coulomb und Volt aus.`, l: R`Farad, $1 F=1 C/V$`, p: '1*F', min: .5 },
      { a: R`Wie ändert sich die Kapazität, wenn man Plattenfläche und Plattenabstand verdoppelt?`, l: 'gar nicht', w: R`$C=\varepsilon_0\cdot\frac{A}{d}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die im Kondensator gespeicherte Energie mit $C$ und $U$ **an**.`, l: R`$W=\frac{1}{2}\cdot C\cdot U^2$`, min: .5 },
      { a: R`Ein Kondensator mit $20 µF$ ist auf $100 V$ geladen. **Berechnen Sie** die gespeicherte Energie.`, l: R`$0,1 J$`, w: R`$10\cdot 10^{-6}\cdot 10^4 J$`, p: '20*uF*(100*V)**2/2', min: 1.5 },
      { a: R`Ein Kondensator wird über einen Widerstand geladen. Wann ist die Stromstärke am größten?`, l: 'direkt beim Einschalten', min: .5 },
      { a: R`Die Spannung an einem Kondensator wird verdoppelt. Wie ändert sich die gespeicherte Energie?`, l: 'Sie wird viermal so groß.', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt die Entladung eines Kondensators. Nach welcher Zeit hat sich die Spannung halbiert?`, l: R`nach $2 s$`, w: R`von $8 V$ auf $4 V$`, p: '2*s', min: .5,
        bild: { graph: { x: [0, 8], y: [0, 10], ex: 1, ey: 2, nx: '$t$ in s', ny: '$U$ in V', f: [(t) => 8 * Math.pow(.5, t / 2)] } } },
      { a: R`Welche Art von Funktion beschreibt die Spannung beim Entladen über einen Widerstand?`, l: 'eine fallende Exponentialfunktion', min: .5 },
      { a: R`Beim Entladen halbiert sich die Spannung alle $3 s$. Am Anfang sind es $16 V$. **Berechnen Sie** die Spannung nach $9 s$.`, l: R`$2 V$`, w: R`$16 V\cdot 0,5^3$`, p: '16*V/2**(9/3)', min: 1 },
      { a: R`Ein Kondensator wird über einen größeren Widerstand entladen. Wie ändert sich der Verlauf der Entladung?`, l: 'Sie dauert länger, die Stromstärke ist am Anfang kleiner.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'millikan', name: 'Millikan-Versuch', n: 'eN', saetze: [
    [
      { a: R`Ein geladenes Öltröpfchen schwebt im Plattenkondensator (Millikan-Versuch). Welche Bedingung gilt (ohne Auftrieb)?`, l: R`$F_\text{el}=F_G$, also $q\cdot E=m\cdot g$`, min: .5 },
      { a: R`Was zeigte Millikan über die Ladung der Öltröpfchen?`, l: R`Sie ist immer ein ganzzahliges Vielfaches der Elementarladung.`, min: .5 },
      { a: R`Ein Öltröpfchen schwebt im Plattenkondensator. Die Spannung wird erhöht. In welche Richtung setzt es sich in Bewegung?`, l: 'nach oben', w: 'Die elektrische Kraft ist jetzt größer als die Gewichtskraft.', min: .5 },
      { a: R`Ein Öltröpfchen ($F_G=3,2\cdot 10^{-14} N$) schwebt bei $E=10^5 V/m$. Wie viele Elementarladungen ($1,6\cdot 10^{-19} C$) trägt es?`, l: R`$2$`, w: R`$q=3,2\cdot 10^{-19} C$`, p: '3.2*10**-14*N/(10**5*V/m)/(1.6*10**-19*C)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'zeitkonstante', name: 'Zeitkonstante', n: 'eN', saetze: [
    [
      { a: R`Ein Kondensator ($100 µF$) entlädt sich über $10 kΩ$. **Berechnen Sie** die Zeitkonstante $\tau=R\cdot C$.`, l: R`$\tau=1 s$`, w: R`$10^4\cdot 10^{-4} s$`, p: '10*kOhm*100*uF', min: 1 },
      { a: R`Auf welchen Anteil ist die Spannung beim Entladen nach der Zeit $\tau=R\cdot C$ gesunken?`, l: R`auf etwa $37 %$`, w: R`$e^{-1}\approx 0,37$`, min: .5 },
      { a: R`Welche Einheit hat das Produkt $R\cdot C$?`, l: 'Sekunde', w: R`$1 Ω\cdot 1 F=1 s$`, min: .5 },
      { a: R`Der Widerstand wird verdoppelt, die Kapazität halbiert. Wie ändert sich die Zeitkonstante $\tau=R\cdot C$?`, l: 'gar nicht', w: R`$2R\cdot\frac{C}{2}=R\cdot C$`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

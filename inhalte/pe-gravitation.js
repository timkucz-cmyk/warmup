/* Physik E – Gravitationsfeld. Datenformat: README.md */
'use strict';
(() => {
// Umlaufbahn als Ellipse mit der Sonne im Brennpunkt S (stark übertrieben)
const bahn = (() => {
  const punkte = {}, rand = [];
  for (let i = 0; i < 72; i++) { const w = i * Math.PI / 36; punkte['e' + i] = [3 * Math.cos(w), 2.2 * Math.sin(w)]; rand.push('e' + i); }
  return { punkte: { ...punkte, S: [-2.04, 0], A: [-3, 0], B: [0, 2.2], C: [3, 0], U: [-2.3, 0], V: [-1.78, 0] }, flaeche: rand, dots: 'SABC', namen: { A: 'A', B: 'B', C: 'C' }, texte: { UV: 'S' } };
})();

WARMUP.thema('pe-gravitation', { unterthemen: [
  { id: 'gesetz', name: 'Gravitationsgesetz', saetze: [
    [
      { a: R`**Geben Sie** das Gravitationsgesetz für zwei Körper mit $m_1$, $m_2$ und Abstand $r$ **an**.`, l: R`$F=G\cdot\frac{m_1\cdot m_2}{r^2}$`, min: .5 },
      { a: R`Der Abstand zweier Körper wird verdoppelt. Wie ändert sich die Gravitationskraft?`, l: 'Sie sinkt auf ein Viertel.', min: .5 },
      { a: R`Eine der beiden Massen wird verdreifacht. Wie ändert sich die Gravitationskraft?`, l: 'Sie wird dreimal so groß.', min: .5 },
      { a: R`Die Erde zieht einen Apfel mit $1 N$ an. Mit welcher Kraft zieht der Apfel die Erde an?`, l: R`$1 N$`, w: 'Wechselwirkungsprinzip', p: '1*N', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Einheit hat die Gravitationskonstante $G$?`, wahl: [R`$\frac{\text{N}}{\text{kg}}$`, R`$\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$`, R`$\frac{\text{N}\cdot\text{kg}^2}{\text{m}^2}$`], l: R`B: $\frac{\text{N}\cdot\text{m}^2}{\text{kg}^2}$`, w: R`aus $G=\frac{F\cdot r^2}{m_1\cdot m_2}$`, min: 1 },
      { a: R`Zwei Körper ziehen sich mit $36 N$ an. Der Abstand wird verdreifacht. **Berechnen Sie** die neue Kraft.`, l: R`$4 N$`, w: R`$36 N:9$`, p: '36*N/3**2', min: .5 },
      { a: R`Ein Satellit fliegt $400 km$ über dem Boden (Erdradius $6400 km$). Welchen Abstand $r$ setzt man in das Gravitationsgesetz ein?`, l: R`$r=6800 km$`, w: 'Abstand vom Erdmittelpunkt', p: '400*km+6400*km', min: 1 },
      { a: R`Warum spürt man die Gravitationskraft zwischen zwei Autos nicht?`, l: R`$G$ ist sehr klein, die Kraft wird erst bei riesigen Massen spürbar.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei Personen (je $100 kg$) stehen $1 m$ voneinander entfernt. **Berechnen Sie** $F$ mit $G=7\cdot 10^{-11}$ (in SI-Einheiten).`, l: R`$7\cdot 10^{-7} N$`, w: R`$7\cdot 10^{-11}\cdot 10^4 N$`, p: '7*10**-11*N*m**2/kg**2*(100*kg)**2/(1*m)**2', min: 1 },
      { a: R`Welche Kraft hält die Planeten auf ihren Bahnen?`, l: 'die Gravitationskraft der Sonne', min: .5 },
      { a: R`Welche Himmelskörper verursachen die Gezeiten auf der Erde?`, l: 'vor allem der Mond, dazu die Sonne', min: .5 },
      { a: R`Yusuf sagt: „Halber Abstand, doppelte Gravitationskraft.“ **Korrigieren Sie**.`, l: 'Die Kraft wird viermal so groß.', w: R`$F$ ist proportional zu $\frac{1}{r^2}$.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'feld', name: 'Feldstärke und Feldlinien', saetze: [
    [
      { a: R`Wie ist die Gravitationsfeldstärke $g$ festgelegt?`, l: R`$g=\frac{F_G}{m}$, Kraft auf einen Probekörper pro Masse`, min: .5 },
      { a: R`Auf dem Mond ist $g=1,6 N/kg$. **Berechnen Sie** dort die Gewichtskraft auf eine Astronautin mit $80 kg$ (samt Anzug).`, l: R`$128 N$`, p: '80*kg*1.6*N/kg', min: 1 },
      { a: R`Juna sagt: „Auf dem Mond ist meine Masse kleiner.“ **Korrigieren Sie**.`, l: 'Die Masse bleibt gleich, nur die Gewichtskraft ist kleiner.', min: 1 },
      { a: R`Wohin zeigen die Feldlinien des Gravitationsfelds der Erde?`, l: 'zum Erdmittelpunkt', min: .5 },
    ],
    [
      { a: R`Das Diagramm zeigt die Feldstärke der Erde, $R$ ist der Erdradius. **Lesen Sie** $g$ im Abstand $2 R$ vom Erdmittelpunkt **ab**.`, l: R`$g=2,5 N/kg$`, w: R`ein Viertel von $10 N/kg$`, p: '10*N/kg/2**2', min: 1,
        bild: { graph: { x: [0, 5], y: [0, 12.5], ex: 1, ey: 2.5, nx: '$r$ in $R$', ny: '$g$ in N/kg', f: [(r) => r < .999 ? NaN : 10 / (r * r)], punkte: { ' ': [1, 10] } } } },
      { a: R`Woran erkennt man im Feldlinienbild, wo das Feld stärker ist?`, l: 'Dort liegen die Feldlinien dichter.', min: .5 },
      { a: R`Was gilt für Betrag und Richtung der Feldstärke in einem homogenen Feld?`, l: 'Beide sind überall gleich.', min: .5 },
      { a: R`Warum darf man das Gravitationsfeld in einem Klassenraum als homogen ansehen?`, l: 'Der Raum ist winzig gegen den Erdradius, Betrag und Richtung sind fast gleich.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die Feldstärke im Abstand $r$ vom Mittelpunkt eines Planeten mit Masse $M$ **an**.`, l: R`$g=G\cdot\frac{M}{r^2}$`, min: .5 },
      { a: R`Auf einen Körper mit $5 kg$ wirkt auf einem Planeten die Gewichtskraft $30 N$. **Berechnen Sie** die Feldstärke.`, l: R`$6 N/kg$`, p: '30*N/(5*kg)', min: .5 },
      { a: R`Ein Planet hat den Radius der Erde, aber die doppelte Masse. Wie groß ist $g$ an seiner Oberfläche (Erde: $10 N/kg$)?`, l: R`$20 N/kg$`, w: R`$g$ ist proportional zu $M$.`, p: '2*10*N/kg', min: 1 },
      { a: R`Wie groß ist $g$ etwa in $400 km$ Höhe, wo die Raumstation ISS fliegt (Erdradius $6400 km$)?`, wahl: [R`$0 N/kg$`, R`$1 N/kg$`, R`$9 N/kg$`], l: R`C: $9 N/kg$`, w: 'Der Abstand zum Erdmittelpunkt wächst nur wenig.', p: '9*N/kg', min: 1, afb: 2 },
    ],
  ] },
  { id: 'satelliten', name: 'Satelliten und Kepler', saetze: [
    [
      { a: R`Die Sonne steht in S. An welchem Punkt der Bahn (A, B oder C) ist der Planet am schnellsten?`, l: 'in A, dort ist er der Sonne am nächsten', w: '2. Kepler’sches Gesetz', min: .5, bild: bahn },
      { a: R`**Formulieren Sie** das 1. Kepler’sche Gesetz.`, l: 'Planeten bewegen sich auf Ellipsen, in einem Brennpunkt steht die Sonne.', min: 1 },
      { a: R`Welcher Quotient ist nach dem 3. Kepler’schen Gesetz für alle Planeten der Sonne gleich?`, l: R`$\frac{T^2}{a^3}$ (große Halbachse $a$)`, min: .5 },
      { a: R`Ein Planet hat die vierfache große Halbachse der Erdbahn. **Berechnen Sie** seine Umlaufdauer in Jahren.`, l: R`$8 a$`, w: R`$T^2=4^3=64$ (in Jahren)`, p: 'sqrt(4**3)*a', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Kraft wirkt bei einem Satelliten auf einer Kreisbahn als Zentripetalkraft?`, l: 'die Gravitationskraft der Erde', min: .5 },
      { a: R`**Geben Sie** den Ansatz für die Bahngeschwindigkeit eines Satelliten ($m$) um die Erde ($M$) **an**.`, l: R`$\frac{m\cdot v^2}{r}=G\cdot\frac{m\cdot M}{r^2}$`, min: 1 },
      { a: R`Ein Satellit auf einer höheren Kreisbahn ist …`, wahl: ['schneller und braucht weniger Zeit je Umlauf.', 'langsamer und braucht mehr Zeit je Umlauf.', 'gleich schnell und braucht mehr Zeit je Umlauf.'], l: 'B: langsamer und braucht mehr Zeit', w: R`$v=\sqrt{\frac{G\cdot M}{r}}$`, min: 1 },
      { a: R`Zwei Satelliten kreisen auf gleicher Höhe, einer hat die doppelte Masse. **Vergleichen Sie** ihre Bahngeschwindigkeiten.`, l: 'Sie sind gleich, die Satellitenmasse kürzt sich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Umlaufdauer hat ein geostationärer Satellit?`, l: R`einen Tag (etwa $24 h$)`, min: .5 },
      { a: R`Die ISS braucht $90 min$ für einen Umlauf. Wie oft umrundet sie die Erde in $24 h$?`, l: R`$16$-mal`, w: R`$24 h:1,5 h$`, p: '24*h/(90*min)', min: 1 },
      { a: R`Warum eignen sich geostationäre Satelliten für Fernsehen?`, l: 'Sie stehen immer über demselben Ort, die Antenne bleibt fest ausgerichtet.', min: 1 },
      { a: R`Tuan sagt: „In der Raumstation schwebt man, weil dort keine Gravitation wirkt.“ **Korrigieren Sie**.`, l: 'Gravitation wirkt; Station und Personen fallen gemeinsam frei um die Erde.', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Linie von der Sonne zum Planeten überstreicht in gleichen Zeiten gleiche … **Ergänzen Sie**.`, l: 'Flächen (2. Kepler’sches Gesetz)', min: .5 },
      { a: R`Für eine erdnahe Kreisbahn gilt $v=\sqrt{g\cdot r}$. **Berechnen Sie** $v$ mit $g=10 m/s^2$ und $r=6,4\cdot 10^6 m$.`, l: R`$8000 m/s$`, w: R`$\sqrt{64\cdot 10^6}=8\cdot 10^3$`, p: 'sqrt(10*m/s**2*6.4*10**6*m)', min: 1 },
      { a: R`Im Sommer der Nordhalbkugel ist die Erde am weitesten von der Sonne entfernt. Ist sie dann schneller oder langsamer als im Winter?`, l: 'langsamer', w: 'Weiter entfernt heißt langsamer (2. Kepler’sches Gesetz).', min: 1 },
      { a: R`Was braucht man aus der Mondbahn, um die Masse der Erde zu bestimmen ($G$ ist bekannt)?`, l: R`Bahnradius $r$ und Umlaufdauer $T$ (oder $v$)`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'energie', name: 'Energie im Gravitationsfeld', saetze: [
    [
      { a: R`Ein Körper wird im homogenen Feld $4 m$ hochgehoben. Das Diagramm zeigt die Kraft. **Berechnen Sie** die zugeführte Energie.`, l: R`$80 J$`, w: 'Fläche unter dem Graphen', p: '20*N*4*m', min: 1,
        bild: { graph: { x: [0, 6], y: [0, 30], ex: 1, ey: 10, nx: '$h$ in m', ny: '$F$ in N', f: [() => 20], flaeche: [0, 4], punkte: { ' ': [4, 20] } } } },
      { a: R`**Geben Sie** die Änderung der potentiellen Energie im homogenen Gravitationsfeld **an**.`, l: R`$\Delta E_\text{pot}=m\cdot g\cdot\Delta h$`, min: .5 },
      { a: R`Eine Last ($5 kg$) wird um $4 m$ gehoben. **Berechnen Sie** die Zunahme der potentiellen Energie ($g=10 N/kg$).`, l: R`$200 J$`, p: '5*kg*10*N/kg*4*m', min: .5 },
      { a: R`Warum gilt $\Delta E_\text{pot}=m\cdot g\cdot\Delta h$ nicht für den Flug zum Mond?`, l: R`$g$ ist nicht konstant, es nimmt mit dem Abstand ab.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Wo legt man im radialen Gravitationsfeld üblicherweise den Nullpunkt der potentiellen Energie fest?`, l: 'im Unendlichen', min: .5 },
      { a: R`**Geben Sie** die potentielle Energie eines Körpers ($m$) im Abstand $r$ vom Erdmittelpunkt ($M$) **an** (Nullpunkt im Unendlichen).`, l: R`$E_\text{pot}=-G\cdot\frac{m\cdot M}{r}$`, min: 1 },
      { a: R`Im Abstand $r$ hat eine Sonde $E_\text{pot}=-60 MJ$ (Nullpunkt im Unendlichen). **Berechnen Sie** $E_\text{pot}$ im Abstand $2r$.`, l: R`$-30 MJ$`, w: R`$E_\text{pot}$ ist proportional zu $\frac{1}{r}$.`, p: '-60*MJ/2', min: 1 },
      { a: R`Warum ist die potentielle Energie im radialen Feld negativ, wenn der Nullpunkt im Unendlichen liegt?`, l: 'Man muss Energie zuführen, um den Körper bis ins Unendliche zu bringen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Satellit läuft auf einer Ellipse um die Erde. Wo ist seine potentielle Energie am größten?`, l: 'im erdfernsten Punkt', w: 'Dort ist die kinetische Energie am kleinsten.', min: .5 },
      { a: R`Eine Kapsel fällt ohne Antrieb auf die Erde zu (ohne Luftwiderstand). **Beschreiben Sie** die Energieumwandlung.`, l: 'potentielle Energie in kinetische Energie', min: .5 },
      { a: R`$E_\text{pot}$ einer Sonde steigt von $-60 MJ$ auf $-45 MJ$. **Berechnen Sie** die Zunahme.`, l: R`$15 MJ$`, w: R`$-45-(-60)$`, p: '-45*MJ-(-60*MJ)', min: 1 },
      { a: R`Ein Satellit nähert sich ohne Antrieb der Erde, $E_\text{pot}$ sinkt um $5 MJ$. Wie ändert sich seine kinetische Energie?`, l: R`Sie steigt um $5 MJ$.`, w: 'Energieerhaltung', p: '5*MJ', min: 1, afb: 2 },
    ],
  ] },
  { id: 'flucht', name: 'Fluchtgeschwindigkeit', n: 'eN', saetze: [
    [
      { a: R`Was gibt die Fluchtgeschwindigkeit an?`, l: 'die kleinste Startgeschwindigkeit, um das Gravitationsfeld ohne Antrieb zu verlassen', min: 1 },
      { a: R`Wie groß ist die Fluchtgeschwindigkeit an der Erdoberfläche etwa?`, wahl: [R`$340 m/s$`, R`$300000 km/s$`, R`$11 km/s$`], l: R`C: $11 km/s$`, w: 'A ist die Schallgeschwindigkeit, B die Lichtgeschwindigkeit.', min: .5 },
      { a: R`Braucht eine schwere Raumsonde eine größere Fluchtgeschwindigkeit als eine leichte?`, l: 'Nein, die Masse der Sonde kürzt sich.', w: R`$\frac{1}{2}mv^2=G\cdot\frac{m\cdot M}{r}$`, min: 1, afb: 2 },
      { a: R`**Geben Sie** die Fluchtgeschwindigkeit von einem Himmelskörper mit Masse $M$ und Radius $r$ **an**.`, l: R`$v=\sqrt{\frac{2\cdot G\cdot M}{r}}$`, min: .5 },
    ],
  ] },
] });
})();

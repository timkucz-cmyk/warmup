/* Physik Q2 – Röntgenstrahlung. Datenformat: README.md */
'use strict';
(() => {
// Röntgenspektrum: Intensität über Wellenlänge in pm, Grenzwellenlänge g, Linien [[Lage, Höhe]]
const brems = (g, h = 2.6) => (x) => x <= g ? 0 : h * (x - g) / 30 * Math.exp(1 - (x - g) / 30);
const spektrum = (linien, ...f) => ({ graph: { x: [0, 200], y: [0, 5], ex: 20, ey: 1, nx: '$λ$ in pm', ny: '$I$', f: f.map((k) => (x) => k(x) + linien.reduce((s, [l, i]) => s + i * Math.exp(-(((x - l) / 2) ** 2)), 0)) } });
// Schalen als waagerechte Linien, Übergang als Pfeil
const schalen = (von, nach) => {
  const y = { K: 0, L: 2, M: 3 };
  return { punkte: { a: [0, 0], K: [6, 0], b: [0, 2], L: [6, 2], c: [0, 3], M: [6, 3], u: [3, y[von]], v: [3, y[nach]] }, linien: ['aK', 'bL', 'cM'], pfeile: ['uv'], namen: { K: 'K', L: 'L', M: 'M' }, breit: 6, hoch: 3 };
};
// Bragg: zwei Netzebenen im Abstand d, einfallender und reflektierter Strahl unter 30°
const bragg = (texte) => ({
  punkte: { A: [-4, 0], B: [4, 0], C: [-4, -1.6], D: [4, -1.6], O: [0, 0], P: [-3.464, 2], Q: [3.464, 2] },
  linien: ['AB', 'CD'], pfeile: ['PO', 'OQ'], winkel: { AOP: '30°' }, texte, breit: 7.5, hoch: 4,
});

WARMUP.thema('pq2-roentgen', { unterthemen: [
  { id: 'roehre', name: 'Röntgenröhre', saetze: [
    [
      { a: R`Wie entsteht in einer Röntgenröhre Röntgenstrahlung?`, l: 'Schnelle Elektronen treffen auf die Anode und werden dort abgebremst.', min: 1 },
      { a: R`Welche Aufgabe hat die Heizspannung in einer Röntgenröhre?`, l: 'Sie heizt die Kathode, damit dort Elektronen austreten.', min: .5 },
      { a: R`Elektronen durchlaufen in einer Röntgenröhre die Spannung $40 kV$. **Geben Sie** ihre kinetische Energie in keV **an**.`, l: R`$40 keV$`, w: R`$E_{kin}=e\cdot U$`, p: '40*keV', min: .5 },
      { a: R`In einer Röntgenröhre wird nur die Heizspannung erhöht. Was ändert sich an der Röntgenstrahlung?`, l: 'Sie wird intensiver, die größte Photonenenergie bleibt gleich.', w: 'Es treffen mehr Elektronen auf die Anode.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** die beiden Elektroden einer Röntgenröhre und ihre Polung.`, l: 'Kathode (Minuspol) und Anode (Pluspol)', min: .5 },
      { a: R`Warum muss in einer Röntgenröhre ein Vakuum sein?`, l: 'Sonst stoßen die Elektronen mit Gasteilchen und verlieren Energie.', min: 1 },
      { a: R`In einer Röntgenröhre werden nur etwa $1 %$ der Elektronenenergie zu Strahlung. Was geschieht mit dem Rest?`, l: 'Er erwärmt die Anode.', w: 'Deshalb wird sie gekühlt oder dreht sich.', min: .5 },
      { a: R`Röntgenröhre: Anodenspannung $50 kV$, Anodenstrom $20 mA$. **Berechnen Sie** die elektrische Leistung.`, l: R`$P=1000 W$`, w: R`$P=U\cdot I$`, p: '50*kV*20*mA', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Strahlung hat die kürzere Wellenlänge?`, wahl: ['UV-Strahlung', 'Röntgenstrahlung', 'sichtbares Licht'], l: 'B: Röntgenstrahlung', min: .5 },
      { a: R`Warum erscheinen Knochen auf einem Röntgenbild heller als Muskeln?`, l: 'Knochen absorbieren stärker, der Film dahinter wird weniger belichtet.', w: 'Calcium hat eine höhere Ordnungszahl.', min: 1, afb: 2 },
      { a: R`Mit welchem Material schirmt man Röntgenstrahlung in der Arztpraxis ab?`, l: 'mit Blei', min: .5 },
      { a: R`Photonen einer Röntgenröhre haben $12,4 keV$. **Berechnen Sie** ihre Wellenlänge ($h\cdot c\approx {1240 eV} nm$).`, l: R`$\lambda=0,1 nm=100 pm$`, w: R`$\lambda=\frac{h\cdot c}{E}$`, p: '1240*eV*nm/(12.4*keV)', min: 1.5 },
    ],
  ] },
  { id: 'brems', name: 'Bremsspektrum, Grenzwellenlänge', saetze: [
    [
      { a: R`**Lesen Sie** die Grenzwellenlänge des Röntgenspektrums **ab**.`, l: R`$\lambda_{min}=40 pm$`, p: '40*pm', min: .5, bild: spektrum([], brems(40, 4)) },
      { a: R`Warum ist das Bremsspektrum einer Röntgenröhre kontinuierlich?`, l: 'Die Elektronen geben beim Abbremsen beliebige Teile ihrer Energie ab.', min: 1 },
      { a: R`**Berechnen Sie** die Grenzwellenlänge bei der Anodenspannung $31 kV$ ($h\cdot c\approx {1240 eV} nm$).`, l: R`$\lambda_{min}=0,04 nm=40 pm$`, w: R`$\lambda_{min}=\frac{h\cdot c}{e\cdot U}$`, p: '1240*eV*nm/(31*keV)', min: 1.5 },
      { a: R`Die Spannung an einer Röntgenröhre wird verdoppelt. Wie ändert sich die Grenzwellenlänge?`, l: 'Sie halbiert sich.', w: R`$\lambda_{min}\sim\frac{1}{U}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Energieumwandlung gehört zur kurzwelligen Grenze des Röntgenspektrums?`, l: 'Ein Elektron gibt seine ganze kinetische Energie an ein Photon ab.', min: 1 },
      { a: R`Von welcher Größe hängt die Grenzwellenlänge einer Röntgenröhre ab?`, wahl: ['vom Material der Anode', 'von der Anodenspannung', 'von der Heizspannung'], l: 'B: von der Anodenspannung', min: .5 },
      { a: R`**Geben Sie** die größte Photonenenergie einer Röntgenröhre mit $25 kV$ Anodenspannung **an**.`, l: R`$25 keV$`, p: '25*keV', min: .5 },
      { a: R`Ein Röntgenspektrum beginnt bei $\lambda_{min}=20 pm$. **Berechnen Sie** die Anodenspannung ($h\cdot c\approx {1240 eV} nm$).`, l: R`$U=62 kV$`, w: R`$\frac{1240}{0,02} eV=62000 eV$`, p: '1240*V*nm/(20*pm)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt Bremsspektren derselben Röhre bei zwei Spannungen. Welche Grenzwellenlänge gehört zur höheren Spannung?`, l: R`$20 pm$`, w: 'höhere Spannung, größere Photonenenergie, kleinere Wellenlänge', p: '20*pm', min: 1, bild: spektrum([], brems(20, 4.5), brems(60, 2)) },
      { a: R`**Geben Sie** eine Formel für die Grenzwellenlänge $\lambda_{min}$ bei der Anodenspannung $U$ **an**.`, l: R`$\lambda_{min}=\frac{h\cdot c}{e\cdot U}$`, min: 1 },
      { a: R`Wie heißt die Strahlung, die beim Abbremsen schneller Elektronen in der Anode entsteht?`, l: 'Bremsstrahlung', min: .5 },
      { a: R`Mira sagt: „Eine Röntgenröhre mit $30 kV$ kann auch Photonen mit $35 keV$ aussenden.“ **Nehmen Sie Stellung**.`, l: R`Falsch, ein Photon erhält höchstens $30 keV$.`, w: 'Energieerhaltung beim einzelnen Elektron', p: '30*keV', min: 1, afb: 2 },
    ],
  ] },
  { id: 'linien', name: 'Charakteristische Linien', saetze: [
    [
      { a: R`**Lesen Sie** die Wellenlängen der beiden charakteristischen Linien ungefähr **ab**.`, l: R`etwa $140 pm$ und $160 pm$`, p: '(140*pm,160*pm)', min: .5, bild: spektrum([[140, 1.5], [160, 3.4]], brems(40)) },
      { a: R`Wovon hängt die Lage der charakteristischen Linien im Röntgenspektrum ab?`, l: 'vom Material der Anode', min: .5 },
      { a: R`Wie entsteht charakteristische Röntgenstrahlung, nachdem ein Elektron aus der K-Schale geschlagen wurde?`, l: 'Ein Elektron aus einer höheren Schale füllt die Lücke, ein Photon entsteht.', min: 1.5 },
      { a: R`Die Spannung an einer Röntgenröhre steigt von $30 kV$ auf $40 kV$. Verschieben sich die charakteristischen Linien?`, l: 'Nein, sie hängen nur vom Anodenmaterial ab.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Röntgenlinie gehört zum eingezeichneten Übergang?`, l: R`$K_\alpha$`, w: 'Übergang von der L- in die K-Schale', min: .5, bild: schalen('L', 'K') },
      { a: R`Zwischen welchen Schalen springt ein Elektron bei der Röntgenlinie $K_\beta$?`, l: 'von der M- in die K-Schale', min: .5 },
      { a: R`Welche Röntgenlinie einer Kupferanode hat die kürzere Wellenlänge, $K_\alpha$ oder $K_\beta$? **Begründen Sie**.`, l: R`$K_\beta$, denn die Energiedifferenz ist größer.`, min: 1, afb: 2 },
      { a: R`Bei Kupfer liegt das K-Niveau bei $-9 keV$, das L-Niveau bei $-1 keV$ (gerundet). **Bestimmen Sie** die Photonenenergie der $K_\alpha$-Linie.`, l: R`$8 keV$`, w: R`$-1 keV-(-9 keV)$`, p: '-1*keV-(-9*keV)', min: 1 },
    ],
    [
      { a: R`Moseley-Gesetz für $K_\alpha$: $E\approx 10 eV\cdot (Z-1)^2$. **Berechnen Sie** $E$ für Gallium ($Z=31$).`, l: R`$E\approx 9 keV$`, w: R`$10 eV\cdot 900$`, p: '10*eV*(31-1)**2', min: 1 },
      { a: R`Warum steht im Moseley-Gesetz für die $K_\alpha$-Linie $Z-1$ statt $Z$?`, l: 'Das verbliebene Elektron der K-Schale schirmt eine Kernladung ab.', min: 1 },
      { a: R`Wie kann man mit dem Röntgenspektrum ein unbekanntes Element bestimmen?`, l: 'Man vergleicht seine charakteristischen Linien mit bekannten Werten.', min: .5 },
      { a: R`Eine $K_\alpha$-Linie hat etwa $4 keV$. **Bestimmen Sie** $Z$ mit $E\approx 10 eV\cdot (Z-1)^2$.`, l: R`$Z=21$ (Scandium)`, w: R`$(Z-1)^2=400$`, p: '1+sqrt(4*keV/(10*eV))', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'bragg', name: 'Bragg-Reflexion', saetze: [
    [
      { a: R`**Geben Sie** die Bragg-Bedingung für das $k$-te Maximum **an** (Netzebenenabstand $d$, Glanzwinkel $\alpha$).`, l: R`$2\cdot d\cdot\sin(\alpha)=k\cdot\lambda$`, min: .5 },
      { a: R`Bragg-Reflexion: Das Maximum 1. Ordnung liegt bei dem gezeichneten Glanzwinkel, die Netzebenen haben $d=200 pm$. **Berechnen Sie** $\lambda$.`, l: R`$\lambda=200 pm$`, w: R`$\sin(30°)=0,5$`, p: '2*200*pm*sin(grad(30))', min: 1.5, bild: bragg({}) },
      { a: R`Zwischen welchen Richtungen misst man den Glanzwinkel bei der Bragg-Reflexion?`, l: 'zwischen Strahl und Netzebene', w: 'nicht zum Lot wie beim Einfallswinkel', min: .5 },
      { a: R`Bragg-Reflexion: Man nimmt Röntgenstrahlung mit kleinerer Wellenlänge. Wird der Glanzwinkel 1. Ordnung größer oder kleiner?`, l: 'kleiner', w: R`$\sin(\alpha)=\frac{\lambda}{2d}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Eigenschaft der Röntgenstrahlung zeigt die Bragg-Reflexion?`, l: 'ihre Welleneigenschaft (Interferenz)', min: .5 },
      { a: R`Bragg-Reflexion an Netzebenen mit $d=300 pm$: Röntgenstrahlung hat das 1. Maximum bei $\alpha=30°$. **Berechnen Sie** $\lambda$.`, l: R`$\lambda=300 pm$`, w: R`$\lambda=2d\cdot 0,5$`, p: '2*300*pm*sin(grad(30))', min: 1 },
      { a: R`Welchen Gangunterschied haben Wellen, die an benachbarten Netzebenen reflektiert werden, im Maximum 2. Ordnung?`, l: R`$2\cdot\lambda$`, min: .5 },
      { a: R`Netzebenen haben den Abstand $d=100 pm$. Gibt es ein Bragg-Maximum für $\lambda=250 pm$? **Begründen Sie**.`, l: R`Nein, $\sin(\alpha)=1,25>1$ ist nicht möglich.`, w: R`$\sin(\alpha)=\frac{\lambda}{2d}$`, p: '250<=2*100', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wozu nutzt man die Bragg-Reflexion? **Nennen Sie** eine Anwendung.`, l: 'z. B. Kristallstruktur untersuchen | Wellenlänge von Röntgenstrahlung messen', min: .5 },
      { a: R`Warum verwendet man für Röntgenstrahlung Kristalle statt optischer Gitter?`, l: 'Die Netzebenenabstände sind ähnlich klein wie die Wellenlänge.', min: 1 },
      { a: R`Röntgenstrahlung mit $\lambda=150 pm$ hat das 1. Bragg-Maximum bei $\alpha=30°$. **Bestimmen Sie** den Netzebenenabstand.`, l: R`$d=150 pm$`, w: R`$d=\frac{\lambda}{2\cdot\sin(30°)}$`, p: '150*pm/(2*sin(grad(30)))', min: 1.5 },
      { a: R`Bragg-Reflexion: In 1. Ordnung ist $\sin(\alpha)=0,3$. Welchen Wert hat $\sin(\alpha)$ in 2. Ordnung bei gleicher Wellenlänge?`, l: R`$0,6$`, w: R`$\sin(\alpha)\sim k$`, p: '2*0.3', min: 1, afb: 2 },
    ],
  ] },
  { id: 'compton', name: 'Compton-Effekt', n: 'eN', saetze: [
    [
      { a: R`Was geschieht beim Compton-Effekt?`, l: 'Ein Photon stößt mit einem fast freien Elektron und gibt Energie ab.', min: 1 },
      { a: R`Hat das gestreute Photon beim Compton-Effekt eine größere oder eine kleinere Wellenlänge als vorher?`, l: 'eine größere', w: 'Seine Energie ist kleiner geworden.', min: .5 },
      { a: R`Compton-Effekt: $\Delta\lambda=\lambda_C\cdot (1-\cos(\vartheta))$ mit $\lambda_C\approx 2,4 pm$. **Berechnen Sie** $\Delta\lambda$ für $\vartheta=90°$.`, l: R`$\Delta\lambda\approx 2,4 pm$`, w: R`$\cos(90°)=0$`, p: '2.4*pm*(1-cos(grad(90)))', min: 1 },
      { a: R`Warum bemerkt man den Compton-Effekt bei sichtbarem Licht nicht?`, l: R`$\Delta\lambda$ (einige pm) ist gegenüber etwa $500 nm$ verschwindend klein.`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche zwei Erhaltungssätze nutzt man, um den Compton-Effekt zu erklären?`, l: 'Energieerhaltung und Impulserhaltung', min: .5 },
      { a: R`Ein Photon mit $50 keV$ hat nach der Compton-Streuung noch $42 keV$. **Bestimmen Sie** die Energie, die das Elektron erhält.`, l: R`$8 keV$`, w: R`$50-42=8$`, p: '50*keV-42*keV', min: .5 },
      { a: R`Compton-Effekt: $\Delta\lambda=\lambda_C\cdot (1-\cos(\vartheta))$. Bei welchem Streuwinkel ist $\Delta\lambda$ am größten? **Geben Sie** den Wert mit $\lambda_C\approx 2,4 pm$ **an**.`, l: R`bei $180°$: $\Delta\lambda\approx 4,8 pm$`, w: R`$1-\cos(180°)=2$`, p: '2.4*pm*(1-cos(grad(180)))', min: 1.5, afb: 2 },
      { a: R`Welche Eigenschaft von Photonen belegt der Compton-Effekt?`, wahl: ['Photonen haben einen Impuls.', 'Photonen haben eine Ladung.', 'Photonen haben eine Ruhemasse.'], l: 'A: Photonen haben einen Impuls.', min: .5 },
    ],
  ] },
] });
})();

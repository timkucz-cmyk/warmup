/* Physik 9 – Druck, Dichte, Auftrieb. Datenformat: README.md */
'use strict';
(() => {
// Würfel K im Wasser, Pfeile Auftrieb (u) nach oben und Gewichtskraft (d) nach unten
const kraefte = (u, d, tu, td) => ({
  punkte: { P: [0, 0], Q: [1.6, 0], R: [1.6, 1.2], S: [0, 1.2], O: [.8, 1.2], U: [.8, 0], H: [.8, 1.2 + u], T: [.8, -d], W: [-2, 1.5 + u], X: [3.6, 1.5 + u] },
  flaeche: 'PQRS', pfeile: ['OH', 'UT'], verdeckt: ['WX'], texte: { OH: tu, TU: td }, breit: 6, hoch: 4.4,
});

WARMUP.thema('p9-druck', { unterthemen: [
  { id: 'dichte', name: 'Dichte', saetze: [
    [
      { a: R`**Gib** die Formel für die Dichte **an**.`, l: R`$\rho=\frac{m}{V}$`, w: R`$\rho$ (Rho), Masse $m$, Volumen $V$`, min: .5 },
      { a: R`Ein Metallstück hat die Masse $79 g$ und das Volumen $10 cm^3$. **Berechne** die Dichte.`, l: R`$\rho=7,9 g/cm^3$`, w: 'Das passt zu Eisen.', p: '79*g/(10*cm**3)', min: 1 },
      { a: R`Gold hat die Dichte $19,3 g/cm^3$. **Berechne** die Masse von $10 cm^3$ Gold.`, l: R`$m=193 g$`, w: R`$m=\rho\cdot V$`, p: '19.3*g/cm**3*10*cm**3', min: 1 },
      { a: R`Ein Holzbrett wird halbiert. Wie ändert sich die Dichte des Holzes?`, l: 'gar nicht', w: 'Masse und Volumen halbieren sich beide.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze:** $1 cm^3$ Wasser hat die Masse …`, l: R`$1 g$`, w: R`$\rho=1 g/cm^3$`, min: .5 },
      { a: R`Alkohol hat die Dichte $0,8 g/cm^3$. Welches Volumen haben $40 g$ Alkohol?`, l: R`$V=50 cm^3$`, w: R`$V=\frac{m}{\rho}$`, p: '40*g/(0.8*g/cm**3)', min: 1 },
      { a: R`Wie bestimmt man das Volumen eines unregelmäßig geformten Steins?`, l: 'in Wasser tauchen, verdrängtes Volumen am Messzylinder ablesen', min: 1 },
      { a: R`Was ist schwerer, $1 kg$ Eisen oder $1 kg$ Federn?`, l: 'Beide haben dieselbe Masse, Federn nur ein größeres Volumen.', min: .5 },
    ],
    [
      { a: R`Welcher Stoff hat die größere Dichte, $A$ oder $B$?`, l: R`Stoff $A$`, w: R`Bei gleichem Volumen hat $A$ mehr Masse.`, min: 1,
        bild: { graph: { x: [0, 6], y: [0, 12], ey: 2, linien: [[[0, 0], [4, 12]], [[0, 0], [6, 6]]], punkte: { A: [3, 9], B: [5, 5] }, nx: '$V$ in cm³', ny: '$m$ in g' } } },
      { a: R`**Wandle um:** $1 g/cm^3$ in $kg/m^3$.`, l: R`$1000 kg/m^3$`, w: R`$1 m^3$ Wasser hat die Masse $1 t$.`, p: '1*g/cm**3', min: 1 },
      { a: R`Ein Quader hat die Kantenlängen $2 cm$, $3 cm$ und $5 cm$ und hat die Masse $60 g$. **Berechne** die Dichte.`, l: R`$\rho=2 g/cm^3$`, w: R`$V=30 cm^3$`, p: '60*g/(2*cm*3*cm*5*cm)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'druck', name: 'Druck', saetze: [
    [
      { a: R`**Gib** die Formel für den Druck **an**.`, l: R`$p=\frac{F}{A}$`, w: 'Kraft durch Fläche', min: .5 },
      { a: R`Eine Kraft von $600 N$ wirkt auf eine Fläche von $2 m^2$. **Berechne** den Druck.`, l: R`$p=300 Pa$`, w: R`$1 Pa=1 N/m^2$`, p: '600*N/(2*m**2)', min: 1 },
      { a: R`Warum sinkt man mit Skiern weniger in den Schnee ein als mit Schuhen?`, l: 'Die Fläche ist größer, dadurch ist der Druck kleiner.', min: 1 },
      { a: R`Die Fläche wird halbiert, die Kraft bleibt gleich. Wie ändert sich der Druck?`, l: 'Er verdoppelt sich.', min: .5 },
    ],
    [
      { a: R`**Nenne** die Einheit des Drucks.`, l: 'Pascal (Pa)', w: R`$1 Pa=1 N/m^2$`, min: .5 },
      { a: R`Auf $5 cm^2$ wirkt eine Kraft von $100 N$. **Berechne** den Druck in $N/cm^2$.`, l: R`$p=20 N/cm^2$`, p: '100*N/(5*cm**2)', min: .5 },
      { a: R`In einer Leitung ist der Druck $4 N/cm^2$. Welche Kraft wirkt auf einen Kolben mit $10 cm^2$ Fläche?`, l: R`$F=40 N$`, w: R`$F=p\cdot A$`, p: '4*N/cm**2*10*cm**2', min: 1 },
      { a: R`Ein Ziegelstein liegt erst flach, dann steht er hochkant. Was ändert sich: die Kraft auf den Boden oder der Druck?`, l: 'nur der Druck, er wird größer', w: 'gleiche Gewichtskraft, kleinere Fläche', min: 1, afb: 2 },
    ],
    [
      { a: R`**Wandle** $1 bar$ in Hektopascal **um**.`, l: R`$1000 hPa$`, p: '1*bar', min: .5 },
      { a: R`Warum hat eine Reißzwecke eine Spitze und einen breiten Kopf?`, l: 'Spitze: großer Druck auf die Wand; Kopf: kleiner Druck auf den Daumen', min: 1 },
      { a: R`Bei einer hydraulischen Presse ist Kolben 2 zehnmal so groß wie Kolben 1. An Kolben 1 wirken $50 N$. Welche Kraft wirkt an Kolben 2?`, l: R`$500 N$`, w: 'Der Druck ist überall gleich.', p: '10*50*N', min: 1, afb: 2 },
      { a: R`Wie ändert sich der Druck in einer geschlossenen Spritze, wenn man die Luft darin zusammendrückt?`, l: 'Er steigt.', min: .5 },
    ],
  ] },
  { id: 'schweredruck', name: 'Schweredruck', saetze: [
    [
      { a: R`In welchem Punkt ist der Druck am größten?`, l: R`im Punkt $C$`, w: 'Er liegt am tiefsten.', min: .5, bild: { punkte: { Q: [0, 3.6], R: [0, 0], S: [6, 0], T: [6, 3.6], W: [0, 3], X: [6, 3], A: [1.2, 2.3], B: [4.6, 1.6], C: [2.6, .7] }, linien: ['QR', 'RS', 'ST'], verdeckt: ['WX'], dots: 'ABC', namen: { A: '$A$', B: '$B$', C: '$C$' }, breit: 7, hoch: 4 } },
      { a: R`Wodurch entsteht der Schweredruck in Wasser?`, l: 'durch die Gewichtskraft auf das Wasser darüber', min: 1 },
      { a: R`Der Druck nimmt in Wasser je $10 m$ Tiefe um $1 bar$ zu. Um wie viel ist er in $30 m$ Tiefe höher als an der Oberfläche?`, l: R`um $3 bar$`, p: '30*m/(10*m)*1*bar', min: .5 },
      { a: R`Ein schmales und ein breites Gefäß sind gleich hoch mit Wasser gefüllt. Wo ist der Druck am Boden größer?`, l: 'Er ist in beiden gleich groß.', w: 'Es zählt nur die Tiefe.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wovon hängt der Schweredruck in einer Flüssigkeit ab?`, l: 'von der Tiefe, der Dichte und dem Ortsfaktor', w: R`$p=\rho\cdot g\cdot h$`, min: .5 },
      { a: R`**Berechne** mit $p=\rho\cdot g\cdot h$ den Schweredruck in $2 m$ Wassertiefe ($\rho=1000 kg/m^3$, $g=10 N/kg$).`, l: R`$p=20000 Pa$`, w: R`$20000 Pa=200 hPa$`, p: '1000*kg/m**3*g_*2*m', min: 1 },
      { a: R`Wie groß ist der Luftdruck auf Meereshöhe ungefähr?`, wahl: [R`$10 hPa$`, R`$1000 hPa$`, R`$100000 hPa$`], l: R`B: $1000 hPa$`, w: R`etwa $1 bar$`, min: .5 },
      { a: R`Warum werden Staumauern nach unten hin dicker gebaut?`, l: 'Der Wasserdruck nimmt mit der Tiefe zu.', min: 1 },
    ],
    [
      { a: R`Wie ändert sich der Luftdruck, wenn man auf einen Berg steigt? **Begründe**.`, l: 'Er sinkt, weil weniger Luft darüber ist.', min: 1 },
      { a: R`In welche Richtungen wirkt der Druck in einer Flüssigkeit?`, l: 'in alle Richtungen gleich stark', min: .5 },
      { a: R`An der Wasseroberfläche herrscht $1 bar$, je $10 m$ Tiefe kommt $1 bar$ dazu. Wie groß ist der gesamte Druck in $20 m$ Tiefe?`, l: R`$3 bar$`, w: 'Luftdruck nicht vergessen', p: '1*bar+20*m/(10*m)*1*bar', min: 1, afb: 2 },
      { a: R`Warum schmerzen beim Tauchen die Ohren?`, l: 'Der Wasserdruck außen ist größer als der Druck im Mittelohr.', min: 1 },
    ],
  ] },
  { id: 'auftrieb', name: 'Auftrieb', saetze: [
    [
      { a: R`**Ergänze:** Die Auftriebskraft ist so groß wie die Gewichtskraft auf …`, l: '… die verdrängte Flüssigkeit.', w: 'archimedisches Prinzip', min: .5 },
      { a: R`Ein Stein zeigt am Kraftmesser in Luft $5 N$ an, im Wasser $3 N$. Wie groß ist die Auftriebskraft?`, l: R`$F_A=2 N$`, w: R`$5 N-3 N$`, p: '5*N-3*N', min: .5 },
      { a: R`Ein Körper verdrängt $1 l$ Wasser, das sind $1 kg$. **Berechne** die Auftriebskraft ($g=10 N/kg$).`, l: R`$F_A=10 N$`, p: '1*kg*g_', min: 1 },
      { a: R`Eine Holzkugel und eine Eisenkugel sind gleich groß und ganz untergetaucht. Welche erfährt den größeren Auftrieb?`, l: 'Er ist gleich groß.', w: 'Beide verdrängen gleich viel Wasser.', min: 1, afb: 2 },
    ],
    [
      { a: R`In welche Richtung wirkt die Auftriebskraft?`, l: 'nach oben, der Gewichtskraft entgegen', min: .5 },
      { a: R`Wodurch entsteht der Auftrieb eines Körpers im Wasser?`, l: 'Der Druck auf die Unterseite ist größer als auf die Oberseite.', min: 1 },
      { a: R`Ein Körper erfährt den Auftrieb $4 N$. Die Gewichtskraft auf ihn ist $10 N$. Was zeigt der Kraftmesser im Wasser an?`, l: R`$6 N$`, w: R`$10 N-4 N$`, p: '10*N-4*N', min: .5 },
      { a: R`Ein untergetauchter Körper wird von $1 m$ auf $3 m$ Tiefe gebracht. Wie ändert sich die Auftriebskraft?`, l: 'gar nicht', w: 'Das verdrängte Volumen bleibt gleich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche der beiden Kräfte ist die Auftriebskraft?`, l: R`$F_1$, sie zeigt nach oben.`, min: .5, bild: kraefte(1.2, 1.2, '$F_1$', '$F_2$') },
      { a: R`Ein Körper hat das Volumen $200 cm^3$ und ist ganz im Wasser. Wie viel Gramm Wasser verdrängt er?`, l: R`$200 g$`, w: R`$\rho=1 g/cm^3$`, p: '200*cm**3*1*g/cm**3', min: .5 },
      { a: R`Welche Auftriebskraft wirkt auf einen Körper, der $300 g$ Wasser verdrängt ($g=10 N/kg$)?`, l: R`$F_A=3 N$`, w: R`$0,3 kg\cdot 10 N/kg$`, p: '300*g*g_', min: 1 },
      { a: R`Warum steigt ein Ballon mit Helium in der Luft auf?`, l: 'Der Auftrieb in der Luft ist größer als die gesamte Gewichtskraft.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'schwimmen', name: 'Schwimmen, schweben, sinken', saetze: [
    [
      { a: R`Wann sinkt ein Körper in Wasser? **Vergleiche** die Dichten.`, l: 'wenn seine Dichte größer ist als die von Wasser', min: .5 },
      { a: R`Schwimmt oder sinkt Kork ($\rho=0,2 g/cm^3$) in Wasser ($\rho=1 g/cm^3$)?`, l: 'Er schwimmt, seine Dichte ist kleiner.', min: .5 },
      { a: R`Der Körper ist ganz im Wasser. Was geschieht, wenn man ihn loslässt?`, l: 'Er sinkt.', w: 'Gewichtskraft größer als Auftriebskraft', min: 1, bild: kraefte(.9, 1.9, '$F_A$', '$F_G$') },
      { a: R`Ein Eisennagel sinkt, ein Schiff aus Eisen schwimmt. Warum?`, l: 'Das Schiff enthält Luft, seine mittlere Dichte ist kleiner als die von Wasser.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Vergleiche** Auftriebskraft und Gewichtskraft bei einem schwebenden Körper.`, l: R`Sie sind gleich groß: $F_A=F_G$`, min: .5 },
      { a: R`Schwimmen, schweben oder sinken in Wasser ($1 g/cm^3$)? **Ordne** zu: Eis $0,9 g/cm^3$, Glas $2,5 g/cm^3$.`, l: 'Eis schwimmt, Glas sinkt.', min: .5 },
      { a: R`Ein Boot mit der Gewichtskraft $2000 N$ schwimmt. Wie groß ist die Auftriebskraft?`, l: R`$2000 N$`, w: 'Beim Schwimmen herrscht Kräftegleichgewicht.', p: '2000*N', min: .5 },
      { a: R`Ein Schiff wird beladen und schwimmt weiter. Warum taucht es tiefer ein?`, l: 'Es muss mehr Wasser verdrängen, damit der Auftrieb größer wird.', min: 1, afb: 2 },
    ],
    [
      { a: R`Warum trägt Salzwasser besser als Süßwasser?`, l: 'Salzwasser hat eine größere Dichte, der Auftrieb ist größer.', min: 1 },
      { a: R`Wie kann ein U-Boot sinken?`, l: 'Es füllt seine Tanks mit Wasser, seine mittlere Dichte steigt.', min: 1 },
      { a: R`Ein Würfel hat die Masse $40 g$ und das Volumen $50 cm^3$. Schwimmt er in Wasser ($1 g/cm^3$)?`, l: R`Ja, denn $\rho=0,8 g/cm^3$ ist kleiner.`, p: '40*g/(50*cm**3)', min: 1, afb: 2 },
      { a: R`**Ergänze:** Ein Körper schwebt, wenn seine Dichte … der Flüssigkeit ist.`, l: '… gleich der Dichte …', min: .5 },
    ],
  ] },
] });
})();

/* Physik E – Dynamik. Datenformat: README.md */
'use strict';
(() => {
// Schiefe Ebene 30° mit Gewichtskraft (3), Hangabtriebskraft (1) und Komponente senkrecht zur Ebene (2)
const ebene = {
  punkte: { A: [0, 0], B: [8, 0], C: [8, 4.62], M: [5, 2.887], G: [5, .087], H: [3.788, 2.187], N: [6.212, .787] },
  flaeche: 'ABC', pfeile: ['MG', 'MH', 'MN'], dots: 'M', winkel: { BAC: '$30°$' }, namen: { H: '$F_1$', N: '$F_2$', G: '$F_3$' }, breit: 9, hoch: 5.5,
};
// Klotz mit Zugkraft nach rechts und Reibungskraft nach links
const klotz = (zug, reib) => ({
  punkte: { A: [0, 0], B: [2, 0], C: [2, 1.2], D: [0, 1.2], P: [2, .6], Q: [6.5, .6], R: [0, .6], T: [-1.5, .6] },
  flaeche: 'ABCD', pfeile: ['PQ', 'RT'], texte: { PQ: zug, 'RT<': reib },
});

WARMUP.thema('pe-dynamik', { unterthemen: [
  { id: 'newton', name: 'Newton’sche Axiome', saetze: [
    [
      { a: R`**Formulieren Sie** den Trägheitssatz (1. Newton’sches Axiom).`, l: 'Ohne resultierende Kraft bleibt ein Körper in Ruhe oder geradlinig gleichförmig bewegt.', min: 1 },
      { a: R`Ein Auto fährt geradeaus mit konstant $100 km/h$. Wie groß ist die resultierende Kraft auf das Auto?`, l: 'null (Kräftegleichgewicht)', min: .5 },
      { a: R`**Geben Sie** die Grundgleichung der Mechanik (2. Newton’sches Axiom) **an**.`, l: R`$F=m\cdot a$`, min: .5 },
      { a: R`Die Erde zieht ein Buch mit $10 N$ an. **Nennen Sie** die Gegenkraft nach dem Wechselwirkungsprinzip.`, l: R`Das Buch zieht die Erde mit $10 N$ an.`, w: 'nicht die Kraft des Tisches auf das Buch', p: '10*N', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänzen Sie:** Übt A auf B eine Kraft aus, dann übt B auf A eine Kraft aus, die …`, l: '… gleich groß und entgegengesetzt gerichtet ist.', min: .5 },
      { a: R`Kira ($50 kg$) stößt sich auf Inlinern mit $100 N$ von Ole ($80 kg$) ab. Welche Kraft übt Ole auf Kira aus?`, l: R`$100 N$, entgegengesetzt gerichtet`, p: '100*N', min: .5 },
      { a: R`Ein Lkw stößt mit einem Kleinwagen zusammen. Die größere Kraft erfährt …`, wahl: ['der Kleinwagen.', 'keiner, beide Kräfte sind gleich groß.', 'der Lkw.'], l: 'B: beide Kräfte sind gleich groß', w: 'Der Kleinwagen wird aber stärker beschleunigt.', min: 1 },
      { a: R`Ein Bus bremst, ein loser Rucksack rutscht nach vorn. **Erklären Sie** das ohne eine „Kraft nach vorn“.`, l: 'Der Rucksack ist träge und behält seine Geschwindigkeit fast bei.', min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei Kräfte wirken senkrecht zueinander auf einen Körper. **Berechnen Sie** den Betrag der resultierenden Kraft $F$.`, l: R`$F=5 N$`, w: R`$\sqrt{16+9}$`, p: 'sqrt((4*N)**2+(3*N)**2)', min: 1,
        bild: { punkte: { A: [0, 0], B: [4, 0], C: [4, 3], D: [0, 3] }, pfeile: ['AB', 'AD', 'AC'], verdeckt: ['BC', 'DC'], rechts: ['BAD'], texte: { AB: '$4 N$', AD: '$3 N$', AC: '$F$' } } },
      { a: R`Auf einen Wagen wirken $30 N$ nach rechts und $18 N$ nach links. **Bestimmen Sie** die resultierende Kraft.`, l: R`$12 N$ nach rechts`, p: '30*N-18*N', min: .5 },
      { a: R`Ein Körper bewegt sich, aber keine Kraft wirkt auf ihn. Ist das möglich?`, l: 'Ja, er bewegt sich dann geradlinig gleichförmig.', min: .5 },
      { a: R`Wodurch unterscheiden sich Kräftegleichgewicht und Wechselwirkung? Achten Sie darauf, wo die Kräfte angreifen.`, l: 'Gleichgewicht: am selben Körper; Wechselwirkung: an zwei verschiedenen Körpern', min: 1, afb: 2 },
    ],
  ] },
  { id: 'fma', name: 'Kraft und Beschleunigung', saetze: [
    [
      { a: R`**Drücken Sie** $1 N$ in $\text{kg}$, $\text{m}$ und $\text{s}$ **aus**.`, l: R`$1 N={1 kg}\cdot 1 m/s^2$`, p: '1*N', min: .5 },
      { a: R`Ein Auto ($1200 kg$) beschleunigt mit $2 m/s^2$. **Berechnen Sie** die resultierende Kraft.`, l: R`$2400 N$`, p: '1200*kg*2*m/s**2', min: .5 },
      { a: R`Eine resultierende Kraft von $500 N$ wirkt auf ein Motorrad ($250 kg$). **Berechnen Sie** die Beschleunigung.`, l: R`$2 m/s^2$`, w: R`$a=\frac{F}{m}$`, p: '500*N/(250*kg)', min: 1 },
      { a: R`Kraft und Masse werden beide verdoppelt. Wie ändert sich die Beschleunigung?`, l: 'Sie bleibt gleich.', w: R`$a=\frac{F}{m}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Das Diagramm zeigt die Kraft auf einen Körper und seine Beschleunigung. **Bestimmen Sie** die Masse.`, l: R`$2 kg$`, w: R`$m=\frac{F}{a}=\frac{8 N}{4 m/s^2}$`, p: '8*N/(4*m/s**2)', min: 1,
        bild: { graph: { x: [0, 6], y: [0, 12], ex: 1, ey: 2, nx: '$a$ in m/s²', ny: '$F$ in N', linien: [[[0, 0], [6, 12]]], punkte: { P: [4, 8] } } } },
      { a: R`Eine Kugel hat die Masse $2 kg$. **Berechnen Sie** ihre Gewichtskraft ($g=10 N/kg$).`, l: R`$20 N$`, p: '2*kg*10*N/kg', min: .5 },
      { a: R`Welche Richtung hat die Beschleunigung eines Körpers?`, l: 'die Richtung der resultierenden Kraft', min: .5 },
      { a: R`Ein ruhender Ball ($0,4 kg$) wird in $0,01 s$ auf $20 m/s$ geschossen. **Berechnen Sie** die mittlere Kraft.`, l: R`$800 N$`, w: R`$a=2000 m/s^2$`, p: '0.4*kg*20*m/s/(0.01*s)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Ein Aufzug fährt nach oben an. Die Waage unter einer Person zeigt …`, wahl: ['mehr an als in Ruhe.', 'weniger an als in Ruhe.', 'dasselbe an wie in Ruhe.'], l: 'A: mehr an als in Ruhe', w: 'Die Kraft der Waage muss größer als die Gewichtskraft sein.', min: 1 },
      { a: R`Ein Zug ($400 t$) soll mit $0,5 m/s^2$ anfahren. Welche resultierende Kraft ist nötig?`, l: R`$200 kN$`, w: R`$400000 kg\cdot 0,5 m/s^2$`, p: '400*t*0.5*m/s**2', min: 1 },
      { a: R`Ein Auto ($1000 kg$) bremst in $4 s$ von $20 m/s$ bis zum Stillstand. **Berechnen Sie** den Betrag der Bremskraft.`, l: R`$5000 N$`, w: R`Betrag der Beschleunigung: $5 m/s^2$`, p: '1000*kg*20*m/s/(4*s)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'reibung', name: 'Reibung', saetze: [
    [
      { a: R`Wie berechnet man die Gleitreibungskraft aus der Normalkraft?`, l: R`$F_R=\mu\cdot F_N$`, min: .5 },
      { a: R`Eine Kiste ($20 kg$) gleitet auf waagerechtem Boden, Reibungszahl $0,3$. **Berechnen Sie** die Reibungskraft ($g=10 N/kg$).`, l: R`$60 N$`, w: R`$F_N=200 N$`, p: '0.3*20*kg*10*N/kg', min: 1 },
      { a: R`**Ordnen Sie** bei gleichem Körper nach der Größe: Rollreibung, maximale Haftreibung, Gleitreibung. Beginnen Sie mit der größten.`, l: 'Haftreibung, Gleitreibung, Rollreibung', min: .5 },
      { a: R`Welche Einheit hat die Reibungszahl $\mu$? **Begründen Sie**.`, l: 'keine, sie ist der Quotient zweier Kräfte', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Quader gleitet erst auf der breiten, dann auf der schmalen Seite. Die Gleitreibungskraft ist auf der schmalen Seite …`, wahl: ['kleiner.', 'größer.', 'etwa gleich groß.'], l: 'C: etwa gleich groß', w: 'Sie hängt von Normalkraft und Oberflächen ab.', min: 1 },
      { a: R`Ein Klotz ($F_G=10 N$) wird mit $4 N$ gleichförmig über einen waagerechten Tisch gezogen. **Bestimmen Sie** die Reibungszahl.`, l: R`$\mu=0,4$`, w: R`$\mu=\frac{F_R}{F_N}$`, p: '4*N/(10*N)', min: 1 },
      { a: R`Man zieht waagerecht mit $50 N$ an einem Schrank, er bewegt sich nicht. Wie groß ist die Haftreibungskraft?`, l: R`$50 N$`, w: 'Kräftegleichgewicht', p: '50*N', min: .5 },
      { a: R`Ein Auto rutscht mit blockierten Rädern auf ebener Straße, $\mu=0,8$. **Berechnen Sie** den Betrag der Beschleunigung ($g=10 m/s^2$).`, l: R`$8 m/s^2$`, w: R`$m\cdot a=\mu\cdot m\cdot g$`, p: '0.8*10*m/s**2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Der Klotz hat die Masse $5 kg$. **Berechnen Sie** seine Beschleunigung.`, l: R`$4 m/s^2$ nach rechts`, w: R`$F=30 N-10 N=20 N$`, p: '(30*N-10*N)/(5*kg)', min: 1, bild: klotz('$30 N$', '$10 N$') },
      { a: R`Welche Richtung hat die Normalkraft?`, l: 'senkrecht zur Unterlage', min: .5 },
      { a: R`Welche Kraft beschleunigt ein anfahrendes Auto nach vorn?`, l: 'die Haftreibungskraft der Straße auf die Antriebsräder', min: 1, afb: 2 },
      { a: R`Ein Karton liegt auf waagerechtem Boden, Haftreibungszahl $0,5$, Gewichtskraft $80 N$. Ab welcher Zugkraft bewegt er sich?`, l: R`wenn sie größer als $40 N$ ist`, p: '0.5*80*N', min: 1 },
    ],
  ] },
  { id: 'ebene', name: 'Kräftezerlegung, schiefe Ebene', saetze: [
    [
      { a: R`Die Gewichtskraft ist in zwei Komponenten zerlegt. **Benennen Sie** $F_1$, $F_2$ und $F_3$.`, l: R`$F_1$ Hangabtriebskraft, $F_2$ Normalkomponente, $F_3$ Gewichtskraft`, w: R`$F_2$ steht senkrecht zur Ebene.`, min: 1, bild: ebene },
      { a: R`**Geben Sie** die Hangabtriebskraft auf einer Ebene mit Neigungswinkel $\alpha$ **an**.`, l: R`$F_H=F_G\cdot\sin(\alpha)$`, min: .5 },
      { a: R`Ein Körper ($F_G=40 N$) liegt auf einer Ebene mit $30°$ Neigung. **Berechnen Sie** die Hangabtriebskraft ($\sin(30°)=0,5$).`, l: R`$20 N$`, p: '40*N*sin(grad(30))', min: .5 },
      { a: R`Eine Ebene wird steiler. Wie ändern sich Hangabtriebskraft und Normalkraft?`, l: 'Hangabtriebskraft wird größer, Normalkraft kleiner.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** die Normalkraft auf einer Ebene mit Neigungswinkel $\alpha$ **an**.`, l: R`$F_N=F_G\cdot\cos(\alpha)$`, min: .5 },
      { a: R`Ein Schlitten gleitet reibungsfrei einen Hang mit $30°$ hinab. **Berechnen Sie** die Beschleunigung ($g=10 m/s^2$, $\sin(30°)=0,5$).`, l: R`$5 m/s^2$`, w: R`$a=g\cdot\sin(\alpha)$`, p: '10*m/s**2*sin(grad(30))', min: 1 },
      { a: R`Ein leichter und ein schwerer Wagen rollen reibungsfrei dieselbe Ebene hinab. Welcher ist stärker beschleunigt?`, l: 'keiner, die Beschleunigung ist gleich', w: 'Die Masse kürzt sich.', min: .5 },
      { a: R`Ein Klotz beginnt bei $45°$ Neigung gerade zu rutschen. **Bestimmen Sie** die Haftreibungszahl.`, l: R`$\mu=1$`, w: R`$\mu=\tan(45°)$`, p: 'tan(grad(45))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechnen Sie** die waagerechte Komponente $F_x$ ($\cos(60°)=0,5$).`, l: R`$F_x=5 N$`, w: R`$10 N\cdot\cos(60°)$`, p: '10*N*cos(grad(60))', min: 1,
        bild: { punkte: { A: [0, 0], B: [2, 0], C: [2, 3.464] }, pfeile: ['AB', 'AC'], verdeckt: ['BC'], rechts: ['ABC'], winkel: { BAC: '$60°$' }, texte: { AB: '$F_x$', AC: '$10 N$' } } },
      { a: R`Ein Klotz ruht auf einer schiefen Ebene. Wie groß ist die Summe aller Kräfte auf ihn?`, l: 'null', w: 'Haftreibung und Hangabtrieb sind gleich groß.', min: .5 },
      { a: R`Ein Wagen ($2 kg$) steht reibungsfrei auf einer Ebene mit $30°$. Welche Kraft parallel zur Ebene hält ihn ($g=10 N/kg$, $\sin(30°)=0,5$)?`, l: R`$10 N$ hangaufwärts`, p: '2*kg*10*N/kg*sin(grad(30))', min: 1 },
      { a: R`Eine Lampe hängt in der Mitte eines gespannten Seils. Das Seil wird straffer (flacher). Wie ändert sich die Seilkraft?`, l: 'Sie wird größer.', w: 'Die senkrechten Komponenten müssen das Gewicht tragen.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'impuls', name: 'Impuls und Stöße', saetze: [
    [
      { a: R`Wie ist der Impuls festgelegt? **Geben Sie** die Gleichung **an**.`, l: R`$p=m\cdot v$`, min: .5 },
      { a: R`Ein Ball ($0,5 kg$) fliegt mit $12 m/s$. **Berechnen Sie** den Betrag seines Impulses.`, l: R`$ {6 kg} m/s$`, p: '0.5*kg*12*m/s', min: .5 },
      { a: R`**Formulieren Sie** den Impulserhaltungssatz.`, l: 'In einem abgeschlossenen System bleibt der Gesamtimpuls konstant.', min: 1 },
      { a: R`Ein Wagen ($2 kg$, $3 m/s$) stößt auf einen ruhenden Wagen ($1 kg$) und koppelt an. Wie schnell fahren beide weiter?`, l: R`$2 m/s$`, w: R`$ {6 kg} m/s$ verteilt auf $3 kg$`, p: '2*kg*3*m/s/(2*kg+1*kg)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie hängt die Impulsänderung mit Kraft und Zeit zusammen (konstante Kraft)?`, l: R`$\Delta p=F\cdot\Delta t$`, min: .5 },
      { a: R`Eine Kraft von $50 N$ wirkt $0,2 s$ lang. **Berechnen Sie** die Impulsänderung.`, l: R`$ {10 kg} m/s$`, p: '50*N*0.2*s', min: .5 },
      { a: R`Zwei gleich schwere Wagen fahren gleich schnell aufeinander zu. Wie groß ist der Gesamtimpuls?`, l: 'null', w: 'Die Impulse haben entgegengesetzte Richtung.', min: 1 },
      { a: R`Warum verringert ein Airbag die Kraft auf den Kopf? Verwenden Sie den Impuls.`, l: 'gleiche Impulsänderung in längerer Zeit, also kleinere Kraft', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wodurch unterscheiden sich elastischer und unelastischer Stoß?`, l: 'Nur beim elastischen Stoß bleibt die kinetische Energie insgesamt erhalten.', min: 1 },
      { a: R`Eine Kugel stößt zentral und elastisch auf eine gleich schwere ruhende Kugel. Nach dem Stoß …`, wahl: ['rollen beide mit halber Geschwindigkeit weiter.', 'prallt die erste zurück, die zweite ruht.', 'ruht die erste, die zweite übernimmt ihre Geschwindigkeit.'], l: 'C: erste ruht, zweite übernimmt die Geschwindigkeit', min: 1 },
      { a: R`Welche Größe bleibt bei jedem Stoß im abgeschlossenen System erhalten: Gesamtimpuls oder kinetische Energie?`, l: 'der Gesamtimpuls', min: .5 },
      { a: R`Ein Wagen ($1 kg$, $4 m/s$) koppelt an einen ruhenden Wagen ($3 kg$) an. Welche Geschwindigkeit haben beide danach?`, l: R`$1 m/s$`, w: R`$ {4 kg} m/s$ verteilt auf $4 kg$`, p: '1*kg*4*m/s/(1*kg+3*kg)', min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei Wagen stoßen zusammen. **Berechnen Sie** die fehlende Geschwindigkeit.`, l: R`$2 m/s$`, w: R`$4=1\cdot(-2)+3\cdot v$`, p: '(1*kg*4*m/s-1*kg*(-2)*m/s)/(3*kg)', min: 1.5, afb: 2, bild: { tabelle: [['', '$m$ in kg', '$v$ vorher in m/s', '$v$ nachher in m/s'], ['Wagen 1', '1', '4', '$-2$'], ['Wagen 2', '3', '0', '?']] } },
      { a: R`Eine Person ($50 kg$) steht auf einem Skateboard und wirft einen Ball ($2 kg$) mit $5 m/s$ nach vorn. Wie schnell rollt sie zurück?`, l: R`mit $0,2 m/s$`, w: R`$ {10 kg} m/s$ geteilt durch $50 kg$`, p: '2*kg*5*m/s/(50*kg)', min: 1 },
      { a: R`Levi sagt: „Eine Rakete stößt sich an der Luft ab.“ **Korrigieren Sie**.`, l: 'Sie stößt Gase nach hinten aus und erhält dadurch Impuls nach vorn.', min: 1 },
    ],
  ] },
  { id: 'energie', name: 'Energieerhaltung', saetze: [
    [
      { a: R`**Geben Sie** die Gleichungen für kinetische Energie und Höhenenergie **an**.`, l: R`$E_\text{kin}=\frac{1}{2}\cdot m\cdot v^2$ und $E_\text{pot}=m\cdot g\cdot h$`, min: .5 },
      { a: R`Ein Körper ($2 kg$) bewegt sich mit $3 m/s$. **Berechnen Sie** seine kinetische Energie.`, l: R`$9 J$`, p: '2*kg*(3*m/s)**2/2', min: 1 },
      { a: R`Die Geschwindigkeit eines Autos verdoppelt sich. Wie ändert sich die kinetische Energie?`, l: 'Sie wird viermal so groß.', min: .5 },
      { a: R`Eine Achterbahn startet aus der Ruhe und fährt $20 m$ hinab. Wie schnell ist sie unten (ohne Reibung, $g=10 m/s^2$)?`, l: R`$20 m/s$`, w: R`$v^2=2\cdot g\cdot h=400 m^2/s^2$`, p: 'sqrt(2*10*m/s**2*20*m)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Das Pendel schwingt zwischen A und C. In welchem Punkt ist die kinetische Energie am größten?`, l: 'in B', w: 'Dort ist die Höhenenergie am kleinsten.', min: .5,
        bild: { punkte: { O: [0, 4], A: [-2.5, .878], B: [0, 0], C: [2.5, .878] }, linien: ['OA'], verdeckt: ['OB', 'OC'], dots: 'OABC', namen: { A: 'A', B: 'B', C: 'C' } } },
      { a: R`**Formulieren Sie** den Energieerhaltungssatz der Mechanik.`, l: 'Ohne Reibung bleibt die Summe der mechanischen Energien konstant.', min: 1 },
      { a: R`Eine Feder ($D=200 N/m$) wird um $0,1 m$ gedehnt. **Berechnen Sie** die Spannenergie.`, l: R`$1 J$`, w: R`$\frac{1}{2}\cdot D\cdot s^2$`, p: '200*N/m*(0.1*m)**2/2', min: 1 },
      { a: R`Ein Ball springt nicht mehr auf die Starthöhe zurück. Wo ist die „fehlende“ Energie?`, l: 'Sie wurde in innere Energie von Ball, Boden und Luft umgewandelt.', min: 1, afb: 2 },
    ],
    [
      { a: R`Oben hat ein Wagen $600 J$ Höhenenergie und ruht. Unten hat er $500 J$ kinetische Energie. Wie viel wurde in innere Energie umgewandelt?`, l: R`$100 J$`, p: '600*J-500*J', min: .5 },
      { a: R`Ein Stein fällt aus $45 m$ Höhe. **Berechnen Sie** die Geschwindigkeit am Boden ($g=10 m/s^2$, ohne Luftwiderstand).`, l: R`$30 m/s$`, w: R`$v^2=2\cdot g\cdot h=900 m^2/s^2$`, p: 'sqrt(2*10*m/s**2*45*m)', min: 1 },
      { a: R`Zwei reibungsfreie Rutschen sind gleich hoch, eine steil, eine flach. Unten ist man auf der steilen Rutsche …`, wahl: ['schneller als auf der flachen.', 'gleich schnell wie auf der flachen.', 'langsamer als auf der flachen.'], l: 'B: gleich schnell', w: 'Gleiche Höhe, also gleiche kinetische Energie unten.', min: 1, afb: 2 },
      { a: R`Ein Ball wird mit $10 m/s$ senkrecht hochgeworfen. Wie hoch steigt er ($g=10 m/s^2$)?`, l: R`$5 m$`, w: R`$h=\frac{v^2}{2\cdot g}$`, p: '(10*m/s)**2/(2*10*m/s**2)', min: 1 },
    ],
  ] },
] });
})();

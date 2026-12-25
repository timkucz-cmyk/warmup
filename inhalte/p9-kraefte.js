/* Physik 9 – Kräfte. Datenformat: README.md */
'use strict';
(() => {
// Klotz mit einer Kraft nach links und einer nach rechts, l und r Pfeillängen
const klotz = (l, r, tl, tr) => ({
  punkte: { A: [0, 0], B: [2, 0], C: [2, 1.2], D: [0, 1.2], L: [-l, .6], M: [0, .6], N: [2, .6], R: [2 + r, .6] },
  flaeche: 'ABCD', pfeile: ['ML', 'NR'], texte: { LM: tl, NR: tr }, breit: 8.5, hoch: 2,
});
// Hebel, Drehpunkt D, Arme l und r in Kästchen
const hebel = (l, r, texte) => ({
  punkte: { L: [-l, 0], R: [r, 0], D: [0, 0], U: [-.4, -.8], V: [.4, -.8], F: [-l, -1.7], G: [r, -1.7] },
  linien: ['LR', 'DU', 'DV', 'UV'], pfeile: ['LF', 'RG'], texte, breit: 7.5, hoch: 3,
});
const feder = (linien, y, ey) => ({ graph: { x: [0, 6], y: [0, y], ey, linien, nx: '$s$ in cm', ny: '$F$ in N' } });

WARMUP.thema('p9-kraefte', { unterthemen: [
  { id: 'kraft', name: 'Kraft erkennen, Kraftpfeile', saetze: [
    [
      { a: R`Woran erkennt man, dass eine Kraft auf einen Körper wirkt? **Nenne** zwei Wirkungen.`, l: 'Er wird verformt oder seine Bewegung ändert sich.', min: 1 },
      { a: R`**Gib** Formelzeichen und Einheit der Kraft **an**.`, l: R`$F$, Einheit Newton (N)`, min: .5 },
      { a: R`$1 cm$ Pfeillänge steht für $5 N$. Wie lang ist der Pfeil für $20 N$?`, l: R`$4 cm$`, w: R`$20:5=4$`, p: '20*N/(5*N)*cm', min: .5 },
      { a: R`Ein Ball rollt eine Kurve und bleibt gleich schnell. Wirkt eine Kraft auf ihn? **Begründe**.`, l: 'Ja, denn die Richtung seiner Bewegung ändert sich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche drei Angaben enthält ein Kraftpfeil?`, l: 'Betrag (Länge), Richtung und Angriffspunkt', min: .5 },
      { a: R`Mit welchem Gerät misst man Kräfte?`, l: 'mit dem Kraftmesser (Federkraftmesser)', min: .5 },
      { a: R`Ein Kraftpfeil ist $3 cm$ lang. $1 cm$ steht für $50 N$. Wie groß ist die Kraft?`, l: R`$150 N$`, w: R`$3\cdot 50$`, p: '3*50*N', min: .5 },
      { a: R`Bei welchem Vorgang ändert sich die Bewegung, ohne dass sich ein Körper bleibend verformt?`, wahl: ['Ein Zug bremst vor dem Bahnhof.', 'Knete wird platt gedrückt.', 'Eine Dose wird zerdrückt.'], l: 'A: Ein Zug bremst vor dem Bahnhof.', min: 1 },
    ],
    [
      { a: R`Die Pfeile sind maßstäblich gezeichnet. Wie groß ist die Kraft $F_2$?`, l: R`$F_2=60 N$`, w: 'Der Pfeil ist doppelt so lang.', p: '2*30*N', min: 1, bild: klotz(2.2, 4.4, '$30 N$', '$F_2$') },
      { a: R`„Der Stein hat viel Kraft.“ Warum ist das physikalisch falsch gesagt?`, l: 'Ein Körper hat keine Kraft, Kräfte wirken zwischen Körpern.', min: 1, afb: 2 },
      { a: R`Verformung oder Bewegungsänderung? **Ordne** zu: Bogen spannen, Ball fangen, Fahrrad bremsen.`, l: 'Bogen: Verformung; Ball und Fahrrad: Bewegungsänderung', min: 1 },
      { a: R`**Wandle** $2,5 kN$ in Newton **um**.`, l: R`$2500 N$`, p: '2.5*kN', min: .5 },
    ],
  ] },
  { id: 'gewicht', name: 'Masse und Gewichtskraft', saetze: [
    [
      { a: R`**Gib** die Formel für die Gewichtskraft **an**.`, l: R`$F_G=m\cdot g$`, min: .5 },
      { a: R`**Berechne** die Gewichtskraft auf eine Person mit $60 kg$ ($g=10 N/kg$).`, l: R`$F_G=600 N$`, p: '60*kg*g_', min: .5 },
      { a: R`Auf einen Koffer wirkt die Gewichtskraft $150 N$. **Berechne** seine Masse ($g=10 N/kg$).`, l: R`$m=15 kg$`, w: R`$m=\frac{F_G}{g}$`, p: '150*N/g_', min: 1 },
      { a: R`Eine Astronautin fliegt zum Mond. Was ändert sich: ihre Masse, die Gewichtskraft auf sie oder beides?`, l: 'nur die Gewichtskraft, sie wird kleiner', min: 1 },
    ],
    [
      { a: R`**Gib** die Einheiten von Masse und Gewichtskraft **an**.`, l: 'Masse: Kilogramm (kg); Gewichtskraft: Newton (N)', min: .5 },
      { a: R`**Berechne** die Gewichtskraft auf eine Tafel Schokolade mit $100 g$ ($g=10 N/kg$).`, l: R`$F_G=1 N$`, w: R`$0,1 kg\cdot 10 N/kg$`, p: '100*g*g_', min: 1 },
      { a: R`Ole sagt: „Ich wiege $50$ Newton, denn meine Masse ist $50 kg$.“ **Korrigiere** ($g=10 N/kg$).`, l: R`Die Gewichtskraft ist $500 N$.`, p: '50*kg*g_', min: 1, afb: 2 },
      { a: R`Wohin zeigt der Pfeil der Gewichtskraft auf einen Ball, der gerade nach oben fliegt?`, l: 'nach unten, zum Erdmittelpunkt', min: .5 },
    ],
    [
      { a: R`Auf einem Planeten wirkt auf $2 kg$ die Gewichtskraft $8 N$. **Berechne** den Ortsfaktor $g$.`, l: R`$g=4 N/kg$`, w: R`$g=\frac{F_G}{m}$`, p: '8*N/(2*kg)', min: 1 },
      { a: R`Der Ortsfaktor auf dem Mond ist $1,6 N/kg$. **Berechne** die Gewichtskraft auf einen Körper mit $10 kg$.`, l: R`$F_G=16 N$`, p: '10*kg*1.6*N/kg', min: .5 },
      { a: R`Was gibt der Ortsfaktor $g=10 N/kg$ an?`, l: R`Auf jedes Kilogramm wirkt die Gewichtskraft $10 N$.`, min: 1 },
      { a: R`Mit einer Balkenwaage vergleicht man Massen. Zeigt sie auf dem Mond dasselbe an wie auf der Erde?`, l: 'Ja, die Gewichtskräfte ändern sich auf beiden Seiten gleich.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'hooke', name: 'Hooke’sches Gesetz', saetze: [
    [
      { a: R`**Gib** das Hooke’sche Gesetz als Formel **an**.`, l: R`$F=D\cdot s$`, w: R`$D$ Federkonstante, $s$ Verlängerung`, min: .5 },
      { a: R`Eine Feder hat $D=2 N/cm$. Welche Kraft dehnt sie um $5 cm$?`, l: R`$F=10 N$`, p: '2*N/cm*5*cm', min: .5 },
      { a: R`Eine Feder wird durch $12 N$ um $4 cm$ länger. **Berechne** die Federkonstante.`, l: R`$D=3 N/cm$`, w: R`$D=\frac{F}{s}$`, p: '12*N/(4*cm)', min: 1 },
      { a: R`Die Kraft auf eine Feder wird verdreifacht. Was geschieht mit der Verlängerung?`, l: 'Sie verdreifacht sich.', w: R`$F$ und $s$ sind proportional.`, min: .5 },
    ],
    [
      { a: R`**Bestimme** die Federkonstante aus dem Diagramm.`, l: R`$D=2 N/cm$`, w: R`z. B. $8 N:4 cm$`, p: '8*N/(4*cm)', min: 1, bild: feder([[[0, 0], [6, 12]]], 12, 2) },
      { a: R`Welche Einheit kann eine Federkonstante haben?`, wahl: [R`$\text{N}\cdot \text{m}$`, R`$N/m$`, R`$\frac{\text{m}}{\text{N}}$`], l: R`B: $N/m$`, w: R`$D=\frac{F}{s}$`, min: .5 },
      { a: R`Eine Feder mit $D=5 N/cm$ wird mit $20 N$ gezogen. **Berechne** die Verlängerung.`, l: R`$s=4 cm$`, w: R`$s=\frac{F}{D}$`, p: '20*N/(5*N/cm)', min: 1 },
      { a: R`Eine Feder ist unbelastet $10 cm$ lang, belastet $13 cm$. Jan setzt $s=13 cm$ ein. **Korrigiere**.`, l: R`$s=3 cm$, denn $s$ ist nur die Verlängerung.`, p: '(13-10)*cm', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche der Federn ist härter, $A$ oder $B$?`, l: R`Feder $A$`, w: R`Gleiche Verlängerung braucht mehr Kraft.`, min: 1, bild: { graph: { x: [0, 6], y: [0, 6], linien: [[[0, 0], [3, 6]], [[0, 0], [6, 3]]], punkte: { A: [2, 4], B: [4, 2] }, nx: '$s$ in cm', ny: '$F$ in N' } } },
      { a: R`Was bedeutet eine große Federkonstante?`, l: 'Die Feder ist hart, sie lässt sich schwer dehnen.', min: .5 },
      { a: R`Eine Feder dehnt sich bei $6 N$ um $2 cm$. Um wie viel dehnt sie sich bei $15 N$?`, l: R`$5 cm$`, w: R`$D=3 N/cm$`, p: '15*N/(6*N/(2*cm))', min: 1 },
      { a: R`Eine Feder wird stark überdehnt und bleibt danach länger. Gilt dabei das Hooke’sche Gesetz?`, l: 'Nein, es gilt nur, solange sich die Feder elastisch verformt.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Werte passen zum Hooke’schen Gesetz: die von Feder 1 oder von Feder 2?`, l: 'Feder 1', w: R`$F:s$ ist immer $2 N/cm$.`, min: 1,
        bild: { tabelle: [['$s$ in cm', '1', '2', '4'], ['Feder 1: $F$ in N', '2', '4', '8'], ['Feder 2: $F$ in N', '2', '5', '9']] } },
      { a: R`Was wird bei der Formel $F=D\cdot s$ mit $s$ bezeichnet?`, l: 'die Verlängerung (oder Stauchung) der Feder', min: .5 },
      { a: R`**Wandle um:** $3 N/cm$ in $N/m$.`, l: R`$300 N/m$`, w: R`$1 m=100 cm$`, p: '3*N/cm', min: 1 },
      { a: R`Wie sieht der Graph von $F$ über $s$ bei einer Feder aus, für die das Hooke’sche Gesetz gilt?`, l: 'eine Gerade durch den Ursprung', min: .5 },
    ],
  ] },
  { id: 'gleichgewicht', name: 'Kräfte addieren, Gleichgewicht', saetze: [
    [
      { a: R`**Bestimme** Betrag und Richtung der resultierenden Kraft.`, l: R`$20 N$ nach rechts`, w: R`$50 N-30 N$`, p: '50*N-30*N', min: 1, bild: klotz(2.4, 4, '$30 N$', '$50 N$') },
      { a: R`Wann sind zwei Kräfte auf einen Körper im Gleichgewicht?`, l: 'Sie sind gleich groß und entgegengesetzt gerichtet.', w: 'auf derselben Wirkungslinie', min: 1 },
      { a: R`Zwei Personen schieben ein Auto in dieselbe Richtung, mit $200 N$ und $250 N$. Wie groß ist die Gesamtkraft?`, l: R`$450 N$`, p: '200*N+250*N', min: .5 },
      { a: R`Ein Buch mit der Gewichtskraft $8 N$ liegt auf dem Tisch. Welche Kraft übt der Tisch auf das Buch aus?`, l: R`$8 N$ nach oben`, w: 'Kräftegleichgewicht', p: '8*N', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie heißt die eine Kraft, die mehrere Kräfte zusammen ersetzt?`, l: 'resultierende Kraft (Resultierende)', min: .5 },
      { a: R`Beim Tauziehen zieht Team A mit $900 N$ nach links, Team B mit $850 N$ nach rechts. **Gib** die resultierende Kraft **an**.`, l: R`$50 N$ nach links`, p: '900*N-850*N', min: 1 },
      { a: R`Welche Figur zeichnet man, um zwei schräg zueinander wirkende Kräfte zu addieren?`, l: 'ein Kräfteparallelogramm', w: 'Die Diagonale ist die Resultierende.', min: .5 },
      { a: R`Zwei Kräfte, $3 N$ und $4 N$, wirken orthogonal zueinander. Welcher Betrag der Resultierenden ist möglich?`, wahl: [R`$7 N$`, R`$1 N$`, R`$5 N$`], l: R`C: $5 N$`, w: R`$7 N$ nur bei gleicher, $1 N$ bei entgegengesetzter Richtung`, p: 'sqrt((3*N)**2+(4*N)**2)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Der Klotz soll in Ruhe bleiben. Welche Kraft muss zusätzlich wirken?`, l: R`$15 N$ nach links`, w: R`$40 N-25 N$`, p: '40*N-25*N', min: 1, bild: klotz(2.5, 4, '$25 N$', '$40 N$') },
      { a: R`Eine Lampe hängt ruhig an einem Kabel. Welche zwei Kräfte wirken auf die Lampe?`, l: 'Gewichtskraft nach unten, Kraft des Kabels nach oben', min: 1 },
      { a: R`Mila drückt mit $100 N$ gegen eine Wand. Welche Kraft übt die Wand auf Mila aus?`, l: R`$100 N$ in die Gegenrichtung`, w: 'Wechselwirkungsprinzip', p: '100*N', min: .5 },
      { a: R`Actio und reactio sind gleich groß und entgegengesetzt. Warum heben sie sich nicht auf?`, l: 'Sie greifen an zwei verschiedenen Körpern an.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'hebel', name: 'Hebelgesetz', saetze: [
    [
      { a: R`**Gib** das Hebelgesetz als Formel **an**.`, l: R`$F_1\cdot a_1=F_2\cdot a_2$`, w: R`$a$: Kraftarm (Abstand zum Drehpunkt)`, min: .5 },
      { a: R`Der Hebel ist im Gleichgewicht. **Berechne** $F_2$.`, l: R`$F_2=20 N$`, w: R`$30 N\cdot 40 cm=F_2\cdot 60 cm$`, p: '30*N*40*cm/(60*cm)', min: 1, bild: hebel(2, 3, { LD: '$40 cm$', DR: '$60 cm$', LF: '$30 N$', RG: '$F_2$' }) },
      { a: R`Eine Türklinke sitzt weit weg von den Scharnieren. Warum?`, l: 'Der Hebelarm ist lang, man braucht weniger Kraft.', min: 1 },
      { a: R`Ein Hebel hat links den doppelten Kraftarm wie rechts. Wie groß muss die Kraft links im Vergleich zu rechts sein?`, l: 'halb so groß', min: 1, afb: 2 },
    ],
    [
      { a: R`Von welchem Punkt aus misst man die Länge eines Kraftarms?`, l: 'vom Drehpunkt aus', min: .5 },
      { a: R`**Berechne** den Kraftarm $a$ im Gleichgewicht.`, l: R`$a=30 cm$`, w: R`$60 N\cdot 10 cm=20 N\cdot a$`, p: '60*N*10*cm/(20*N)', min: 1, bild: hebel(1.3, 3.9, { LD: '$10 cm$', DR: '$a$', LF: '$60 N$', RG: '$20 N$' }) },
      { a: R`Eine Kraft von $50 N$ wirkt orthogonal an einem $0,4 m$ langen Kraftarm. **Berechne** das Drehmoment.`, l: R`$M=20 Nm$`, w: R`$M=F\cdot a$`, p: '50*N*0.4*m', min: 1 },
      { a: R`**Nenne** zwei Werkzeuge, die als Hebel wirken.`, l: 'z. B. Zange, Schere, Schraubenschlüssel, Brecheisen', min: .5 },
    ],
    [
      { a: R`Links zieht $4 N$ im Abstand $30 cm$, rechts $6 N$ im Abstand $20 cm$. Ist der Hebel im Gleichgewicht?`, l: 'Ja, beide Drehmomente sind gleich groß.', w: R`$4\cdot 30=6\cdot 20$`, p: '4*30==6*20', min: 1 },
      { a: R`Ein Kind mit $30 kg$ sitzt $2 m$ vom Drehpunkt einer Wippe. In welchem Abstand sitzt ein Kind mit $40 kg$ im Gleichgewicht?`, l: R`$1,5 m$`, w: R`$30\cdot 2=40\cdot 1,5$`, p: '30*kg*2*m/(40*kg)', min: 1 },
      { a: R`Wo legt man einen Ast in die Astschere, damit man möglichst wenig Kraft braucht?`, l: 'nah am Drehpunkt', w: 'Der Lastarm ist dann kurz.', min: .5 },
      { a: R`Jana sagt: „Mit einem langen Hebel spare ich Kraft und auch Weg.“ Hat Jana recht?`, l: 'Nein, weniger Kraft bedeutet einen längeren Weg.', w: 'Goldene Regel der Mechanik', min: 1, afb: 2 },
    ],
  ] },
] });
})();

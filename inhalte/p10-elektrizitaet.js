/* Physik 10 – Strom und Spannung. Datenformat: README.md */
'use strict';
(() => {
const reihe = (quelle, ...reihe) => ({ schaltung: { quelle, reihe } });
const parallel = (quelle, ...parallel) => ({ schaltung: { quelle, parallel } });
const kennlinie = (geraden, x, ex, y, ey, punkte) => ({ graph: { x: [0, x], y: [0, y], ex, ey, geraden, punkte, nx: '$U$ in V', ny: '$I$ in A' } });

WARMUP.thema('p10-elektrizitaet', { unterthemen: [
  { id: 'ladung', name: 'Elektrische Ladung', saetze: [
    [
      { a: R`**Nenne** die beiden Arten elektrischer Ladung.`, l: 'positive und negative Ladung', min: .5 },
      { a: R`**Ergänze:** Gleichnamige Ladungen …, ungleichnamige Ladungen …`, l: R`… stoßen sich ab, … ziehen sich an.`, min: .5 },
      { a: R`**Gib** Formelzeichen und Einheit der elektrischen Ladung **an**.`, l: R`Formelzeichen $Q$, Einheit Coulomb (C)`, min: .5 },
      { a: R`Ein Luftballon wird am Pullover gerieben und ist danach negativ geladen. Was ist mit den Elektronen passiert?`, l: R`Elektronen sind vom Pullover auf den Ballon übergegangen.`, w: 'Der Pullover ist danach positiv geladen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Teilchen im Atom trägt negative Ladung, welches positive?`, l: 'negativ: Elektron, positiv: Proton', min: .5 },
      { a: R`Ein Körper hat mehr Elektronen als Protonen. Wie ist er geladen?`, l: 'negativ', w: 'Elektronenüberschuss', min: .5 },
      { a: R`Ein neutraler Körper gibt Elektronen ab. Ben sagt: „Dann ist er negativ geladen.“ **Korrigiere**.`, l: R`Er ist positiv geladen, weil ihm Elektronen fehlen.`, min: 1 },
      { a: R`Eine Kugel trägt $+5 nC$, eine zweite $-3 nC$. Sie berühren sich. Wie groß ist die Gesamtladung danach?`, l: R`$2 nC$`, w: R`$5 nC-3 nC$; Ladung bleibt erhalten`, p: '5*nC-3*nC', min: 1, afb: 2 },
    ],
    [
      { a: R`Wozu dient ein Elektroskop?`, l: 'Es weist elektrische Ladung nach.', min: .5 },
      { a: R`Warum schlägt der Zeiger eines Elektroskops aus, wenn man es auflädt?`, l: R`Stab und Zeiger sind gleichnamig geladen und stoßen sich ab.`, min: 1 },
      { a: R`Zwei geladene Kugeln stoßen sich ab. Was weißt du über ihre Ladungen?`, wahl: ['Beide sind positiv.', 'Sie sind gleichnamig.', 'Eine ist positiv, eine negativ.'], l: 'B: Sie sind gleichnamig.', w: 'beide positiv oder beide negativ', min: 1 },
      { a: R`**Wandle** $0,002 C$ in Millicoulomb **um**.`, l: R`$2 mC$`, p: '0.002*A*s', min: .5 },
    ],
  ] },
  { id: 'strom', name: 'Stromstärke', saetze: [
    [
      { a: R`Was gibt die elektrische Stromstärke an?`, l: R`wie viel Ladung pro Zeit durch einen Leiterquerschnitt fließt`, min: .5 },
      { a: R`**Gib** Formelzeichen und Einheit der Stromstärke **an**.`, l: R`Formelzeichen $I$, Einheit Ampere (A)`, min: .5 },
      { a: R`In $5 s$ fließt die Ladung $10 C$ durch einen Draht. **Berechne** die Stromstärke.`, l: R`$I=2 A$`, w: R`$I=\frac{Q}{t}$`, p: '10*A*s/(5*s)', min: 1 },
      { a: R`**Wandle** $250 mA$ in Ampere **um**.`, l: R`$0,25 A$`, p: '250*mA', min: .5 },
    ],
    [
      { a: R`**Gib** die Gleichung **an**, mit der man die Stromstärke aus Ladung und Zeit berechnet.`, l: R`$I=\frac{Q}{t}$`, min: .5 },
      { a: R`Durch eine Lampe fließen $0,5 A$. Wie viel Ladung fließt in $20 s$?`, l: R`$Q=10 C$`, w: R`$Q=I\cdot t$`, p: '0.5*A*20*s', min: 1 },
      { a: R`Welche Teilchen bewegen sich im Metalldraht, wenn Strom fließt?`, l: 'Elektronen', min: .5 },
      { a: R`Lena sagt: „Hinter der Lampe ist die Stromstärke kleiner, weil die Lampe Strom verbraucht.“ **Korrigiere**.`, l: R`Die Stromstärke ist vor und hinter der Lampe gleich.`, w: 'Umgewandelt wird Energie, nicht Ladung.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Stromstärke **ab** und **gib** sie in Milliampere **an**.`, l: R`$400 mA$`, w: R`$0,4 A=400 mA$`, p: '0.4*A', min: .5, bild: reihe('6 V', 'L:', 'A:0,4 A') },
      { a: R`Wie wird ein Amperemeter geschaltet, in Reihe oder parallel?`, l: 'in Reihe', w: 'Der ganze Strom muss hindurchfließen.', min: .5 },
      { a: R`Ein Akku kann die Ladung $6$ Ah abgeben. Wie lange kann ein Strom von $2 A$ fließen?`, l: R`$3 h$`, w: R`$t=\frac{Q}{I}$`, p: '6*A*h/(2*A)', min: 1 },
      { a: R`In doppelter Zeit fließt die doppelte Ladung. Wie ändert sich die Stromstärke?`, l: 'gar nicht', w: R`$\frac{2Q}{2t}=\frac{Q}{t}$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'spannung', name: 'Spannung', saetze: [
    [
      { a: R`**Gib** Formelzeichen und Einheit der elektrischen Spannung **an**.`, l: R`Formelzeichen $U$, Einheit Volt (V)`, min: .5 },
      { a: R`Was gibt die Spannung an?`, l: R`die übertragene Energie pro Ladung`, w: R`$U=\frac{E}{Q}$`, min: .5 },
      { a: R`Welche Spannung haben eine Haushaltssteckdose und eine Mignonzelle (AA) etwa?`, l: R`$230 V$ und $1,5 V$`, min: .5 },
      { a: R`Tarek sagt: „Durch die Lampe fließt eine Spannung von 6 Volt.“ **Korrigiere**.`, l: R`An der Lampe liegt eine Spannung an. Fließen kann nur Strom.`, min: 1 },
    ],
    [
      { a: R`Wie wird ein Voltmeter geschaltet, um die Spannung an einer Lampe zu messen?`, l: 'parallel zur Lampe', min: .5 },
      { a: R`Bei der Ladung $2 C$ wird die Energie $24 J$ übertragen. **Berechne** die Spannung.`, l: R`$U=12 V$`, w: R`$U=\frac{E}{Q}$`, p: '24*J/(2*A*s)', min: 1 },
      { a: R`**Wandle** $1,5 kV$ in Volt **um**.`, l: R`$1500 V$`, p: '1.5*kV', min: .5 },
      { a: R`Eine Batterie liegt auf dem Tisch und ist nicht angeschlossen. Gibt es eine Spannung? Fließt ein Strom?`, l: R`Spannung ja, Strom nein`, w: 'Der Stromkreis ist nicht geschlossen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Drei Zellen mit je $1,5 V$ sind gleich gepolt in Reihe geschaltet. Welche Spannung liefern sie?`, l: R`$4,5 V$`, p: '3*1.5*V', min: .5 },
      { a: R`Welche Größe entspricht der Spannung im Wassermodell des Stromkreises?`, wahl: ['der Höhenunterschied', 'die Wassermenge pro Zeit', 'die Rohrlänge'], l: 'A: der Höhenunterschied', w: 'Er treibt das Wasser an.', min: 1 },
      { a: R`An einem Gerät liegen $5 V$ an. Welche Energie wird bei der Ladung $3 C$ übertragen?`, l: R`$15 J$`, w: R`$E=U\cdot Q$`, p: '5*V*3*A*s', min: 1 },
      { a: R`Welches Messgerät misst die Spannung?`, l: 'Voltmeter', w: 'oder ein Multimeter im Spannungsbereich', min: .5 },
    ],
  ] },
  { id: 'widerstand', name: 'Widerstand, Ohm’sches Gesetz', saetze: [
    [
      { a: R`**Gib** die Gleichung **an**, mit der der elektrische Widerstand festgelegt ist.`, l: R`$R=\frac{U}{I}$`, min: .5 },
      { a: R`An einem Widerstand liegen $12 V$ an, es fließen $2 A$. **Berechne** $R$.`, l: R`$R=6 Ω$`, p: '12*V/(2*A)', min: .5 },
      { a: R`Welche Stromstärke fließt bei $10 V$ durch einen Widerstand von $50 Ω$?`, l: R`$I=0,2 A$`, w: R`$I=\frac{U}{R}$`, p: '10*V/(50*Ohm)', min: 1 },
      { a: R`**Ergänze** das Ohm’sche Gesetz: Ist der Widerstand konstant, dann sind $U$ und $I$ …`, l: R`… proportional zueinander.`, min: 1 },
    ],
    [
      { a: R`**Bestimme** den Widerstand aus der Kennlinie.`, l: R`$R=20 Ω$`, w: R`z. B. $\frac{8 V}{0,4 A}$`, p: '8*V/(0.4*A)', min: 1, bild: kennlinie([[.05, 0]], 10, 2, .5, .1, { P: [8, .4] }) },
      { a: R`**Gib** Formelzeichen und Einheit des elektrischen Widerstands **an**.`, l: R`Formelzeichen $R$, Einheit Ohm ($\Omega$)`, min: .5 },
      { a: R`Durch einen Widerstand von $30 Ω$ fließen $0,3 A$. Welche Spannung liegt an?`, l: R`$U=9 V$`, w: R`$U=R\cdot I$`, p: '30*Ohm*0.3*A', min: 1 },
      { a: R`Die Spannung an einem konstanten Widerstand wird verdreifacht. Wie ändert sich die Stromstärke?`, l: 'Sie verdreifacht sich.', w: R`$I$ ist proportional zu $U$.`, min: .5 },
    ],
    [
      { a: R`Welcher Widerstand ist größer? **Begründe** mit dem Diagramm.`, l: R`B: Bei gleicher Spannung fließt weniger Strom.`, min: 1, afb: 2,
        bild: { graph: { x: [0, 10], y: [0, .5], ex: 2, ey: .1, linien: [[[0, 0], [8, .4]], [[0, 0], [8, .2]]], punkte: { A: [8, .4], B: [8, .2] }, nx: '$U$ in V', ny: '$I$ in A' } } },
      { a: R`**Wandle** $4,7 kΩ$ in Ohm **um**.`, l: R`$4700 Ω$`, p: '4.7*kOhm', min: .5 },
      { a: R`**Berechne** $R$ für $U=6 V$ und $I=20 mA$.`, l: R`$R=300 Ω$`, w: R`$20 mA=0,02 A$`, p: '6*V/(20*mA)', min: 1 },
      { a: R`Der Widerstand wird bei gleicher Spannung verdoppelt. Wie ändert sich die Stromstärke?`, l: 'Sie halbiert sich.', min: .5 },
    ],
    [
      { a: R`Wovon hängt der Widerstand eines Drahtes ab? **Nenne** zwei Größen.`, l: R`z. B. Länge, Querschnitt, Material, Temperatur`, min: .5 },
      { a: R`Ein Draht wird durch einen doppelt so langen aus gleichem Material und mit gleichem Querschnitt ersetzt. Wie ändert sich $R$?`, l: 'Der Widerstand verdoppelt sich.', min: .5 },
      { a: R`Die Kennlinie einer Glühlampe wird mit steigender Spannung flacher ($I$ über $U$). Wie ändert sich ihr Widerstand?`, l: 'Er wird größer.', w: 'Der Draht wird heiß.', min: 1, afb: 2 },
      { a: R`Gilt das Ohm’sche Gesetz für dieses Bauteil? **Prüfe** mit den Messwerten.`, l: R`Ja, $\frac{U}{I}$ ist immer $20 Ω$.`, p: '2/0.1==4/0.2==6/0.3', min: 1, bild: { tabelle: [['$U$ in V', '2', '4', '6'], ['$I$ in A', '$0,1$', '$0,2$', '$0,3$']] } },
    ],
  ] },
  { id: 'reihe', name: 'Reihenschaltung', saetze: [
    [
      { a: R`Was gilt in einer Reihenschaltung für die Stromstärke?`, l: 'Sie ist überall gleich.', min: .5 },
      { a: R`**Berechne** den Gesamtwiderstand.`, l: R`$R=50 Ω$`, w: R`$20 Ω+30 Ω$`, p: '20*Ohm+30*Ohm', min: .5, bild: reihe('10 V', 'R:20 Ω', 'R:30 Ω') },
      { a: R`Zwei Widerstände liegen in Reihe an $12 V$. An einem liegen $5 V$ an. Welche Spannung liegt am anderen an?`, l: R`$7 V$`, w: R`$12 V-5 V$`, p: '12*V-5*V', min: .5 },
      { a: R`Zwei Lampen sind in Reihe geschaltet. Eine wird herausgedreht. Was passiert mit der anderen?`, l: 'Sie geht aus, der Stromkreis ist unterbrochen.', min: .5 },
    ],
    [
      { a: R`**Berechne** die Stromstärke.`, l: R`$I=0,3 A$`, w: R`$R=40 Ω$`, p: '12*V/(10*Ohm+30*Ohm)', min: 1.5, afb: 2, bild: reihe('12 V', 'R:10 Ω', 'R:30 Ω') },
      { a: R`**Ergänze** für die Reihenschaltung: Der Gesamtwiderstand ist die … der einzelnen Widerstände.`, l: '… Summe …', min: .5 },
      { a: R`Drei gleiche Lampen liegen in Reihe an $9 V$. Welche Spannung liegt an jeder Lampe an?`, l: R`$3 V$`, p: '9*V/3', min: .5 },
    ],
    [
      { a: R`$R_1=10 Ω$ und $R_2=40 Ω$ liegen in Reihe. An welchem Widerstand liegt die größere Spannung an?`, l: R`an $R_2$`, w: R`gleiches $I$, also größeres $U=R\cdot I$ beim größeren $R$`, min: 1, afb: 2, bild: reihe('10 V', 'R:$R_1$', 'R:$R_2$') },
      { a: R`Drei Widerstände mit $15 Ω$, $25 Ω$ und $60 Ω$ sind in Reihe geschaltet. **Berechne** den Gesamtwiderstand.`, l: R`$100 Ω$`, p: '15*Ohm+25*Ohm+60*Ohm', min: .5 },
      { a: R`Zu einer Lampe wird eine zweite in Reihe geschaltet. Die Spannung der Quelle bleibt gleich. Wie ändert sich die Stromstärke?`, l: 'Sie wird kleiner, weil der Gesamtwiderstand größer wird.', min: 1 },
      { a: R`Durch eine Reihenschaltung aus $R_1=20 Ω$ und $R_2$ fließen $0,2 A$. Welche Spannung liegt an $R_1$ an?`, l: R`$4 V$`, w: R`$U_1=R_1\cdot I$`, p: '20*Ohm*0.2*A', min: 1 },
    ],
    [
      { a: R`**Bestimme** $R_2$, wenn der Gesamtwiderstand $80 Ω$ beträgt.`, l: R`$R_2=55 Ω$`, w: R`$80 Ω-25 Ω$`, p: '80*Ohm-25*Ohm', min: .5, bild: reihe('8 V', 'R:25 Ω', 'R:$R_2$') },
      { a: R`Was gilt in einer Reihenschaltung für die Spannungen?`, l: 'Die Teilspannungen ergeben zusammen die Gesamtspannung.', min: .5 },
      { a: R`Mila addiert in einer Reihenschaltung zweier Lampen die Stromstärken: $0,2 A+0,2 A=0,4 A$. **Korrigiere**.`, l: R`Die Stromstärke ist überall gleich, also $0,2 A$.`, min: 1 },
      { a: R`Für eine Lichterkette mit $240 V$ werden gleiche Lampen für je $12 V$ in Reihe geschaltet. Wie viele braucht man?`, l: R`$20$ Lampen`, p: '240/12', min: 1 },
    ],
  ] },
  { id: 'parallel', name: 'Parallelschaltung', saetze: [
    [
      { a: R`Was gilt in einer Parallelschaltung für die Spannungen an den Zweigen?`, l: 'An allen Zweigen liegt die gleiche Spannung an.', min: .5 },
      { a: R`**Berechne** die Gesamtstromstärke.`, l: R`$I=0,5 A$`, w: R`$0,2 A+0,3 A$`, p: '0.2*A+0.3*A', min: .5, bild: parallel('6 V', 'A:0,2 A', 'A:0,3 A') },
      { a: R`Zwei Widerstände von je $20 Ω$ sind parallel geschaltet. Wie groß ist der Gesamtwiderstand?`, l: R`$10 Ω$`, w: 'zwei gleiche: halber Widerstand', p: '1/(1/(20*Ohm)+1/(20*Ohm))', min: 1 },
      { a: R`Warum sind die Geräte im Haushalt parallel geschaltet? **Nenne** einen Grund.`, l: R`z. B. alle erhalten $230 V$ und lassen sich einzeln schalten`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Stromstärke durch $R_1=30 Ω$.`, l: R`$I_1=0,4 A$`, w: R`An $R_1$ liegen $12 V$ an.`, p: '12*V/(30*Ohm)', min: 1, bild: parallel('12 V', 'R:$R_1$', 'R:$R_2$') },
      { a: R`**Gib** die Gleichung für den Gesamtwiderstand $R$ zweier paralleler Widerstände $R_1$ und $R_2$ **an**.`, l: R`$\frac{1}{R}=\frac{1}{R_1}+\frac{1}{R_2}$`, min: .5 },
      { a: R`Zwei Lampen sind parallel geschaltet. Eine wird herausgedreht. Was passiert mit der anderen?`, l: 'Sie leuchtet unverändert weiter.', min: .5 },
      { a: R`Zu einem Widerstand wird ein zweiter parallel geschaltet. Wird der Gesamtwiderstand größer oder kleiner?`, l: 'kleiner', w: 'Es gibt einen zusätzlichen Weg für den Strom.', min: 1, afb: 2 },
    ],
    [
      { a: R`Widerstände von $30 Ω$ und $60 Ω$ sind parallel geschaltet. **Berechne** den Gesamtwiderstand.`, l: R`$R=20 Ω$`, w: R`$\frac{2}{60}+\frac{1}{60}=\frac{1}{20}$`, p: '1/(1/(30*Ohm)+1/(60*Ohm))', min: 1.5 },
      { a: R`Durch welchen von zwei parallelen Widerständen fließt der größere Strom, durch $10 Ω$ oder durch $50 Ω$?`, l: R`durch $10 Ω$`, w: 'gleiche Spannung, kleinerer Widerstand', p: '10*Ohm', min: .5 },
      { a: R`Emre sagt: „Je mehr Geräte an der Steckdosenleiste hängen, desto kleiner ist der Strom in der Zuleitung.“ **Korrigiere**.`, l: R`Der Strom wird größer, denn die Teilströme addieren sich.`, min: 1, afb: 2 },
      { a: R`Drei gleiche Lampen sind parallel geschaltet, durch jede fließen $0,2 A$. Wie groß ist der Gesamtstrom?`, l: R`$0,6 A$`, p: '3*0.2*A', min: .5 },
    ],
  ] },
  { id: 'kirchhoff', name: 'Knoten- und Maschenregel', saetze: [
    [
      { a: R`**Ergänze** die Knotenregel: An jedem Knoten ist die Summe der zufließenden Ströme …`, l: '… gleich der Summe der abfließenden Ströme.', min: .5 },
      { a: R`In einen Knoten fließen $3 A$ hinein. Durch einen von zwei Zweigen fließen $1,2 A$ ab. Wie groß ist der zweite Teilstrom?`, l: R`$1,8 A$`, w: R`$3 A-1,2 A$`, p: '3*A-1.2*A', min: 1 },
      { a: R`Eine Masche enthält eine Quelle mit $9 V$ und zwei Lampen. An einer liegen $4 V$ an. Welche Spannung liegt an der anderen an?`, l: R`$5 V$`, p: '9*V-4*V', min: 1 },
      { a: R`Welche Größe bleibt nach der Knotenregel erhalten: Ladung oder Spannung?`, l: 'Ladung', w: 'Im Knoten sammelt sich keine Ladung.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** $I_1$.`, l: R`$I_1=0,5 A$`, w: R`$0,8 A-0,3 A$`, p: '0.8*A-0.3*A', min: .5,
        bild: { punkte: { A: [0, 0], K: [3, 0], B: [6, 1.6], C: [6, -1.6] }, pfeile: ['AK', 'KB', 'KC'], dots: 'K', texte: { AK: '0,8 A', KB: '$I_1$', 'KC<': '0,3 A' } } },
      { a: R`Was ist ein Knoten in einem Stromkreis?`, l: 'eine Stelle, an der sich der Strom verzweigt oder vereinigt', min: .5 },
      { a: R`**Formuliere** die Maschenregel in einem Satz.`, l: R`In einer Masche ist die Quellenspannung gleich der Summe der Teilspannungen.`, min: 1 },
      { a: R`In einer Masche mit einer $12 V$-Quelle misst Jana an den drei Lampen $5 V$, $4 V$ und $2 V$. Kann das stimmen?`, l: R`Nein, die Summe ist $11 V$ statt $12 V$.`, p: '5+4+2==12', min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei Ströme von $0,4 A$ und $0,7 A$ fließen in einen Knoten, nur ein Leiter führt heraus. **Berechne** die Stromstärke dort.`, l: R`$1,1 A$`, p: '0.4*A+0.7*A', min: .5 },
      { a: R`Welche Regel braucht man für eine unverzweigte Reihenschaltung, um die Teilspannungen zu berechnen?`, l: 'die Maschenregel', min: .5 },
      { a: R`Eine LED braucht $2 V$ und $20 mA$. Sie liegt mit einem Vorwiderstand an $5 V$. **Berechne** den Vorwiderstand.`, l: R`$150 Ω$`, w: R`$\frac{5 V-2 V}{0,02 A}$`, p: '(5*V-2*V)/(20*mA)', min: 1.5, afb: 2 },
      { a: R`Ein Strom teilt sich auf drei gleiche Zweige auf. Zusammen fließen $1,5 A$. Wie groß ist jeder Teilstrom?`, l: R`$0,5 A$`, p: '1.5*A/3', min: .5 },
    ],
  ] },
] });
})();

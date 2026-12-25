/* Mathe 9 – Wahrscheinlichkeit. Datenformat: README.md */
'use strict';
WARMUP.thema('m9-wahrscheinlichkeit', { unterthemen: [
  { id: 'ereignis', name: 'Ergebnis und Ereignis', saetze: [
    [
      { a: R`Ein Würfel wird geworfen. **Gib** die Ergebnismenge $S$ **an**.`, l: R`$S=\{1;2;3;4;5;6\}$`, min: .5 },
      { a: R`Ein Würfel wird geworfen. **Gib** das Ereignis „Primzahl“ als Menge **an**.`, l: R`$\{2;3;5\}$`, w: R`$1$ ist keine Primzahl.`, min: 1 },
      { a: R`Eine Münze wird zweimal geworfen, die Reihenfolge zählt. Wie viele Ergebnisse gibt es?`, l: R`$4$`, w: 'KK, KZ, ZK, ZZ', p: '2*2', min: 1 },
      { a: R`Was ist der Unterschied zwischen einem Ergebnis und einem Ereignis?`, l: 'Ergebnis: ein einzelner Ausgang; Ereignis: Menge von Ergebnissen', min: 1 },
    ],
    [
      { a: R`Aus den Buchstaben des Wortes ANANAS wird einer gezogen und notiert. **Gib** die Ergebnismenge **an**.`, l: R`$S=\{A;N;S\}$`, w: 'Jeder Buchstabe steht nur einmal in der Menge.', min: 1 },
      { a: R`Wie heißt ein Ereignis, das nie eintreten kann?`, l: 'unmögliches Ereignis', w: R`Wahrscheinlichkeit $0$`, min: .5 },
      { a: R`Ein Würfel wird geworfen. **Beschreibe** das Ereignis $\{3;6\}$ in Worten.`, l: 'Die Augenzahl ist durch 3 teilbar.', min: .5 },
      { a: R`Zwei Würfel werden geworfen, notiert wird die Augensumme. Emre sagt: „$S$ hat 12 Ergebnisse.“ **Korrigiere**.`, l: R`$S$ hat $11$ Ergebnisse: $2$ bis $12$.`, w: R`Die Summe $1$ ist nicht möglich.`, p: '6+6-(1+1)+1', min: 1, afb: 2 },
    ],
    [
      { a: R`Karten mit den Zahlen 1 bis 10, eine wird gezogen. **Gib** das Ereignis „größer als 7“ als Menge **an**.`, l: R`$\{8;9;10\}$`, min: .5 },
      { a: R`**Gib** die Wahrscheinlichkeit eines sicheren Ereignisses **an**.`, l: R`$1$ (oder $100 %$)`, min: .5 },
      { a: R`Ein Würfel wird geworfen. Welches Ereignis ist sicher?`, wahl: [R`Augenzahl kleiner als $6$`, R`Augenzahl größer als $0$`, R`Augenzahl gerade oder $1$`], l: R`B: Augenzahl größer als $0$`, min: 1 },
      { a: R`Eine Münze und ein Würfel werden geworfen. Wie viele Ergebnisse gibt es?`, l: R`$12$`, w: R`$2\cdot 6$`, p: '2*6', min: 1 },
    ],
  ] },
  { id: 'laplace', name: 'Laplace-Wahrscheinlichkeit', saetze: [
    [
      { a: R`**Ergänze** die Laplace-Regel: $P(E)=\ldots$`, l: 'Anzahl der günstigen durch Anzahl aller möglichen Ergebnisse', min: .5 },
      { a: R`In einem Beutel sind 3 rote, 5 blaue und 2 gelbe Kugeln. **Berechne** $P(\text{blau})$.`, l: R`$\frac{5}{10}=\frac{1}{2}$`, p: 'B(5,3+5+2)', min: .5 },
      { a: R`Ein Würfel wird geworfen. **Berechne** die Wahrscheinlichkeit für „mindestens 3“.`, l: R`$\frac{4}{6}=\frac{2}{3}$`, w: R`günstig: $3, 4, 5, 6$`, p: 'B(6-3+1,6)', min: 1 },
      { a: R`Wann darf man die Laplace-Regel verwenden?`, l: 'wenn alle Ergebnisse gleich wahrscheinlich sind', min: 1 },
    ],
    [
      { a: R`Das Glücksrad wird gedreht. **Gib** die Wahrscheinlichkeit für ein gefärbtes Feld **an**.`, l: R`$\frac{3}{8}$`, p: 'B(3,8)', min: .5,
        bild: { kreis: [['1', 45, 1], ['2', 45], ['3', 45, 1], ['4', 45], ['5', 45], ['6', 45, 1], ['7', 45], ['8', 45]] } },
      { a: R`Aus den Zahlen 1 bis 20 wird eine zufällig gezogen. **Berechne** die Wahrscheinlichkeit für ein Vielfaches von 5.`, l: R`$\frac{4}{20}=\frac{1}{5}$`, w: R`günstig: $5, 10, 15, 20$`, p: 'B(20//5,20)', min: 1 },
      { a: R`In einer Urne sind 12 Kugeln, einige davon rot. Es gilt $P(\text{rot})=\frac{1}{4}$. Wie viele rote Kugeln sind es?`, l: R`$3$`, w: R`$12:4$`, p: '12*B(1,4)', min: 1 },
      { a: R`Lina sagt: „Es regnet morgen oder nicht, also ist $P(\text{Regen})=\frac{1}{2}$.“ **Nenne** ihren Fehler.`, l: 'Die beiden Ergebnisse sind nicht gleich wahrscheinlich.', min: 1, afb: 2 },
    ],
    [
      { a: R`Das Glücksrad wird gedreht. **Gib** $P(A)$ als Bruch **an**.`, l: R`$\frac{1}{4}$`, w: R`$\frac{90°}{360°}$`, p: 'B(90,360)', min: .5, bild: { kreis: [['A', 90, 1], ['B', 180], ['C', 90]] } },
      { a: R`Ein Würfel wird geworfen. **Berechne** $P(\text{gerade oder 1})$.`, l: R`$\frac{4}{6}=\frac{2}{3}$`, w: R`günstig: $1, 2, 4, 6$`, p: 'B(3+1,6)', min: 1 },
      { a: R`**Schreibe** $P(E)=\frac{3}{5}$ in Prozent.`, l: R`$60 %$`, p: 'B(3,5)', min: .5 },
      { a: R`Beutel A: 2 rote von 5 Kugeln. Beutel B: 3 rote von 10 Kugeln. Bei welchem Beutel ist „rot“ wahrscheinlicher?`, l: R`bei A, denn $\frac{2}{5}=\frac{4}{10}>\frac{3}{10}$`, p: '(B(2,5),B(3,10))', min: 1, afb: 2 },
    ],
    [
      { a: R`In einem Skatspiel sind 32 Karten, darunter 4 Asse. **Berechne** die Wahrscheinlichkeit für ein Ass.`, l: R`$\frac{4}{32}=\frac{1}{8}$`, p: 'B(4,32)', min: .5 },
      { a: R`Zwei Würfel werden geworfen. Wie viele gleich wahrscheinliche Ergebnisse gibt es, wenn man die Würfel unterscheidet?`, l: R`$36$`, w: R`$6\cdot 6$`, p: '6*6', min: .5 },
      { a: R`Zwei Würfel werden geworfen. Wie wahrscheinlich ist die Augensumme 3?`, l: R`$\frac{2}{36}=\frac{1}{18}$`, w: R`günstig: $(1|2)$ und $(2|1)$`, p: 'B(sum([1 for a in range(1,7) for b in range(1,7) if a+b==3]),36)', min: 1 },
      { a: R`Ein Würfel zeigte dreimal hintereinander die 6. Wie wahrscheinlich ist die 6 beim nächsten Wurf?`, wahl: [R`kleiner als $\frac{1}{6}$`, R`größer als $\frac{1}{6}$`, R`genau $\frac{1}{6}$`], l: R`C: genau $\frac{1}{6}$`, w: 'Der Würfel hat kein Gedächtnis.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gegen', name: 'Gegenereignis', saetze: [
    [
      { a: R`**Ergänze:** $P(E)+P(\overline{E})=\ldots$`, l: R`$1$`, min: .5 },
      { a: R`Es gilt $P(E)=0,35$. **Berechne** $P(\overline{E})$.`, l: R`$0,65$`, w: R`$1-0,35$`, p: '1-0.35', min: .5 },
      { a: R`Ein Würfel wird geworfen. **Nenne** das Gegenereignis zu „größer als 4“ in Worten.`, l: R`„höchstens 4“ (oder „kleiner als 5“)`, min: 1 },
      { a: R`Eine Münze wird zweimal geworfen. Wie wahrscheinlich ist „mindestens einmal Zahl“?`, l: R`$\frac{3}{4}$`, w: R`$1-P(KK)=1-\frac{1}{4}$`, p: '1-B(1,2)*B(1,2)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Die Wahrscheinlichkeit für einen Gewinn beträgt $\frac{2}{9}$. Wie wahrscheinlich ist kein Gewinn?`, l: R`$\frac{7}{9}$`, p: '1-B(2,9)', min: .5 },
      { a: R`Es wird dreimal gewürfelt. **Nenne** das Gegenereignis zu „mindestens eine 6“.`, l: R`„keine 6“`, min: .5 },
      { a: R`Ein Würfel wird geworfen, $E=\{1;4\}$. **Gib** $\overline{E}$ als Menge **an**.`, l: R`$\{2;3;5;6\}$`, min: .5 },
      { a: R`In einer Urne sind rote, blaue und grüne Kugeln. Ayla sagt: „Das Gegenereignis zu rot ist blau.“ **Korrigiere**.`, l: R`Richtig ist „nicht rot“, also blau oder grün.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Die Regenwahrscheinlichkeit beträgt $80 %$. Wie wahrscheinlich bleibt es trocken?`, l: R`$20 %$`, p: '1-0.80', min: .5 },
      { a: R`Aus den Zahlen 1 bis 50 wird eine gezogen. **Berechne** die Wahrscheinlichkeit für „nicht die 50“.`, l: R`$\frac{49}{50}=98 %$`, w: R`$1-\frac{1}{50}$`, p: '1-B(1,50)', min: 1 },
      { a: R`Was ist das Gegenereignis zu „alle drei Lampen leuchten“?`, wahl: ['Keine Lampe leuchtet.', 'Mindestens eine Lampe leuchtet nicht.', 'Genau eine Lampe leuchtet nicht.'], l: 'B: Mindestens eine Lampe leuchtet nicht.', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'baum', name: 'Baumdiagramm und Pfadregeln', saetze: [
    [
      { a: R`**Berechne** $P(RB)$.`, l: R`$\frac{6}{25}$`, w: R`$\frac{2}{5}\cdot\frac{3}{5}$`, p: 'B(2,5)*B(3,5)', min: 1, bild: { baum: [['R', '2/5', [['R', '2/5'], ['B', '3/5']]], ['B', '3/5', [['R', '2/5'], ['B', '3/5']]]] } },
      { a: R`Wie berechnet man die Wahrscheinlichkeit eines Pfades?`, l: 'Wahrscheinlichkeiten entlang des Pfades multiplizieren', w: 'Produktregel', min: .5 },
      { a: R`Eine Münze wird dreimal geworfen. **Berechne** $P(ZZZ)$.`, l: R`$\frac{1}{8}$`, w: R`$\frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2}$`, p: 'B(1,2)**3', min: 1 },
      { a: R`Ein Ereignis besteht aus zwei Pfaden mit den Wahrscheinlichkeiten $0,12$ und $0,3$. **Berechne** seine Wahrscheinlichkeit.`, l: R`$0,42$`, w: R`Summenregel: $0,12+0,3$`, p: '0.12+0.3', min: .5 },
    ],
    [
      { a: R`**Bestimme** die Wahrscheinlichkeit am Fragezeichen.`, l: R`$0,3$`, w: R`$1-0,7$`, p: '1-0.7', min: .5, bild: { baum: [['A', '0,6', [['A', '0,7'], ['B', '?']]], ['B', '0,4', [['A', '0,5'], ['B', '0,5']]]] } },
      { a: R`Wie groß ist die Summe der Wahrscheinlichkeiten an den Ästen, die von einem Punkt ausgehen?`, l: R`$1$`, min: .5 },
      { a: R`Ein Glücksrad zeigt mit $P=0,2$ „Gewinn“. Es wird zweimal gedreht. Wie wahrscheinlich sind zwei Gewinne?`, l: R`$0,04$`, w: R`$0,2\cdot 0,2$`, p: '0.2*0.2', min: 1 },
      { a: R`Eine Münze wird zweimal geworfen. Noah rechnet für zweimal Kopf $\frac{1}{2}+\frac{1}{2}=1$. **Korrigiere**.`, l: R`$\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}$`, w: 'Entlang des Pfades wird multipliziert.', p: 'B(1,2)*B(1,2)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Wahrscheinlichkeit für genau einmal Treffer (T).`, l: R`$0,18$`, w: R`$0,9\cdot 0,1+0,1\cdot 0,9$`, p: '0.9*0.1+0.1*0.9', min: 1.5, afb: 2, bild: { baum: [['T', '0,9', [['T', '0,9'], ['N', '0,1']]], ['N', '0,1', [['T', '0,9'], ['N', '0,1']]]] } },
      { a: R`Wann werden Pfadwahrscheinlichkeiten addiert?`, l: 'wenn mehrere Pfade zum Ereignis gehören', w: 'Summenregel', min: .5 },
      { a: R`Ein Würfel wird zweimal geworfen. **Berechne** die Wahrscheinlichkeit für zwei Sechsen.`, l: R`$\frac{1}{36}$`, w: R`$\frac{1}{6}\cdot\frac{1}{6}$`, p: 'B(1,6)**2', min: .5 },
      { a: R`Eine Münze wird viermal geworfen. Wie viele Pfade hat das Baumdiagramm?`, l: R`$16$`, w: R`$2^4$`, p: '2**4', min: 1 },
    ],
    [
      { a: R`Eine Münze wird zweimal geworfen. **Berechne** die Wahrscheinlichkeit für genau einmal Zahl.`, l: R`$\frac{1}{2}$`, w: R`$P(KZ)+P(ZK)=\frac{1}{4}+\frac{1}{4}$`, p: '2*B(1,2)*B(1,2)', min: 1 },
      { a: R`Ein Pfad hat die Wahrscheinlichkeit $\frac{1}{6}$, sein erster Ast $\frac{1}{2}$. **Bestimme** die Wahrscheinlichkeit am zweiten Ast.`, l: R`$\frac{1}{3}$`, w: R`$\frac{1}{2}\cdot x=\frac{1}{6}$`, p: 'B(1,6)/B(1,2)', min: 1, afb: 2 },
      { a: R`Rot kommt mit $\frac{1}{3}$, Blau mit $\frac{2}{3}$. Es wird zweimal gedreht. **Berechne** $P(\text{zwei gleiche Farben})$.`, l: R`$\frac{5}{9}$`, w: R`$\frac{1}{9}+\frac{4}{9}$`, p: 'B(1,3)**2+B(2,3)**2', min: 1.5 },
    ],
  ] },
  { id: 'zuruecklegen', name: 'Mit und ohne Zurücklegen', saetze: [
    [
      { a: R`Aus einer Urne mit 2 roten und 3 blauen Kugeln wird zweimal gezogen (siehe Baum). Mit oder ohne Zurücklegen?`, l: 'ohne Zurücklegen', w: R`Beim zweiten Zug sind nur noch $4$ Kugeln da.`, min: 1, bild: { baum: [['R', '2/5', [['R', '1/4'], ['B', '3/4']]], ['B', '3/5', [['R', '2/4'], ['B', '2/4']]]] } },
      { a: R`Urne mit 4 roten und 6 blauen Kugeln, zweimal ziehen **mit** Zurücklegen. **Berechne** $P(RR)$.`, l: R`$\frac{16}{100}=0,16$`, w: R`$\frac{4}{10}\cdot\frac{4}{10}$`, p: 'B(4,10)**2', min: 1 },
      { a: R`Urne mit 4 roten und 6 blauen Kugeln. Eine rote wird gezogen und **nicht** zurückgelegt. Wie wahrscheinlich ist Rot im zweiten Zug?`, l: R`$\frac{3}{9}=\frac{1}{3}$`, p: 'B(4-1,4+6-1)', min: 1 },
      { a: R`Warum bleiben beim Ziehen mit Zurücklegen die Wahrscheinlichkeiten in jedem Zug gleich?`, l: 'Der Inhalt der Urne ist vor jedem Zug derselbe.', min: .5 },
    ],
    [
      { a: R`Urne mit 3 roten und 2 blauen Kugeln, zweimal ziehen **ohne** Zurücklegen. **Berechne** $P(RR)$.`, l: R`$\frac{6}{20}=\frac{3}{10}$`, w: R`$\frac{3}{5}\cdot\frac{2}{4}$`, p: 'B(3,5)*B(2,4)', min: 1 },
      { a: R`Zwei Kinder einer Klasse werden für den Ordnungsdienst ausgelost. Mit oder ohne Zurücklegen?`, l: 'ohne Zurücklegen', w: 'Kein Kind kann zweimal gezogen werden.', min: .5 },
      { a: R`Urne mit einer roten und 4 blauen Kugeln, zweimal ziehen ohne Zurücklegen. Wie wahrscheinlich sind zwei rote Kugeln?`, l: R`$0$`, w: 'Es gibt nur eine rote Kugel.', p: 'B(1,5)*B(0,4)', min: .5 },
      { a: R`Urne mit 5 roten und 5 blauen Kugeln, zweimal ziehen ohne Zurücklegen. Mira rechnet $P(RR)=\frac{5}{10}\cdot\frac{5}{10}$. **Korrigiere**.`, l: R`$\frac{5}{10}\cdot\frac{4}{9}=\frac{2}{9}$`, p: 'B(5,10)*B(4,9)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Es wird zweimal ohne Zurücklegen gezogen. **Gib** die Wahrscheinlichkeit am Fragezeichen **an**.`, l: R`$\frac{2}{6}=\frac{1}{3}$`, w: R`Von $6$ Kugeln sind noch $2$ blau.`, p: '1-B(4,6)', min: .5, bild: { baum: [['R', '4/7', [['R', '3/6'], ['B', '3/6']]], ['B', '3/7', [['R', '4/6'], ['B', '?']]]] } },
      { a: R`Ein Würfel wird zweimal geworfen. Welchem Urnenversuch entspricht das?`, wahl: ['6 Kugeln, ohne Zurücklegen', '6 Kugeln, mit Zurücklegen', '12 Kugeln, ohne Zurücklegen'], l: 'B: 6 Kugeln, mit Zurücklegen', min: 1 },
      { a: R`Von 10 Losen sind 2 Gewinne. Du ziehst zwei Lose nacheinander. **Berechne** die Wahrscheinlichkeit für zwei Gewinne.`, l: R`$\frac{2}{90}=\frac{1}{45}$`, w: R`$\frac{2}{10}\cdot\frac{1}{9}$`, p: 'B(2,10)*B(1,9)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'relativ', name: 'Relative Häufigkeit', saetze: [
    [
      { a: R`Bei 50 Würfen fiel 20-mal Kopf. **Berechne** die relative Häufigkeit.`, l: R`$\frac{20}{50}=0,4$`, p: 'B(20,50)', min: .5 },
      { a: R`Was sagt das Gesetz der großen Zahlen?`, l: 'Bei vielen Versuchen liegt die relative Häufigkeit nahe der Wahrscheinlichkeit.', min: 1 },
      { a: R`Ein Würfel wird 600-mal geworfen. Wie viele Sechsen erwartest du ungefähr?`, l: R`etwa $100$`, w: R`$600\cdot\frac{1}{6}$`, p: '600*B(1,6)', min: .5 },
      { a: R`Bei 10 Münzwürfen fiel 7-mal Zahl. Can sagt: „Die Münze ist gezinkt.“ Kann man das daraus schließen?`, l: R`Nein, bei $10$ Würfen sind solche Abweichungen normal.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Reißzwecke wurde 200-mal geworfen. **Berechne** die relative Häufigkeit für „Kopf“.`, l: R`$\frac{120}{200}=0,6$`, p: 'B(120,200)', min: 1, bild: { tabelle: [['Lage', 'Kopf', 'Seite'], ['Anzahl', '$120$', '$80$']] } },
      { a: R`Wie bestimmt man die Wahrscheinlichkeit, dass eine Reißzwecke auf dem Kopf landet?`, l: 'sehr oft werfen und die relative Häufigkeit als Schätzwert nehmen', w: 'Laplace-Regel gilt hier nicht.', min: 1 },
      { a: R`Die relative Häufigkeit für „Treffer“ beträgt $0,3$ bei 40 Würfen. Wie viele Treffer waren es?`, l: R`$12$`, w: R`$0,3\cdot 40$`, p: '0.3*40', min: 1 },
      { a: R`Kann eine relative Häufigkeit $1,2$ betragen? **Begründe** kurz.`, l: R`Nein, sie liegt immer zwischen $0$ und $1$.`, min: .5 },
    ],
    [
      { a: R`Ein Glücksrad wurde 100-mal gedreht. **Lies** die relative Häufigkeit für Rot **ab**.`, l: R`$\frac{50}{100}=0,5$`, p: 'B(50,100)', min: .5, bild: { saeulen: { werte: { Rot: 50, Blau: 30, Gelb: 20 }, schritt: 10, ny: 'Anzahl' } } },
      { a: R`Klasse 9a: 6 von 24 kommen mit dem Rad. Klasse 9b: 6 von 20. In welcher Klasse ist der Anteil größer?`, l: R`9b, denn $\frac{6}{20}>\frac{6}{24}$`, w: R`$30 %$ und $25 %$`, p: '(B(6,20),B(6,24))', min: 1 },
      { a: R`Bei welchem Versuch liegt die relative Häufigkeit für Kopf am ehesten nahe bei $0,5$?`, wahl: ['10 Münzwürfe', '100 Münzwürfe', '10 000 Münzwürfe'], l: 'C: 10 000 Münzwürfe', min: .5 },
      { a: R`Ein Glücksrad zeigt in 400 von 1000 Drehungen „Gewinn“. Wie viele Gewinne erwartest du bei 50 Drehungen?`, l: R`etwa $20$`, w: R`$0,4\cdot 50$`, p: 'B(400,1000)*50', min: 1, afb: 2 },
    ],
  ] },
] });

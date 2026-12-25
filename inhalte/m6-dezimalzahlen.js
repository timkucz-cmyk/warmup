/* Mathe 6 – Dezimalzahlen. Datenformat: README.md */
'use strict';
WARMUP.thema('m6-dezimalzahlen', { unterthemen: [
  { id: 'stellenwert', name: 'Stellenwert und Vergleichen', saetze: [
    [
      { a: R`Welche Ziffer steht in $3,582$ an der Hundertstelstelle?`, l: R`$8$`, w: R`$5$ Zehntel, $8$ Hundertstel, $2$ Tausendstel`, p: '8', min: .5 },
      { a: R`Welche Zahl ist größer: $0,7$ oder $0,65$?`, l: R`$0,7$`, w: R`$0,70>0,65$`, p: 'max(0.7,0.65)', min: .5 },
      { a: R`**Schreibe** als Dezimalzahl: $4$ Einer, $0$ Zehntel, $9$ Hundertstel`, l: R`$4,09$`, p: '4+0/10+9/100', min: .5 },
      { a: R`**Ordne** von klein nach groß: $1,3$; $1,03$; $1,33$`, l: R`$1,03<1,3<1,33$`, p: "'1,03<1,3<1,33'", min: 1 },
    ],
    [
      { a: R`**Gib** die Zahlen bei $A$ und $B$ **an**.`, l: R`$A=0,4$, $B=1,7$`, w: R`Ein Schritt ist $0,1$.`, p: '(0.4,1.7)', min: 1, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 10, marken: { A: .4, B: 1.7 } } } },
      { a: R`Wie heißt die zweite Stelle hinter dem Komma?`, l: 'Hundertstel', min: .5 },
      { a: R`Ist $2,5$ gleich $2,50$?`, l: R`Ja, die Endnull ändert den Wert nicht.`, p: '2.5==2.50', min: .5 },
      { a: R`Ella sagt: „$0,12$ ist größer als $0,8$, weil $12$ größer als $8$ ist.“ Stimmt das?`, l: R`Nein, $0,8=0,80$ ist größer.`, p: '0.12>0.8', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Zahl liegt genau in der Mitte zwischen $0,4$ und $0,5$?`, l: R`$0,45$`, w: R`$0,40$ und $0,50$`, p: '(0.4+0.5)/2', min: 1 },
      { a: R`Welche Zahl ist am kleinsten?`, wahl: [R`$0,3$`, R`$0,29$`, R`$0,209$`], l: R`C: $0,209$`, w: R`$0,300$; $0,290$; $0,209$`, p: 'min(0.3,0.29,0.209)', min: 1 },
      { a: R`Wie viele Hundertstel sind $0,3$?`, l: R`$30$ Hundertstel`, w: R`$0,3=0,30$`, p: '0.3*100', min: .5 },
      { a: R`**Setze** $<$ oder $>$ **ein**: $5,08\;\square\;5,1$`, l: R`$5,08<5,1$`, w: R`$5,08<5,10$`, p: "'5,08<5,1'", min: .5 },
    ],
  ] },
  { id: 'prozent', name: 'Bruch, Dezimalzahl, Prozent', saetze: [
    [
      { a: R`**Schreibe** $0,25$ als vollständig gekürzten Bruch.`, l: R`$\frac{1}{4}$`, w: R`$\frac{25}{100}$`, p: 'B(25,100)', min: .5 },
      { a: R`Was bedeutet $1 %$ als Bruch?`, l: R`$\frac{1}{100}$`, w: 'Prozent heißt „von hundert“.', p: 'B(1,100)', min: .5 },
      { a: R`**Schreibe** $\frac{3}{5}$ als Dezimalzahl.`, l: R`$0,6$`, w: R`$\frac{6}{10}$`, p: 'B(3,5)', min: .5 },
      { a: R`**Schreibe** $0,4$ in Prozent.`, l: R`$40 %$`, w: R`$0,4=\frac{40}{100}$`, p: '0.4', min: .5 },
    ],
    [
      { a: R`Wie viel Prozent der Fläche sind gefärbt?`, l: R`$70 %$`, w: R`$\frac{7}{10}=\frac{70}{100}$`, p: 'B(7,5*2)', min: 1, bild: { bruch: [5, 2, 7] } },
      { a: R`**Schreibe** $\frac{9}{100}$ als Dezimalzahl.`, l: R`$0,09$`, p: 'B(9,100)', min: .5 },
      { a: R`Welche Zahl gehört zu $5 %$?`, wahl: [R`$0,5$`, R`$0,05$`, R`$5,0$`], l: R`B: $0,05$`, w: R`$\frac{5}{100}$`, p: 'B(5,100)', min: 1 },
      { a: R`**Schreibe** $75 %$ als vollständig gekürzten Bruch.`, l: R`$\frac{3}{4}$`, w: R`$\frac{75}{100}$`, p: 'B(75,100)', min: .5 },
    ],
    [
      { a: R`**Schreibe** $\frac{1}{3}$ als Dezimalzahl.`, l: R`$0{,}\overline{3}$`, w: R`$1:3=0{,}333\ldots$`, p: "'0{,}\\\\overline{3}'", min: 1 },
      { a: R`**Schreibe** $\frac{7}{20}$ in Prozent.`, l: R`$35 %$`, w: R`$\frac{35}{100}$`, p: 'B(7,20)', min: 1 },
      { a: R`Paul schreibt $\frac{1}{8}=0,18$. Ist das richtig?`, l: R`Nein, $\frac{1}{8}=0,125$.`, w: R`$\frac{1}{8}=\frac{125}{1000}$`, p: 'B(1,8)==0.18', min: 1, afb: 2 },
      { a: R`Wie viel Prozent sind ein Ganzes?`, l: R`$100 %$`, p: '1', min: .5 },
    ],
    [
      { a: R`Welcher Anteil ist am größten: $\frac{1}{2}$, $45 %$ oder $0,48$?`, l: R`$\frac{1}{2}$`, w: R`$50 %$, $45 %$, $48 %$`, p: 'max(B(1,2),B(45,100),0.48)', min: 1 },
      { a: R`In einer Klasse kommen $\frac{4}{5}$ der Kinder mit dem Rad. Wie viel Prozent sind das?`, l: R`$80 %$`, w: R`$\frac{80}{100}$`, p: 'B(4,5)', min: .5 },
      { a: R`Wie lautet die Schreibweise $0{,}\overline{6}$ in Worten?`, l: 'null Komma Periode sechs', w: R`$0{,}666\ldots$`, min: .5 },
      { a: R`**Schreibe** $1,5$ als vollständig gekürzten Bruch.`, l: R`$\frac{3}{2}$`, w: R`$\frac{15}{10}$`, p: '1.5', min: 1 },
    ],
  ] },
  { id: 'plus', name: 'Addieren und Subtrahieren', saetze: [
    [
      { a: R`**Berechne** $2,4+1,35$.`, l: R`$3,75$`, w: R`$2,40+1,35$`, p: '2.4+1.35', min: .5 },
      { a: R`**Berechne** $5-0,8$.`, l: R`$4,2$`, w: R`$5,0-0,8$`, p: '5-0.8', min: .5 },
      { a: R`Was muss beim schriftlichen Addieren von Dezimalzahlen genau untereinander stehen?`, l: 'Komma unter Komma', min: .5 },
      { a: R`Nora rechnet $0,6+0,7=0,13$. **Korrigiere**.`, l: R`$1,3$`, w: R`$6$ Zehntel $+$ $7$ Zehntel sind $13$ Zehntel.`, p: '0.6+0.7', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Heft kostet $1,85 €$. Du zahlst mit $5 €$. Wie viel bekommst du zurück?`, l: R`$3,15 €$`, w: R`$5,00-1,85$`, p: '5-1.85', min: 1 },
      { a: R`**Ergänze**: $3,7+\square=10$`, l: R`$6,3$`, p: '10-3.7', min: .5 },
      { a: R`**Berechne** $4,56-1,2$.`, l: R`$3,36$`, w: R`$4,56-1,20$`, p: '4.56-1.2', min: .5 },
      { a: R`**Berechne** geschickt: $2,7+4,9+1,3$`, l: R`$8,9$`, w: R`$2,7+1,3=4$`, p: '2.7+4.9+1.3', min: 1 },
    ],
    [
      { a: R`Wie lang ist die Strecke $AC$ insgesamt?`, l: R`$6,2 cm$`, w: R`$3,8+2,4$`, p: '3.8+2.4', min: 1,
        bild: { punkte: { A: [0, 0], B: [3.8, 0], C: [6.2, 0] }, linien: ['AB', 'BC'], dots: 'ABC', texte: { AB: '$3,8 cm$', BC: '$2,4 cm$' }, namen: { A: '$A$', C: '$C$' } } },
      { a: R`**Berechne** $7,03+0,97$.`, l: R`$8$`, p: '7.03+0.97', min: .5 },
      { a: R`Welche Rechnung hat das Ergebnis $0,5$?`, wahl: [R`$1,2-0,7$`, R`$0,25+0,3$`, R`$1-0,05$`], l: R`A: $1,2-0,7$`, w: R`B: $0,55$, C: $0,95$`, p: '1.2-0.7', min: 1 },
      { a: R`Von welcher Zahl musst du $1,5$ subtrahieren, um $2,5$ zu erhalten?`, l: R`$4$`, w: R`$2,5+1,5$`, p: '2.5+1.5', min: 1, afb: 2 },
    ],
  ] },
  { id: 'mal', name: 'Multiplizieren', saetze: [
    [
      { a: R`**Berechne** $0,3\cdot 0,2$.`, l: R`$0,06$`, w: R`$3\cdot 2=6$, zwei Nachkommastellen`, p: '0.3*0.2', min: .5 },
      { a: R`**Berechne** $3,47\cdot 10$.`, l: R`$34,7$`, w: 'Komma eine Stelle nach rechts', p: '3.47*10', min: .5 },
      { a: R`**Berechne** $4\cdot 1,5$.`, l: R`$6$`, p: '4*1.5', min: .5 },
      { a: R`Es gilt $23\cdot 14=322$. **Gib** $2,3\cdot 1,4$ **an**.`, l: R`$3,22$`, w: 'zusammen zwei Nachkommastellen', p: '2.3*1.4', min: 1 },
    ],
    [
      { a: R`**Berechne** den Flächeninhalt des Rechtecks.`, l: R`$7,5 cm^2$`, w: R`$5\cdot 1,5$`, p: '5*1.5', min: 1, bild: { punkte: { A: [0, 0], B: [5, 0], C: [5, 1.5], D: [0, 1.5] }, flaeche: 'ABCD', texte: { AB: '$5 cm$', BC: '$1,5 cm$' } } },
      { a: R`Wie viele Nachkommastellen hat das Ergebnis von $1,23\cdot 0,7$?`, l: R`$3$`, w: R`$2+1$ Nachkommastellen`, p: '2+1', min: .5 },
      { a: R`Mateo rechnet $0,5\cdot 0,5=2,5$. **Korrigiere**.`, l: R`$0,25$`, w: 'Die Hälfte von einem Halben ist ein Viertel.', p: '0.5*0.5', min: 1, afb: 2 },
      { a: R`**Berechne** $0,062\cdot 100$.`, l: R`$6,2$`, p: '0.062*100', min: .5 },
    ],
    [
      { a: R`$1 kg$ Äpfel kostet $2,40 €$. Wie viel kosten $3 kg$?`, l: R`$7,20 €$`, w: R`$3\cdot 2,40$`, p: '3*2.40', min: 1 },
      { a: R`Ist $0,9\cdot 7$ größer oder kleiner als $7$?`, l: R`kleiner, denn $0,9$ ist kleiner als $1$`, w: R`$0,9\cdot 7=6,3$`, p: "'kleiner'", min: .5 },
      { a: R`Welches Ergebnis hat $0,4\cdot 0,1$?`, wahl: [R`$0,4$`, R`$4$`, R`$0,04$`], l: R`C: $0,04$`, w: 'ein Zehntel von vier Zehnteln', p: '0.4*0.1', min: 1 },
      { a: R`**Berechne** $1,2\cdot 0,5$.`, l: R`$0,6$`, w: 'die Hälfte von $1,2$', p: '1.2*0.5', min: .5 },
    ],
  ] },
  { id: 'geteilt', name: 'Dividieren', saetze: [
    [
      { a: R`**Berechne** $4,8:4$.`, l: R`$1,2$`, p: '4.8/4', min: .5 },
      { a: R`**Berechne** $56,3:10$.`, l: R`$5,63$`, w: 'Komma eine Stelle nach links', p: '56.3/10', min: .5 },
      { a: R`**Berechne** $1,8:0,3$.`, l: R`$6$`, w: R`$18:3$`, p: '1.8/0.3', min: 1 },
      { a: R`Was musst du zuerst tun, wenn du durch eine Dezimalzahl teilst?`, l: 'bei beiden Zahlen das Komma gleich weit nach rechts verschieben', min: 1 },
    ],
    [
      { a: R`Welche Rechnung hat dasselbe Ergebnis wie $3,5:0,07$?`, wahl: [R`$35:7$`, R`$350:7$`, R`$3,5:7$`], l: R`B: $350:7$`, w: R`beide Zahlen mal $100$`, p: '3.5/0.07', min: 1 },
      { a: R`**Berechne** $6:0,5$.`, l: R`$12$`, w: R`$60:5$`, p: '6/0.5', min: .5 },
      { a: R`$4$ gleiche Stifte kosten zusammen $5,20 €$. Wie viel kostet ein Stift?`, l: R`$1,30 €$`, w: R`$5,20:4$`, p: '5.20/4', min: 1 },
      { a: R`**Berechne** $7:100$.`, l: R`$0,07$`, p: '7/100', min: .5 },
    ],
    [
      { a: R`Tarik rechnet $2,4:0,6=0,4$. **Korrigiere**.`, l: R`$4$`, w: R`$24:6$`, p: '2.4/0.6', min: 1, afb: 2 },
      { a: R`**Berechne** $0,9:3$.`, l: R`$0,3$`, p: '0.9/3', min: .5 },
      { a: R`Ein Band ist $3 m$ lang. Wie viele Stücke von $0,2 m$ Länge erhältst du?`, l: R`$15$ Stücke`, w: R`$30:2$`, p: '3/0.2', min: 1 },
      { a: R`**Berechne** $5:4$ als Dezimalzahl.`, l: R`$1,25$`, w: R`$5:4=1+\frac{1}{4}$`, p: '5/4', min: 1 },
    ],
  ] },
  { id: 'runden', name: 'Runden und Überschlagen', saetze: [
    [
      { a: R`**Runde** $4,738$ auf Zehntel.`, l: R`$\approx 4,7$`, w: R`Hundertstel $3$, also abrunden`, p: 'runde(4.738,1)', min: .5 },
      { a: R`Ab welcher Ziffer rundest du auf?`, l: R`ab $5$`, min: .5 },
      { a: R`**Runde** $12,56$ auf Einer.`, l: R`$\approx 13$`, w: R`Zehntel $5$, also aufrunden`, p: 'runde(12.56,0)', min: .5 },
      { a: R`Welches Ergebnis passt zu $3,9\cdot 5,1$?`, wahl: [R`$1,989$`, R`$19,89$`, R`$198,9$`], l: R`B: $19,89$`, w: R`$4\cdot 5=20$`, p: '3.9*5.1', min: 1 },
    ],
    [
      { a: R`**Runde** die Zahl $A$ auf Einer.`, l: R`$\approx 4$`, w: R`$A=3,7$`, p: 'runde(3.7,0)', min: 1, bild: { strahl: { von: 3, bis: 5, schritt: 1, teil: 10, marken: { A: 3.7 } } } },
      { a: R`**Runde** $0,695$ auf Hundertstel.`, l: R`$\approx 0,70$`, w: R`Tausendstel $5$, also aufrunden`, p: 'runde(0.695,2)', min: 1 },
      { a: R`**Überschlage** $19,7+30,4$ mit ganzen Zehnern.`, l: R`$\approx 50$`, w: R`$20+30$`, p: '20+30', min: .5 },
      { a: R`Du kaufst Waren für $2,95 €$, $4,10 €$ und $1,99 €$. Reichen $10 €$? **Überschlage**.`, l: R`Ja, es sind etwa $9 €$.`, w: R`$3+4+2=9$`, p: '2.95+4.10+1.99<=10', min: 1 },
    ],
    [
      { a: R`**Nenne** die kleinste Zahl mit einer Nachkommastelle, die auf Einer gerundet $8$ ergibt.`, l: R`$7,5$`, w: R`$7,4$ wird auf $7$ gerundet.`, p: 'min(B(n,10) for n in range(0,100) if floor(B(n,10)+B(1,2))==8)', min: 1, afb: 2 },
      { a: R`**Runde** $6,049$ auf Zehntel.`, l: R`$\approx 6,0$`, w: R`Hundertstel $4$, also abrunden`, p: 'runde(6.049,1)', min: .5 },
      { a: R`**Überschlage** $61,2:5,9$.`, l: R`$\approx 10$`, w: R`$60:6$`, p: '60/6', min: .5 },
      { a: R`Welche Stelle entscheidet, wenn du auf Hundertstel rundest?`, l: 'die Tausendstelstelle', min: .5 },
    ],
  ] },
] });

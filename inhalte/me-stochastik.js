/* Mathe E – Stochastik. Datenformat: README.md */
'use strict';
(() => {
// Vierfeldertafel: Zeilen A, nicht A; Spalten B, nicht B
const feld = (ab, anb, a, nab, nanb, na, b, nb, n) => ({ tabelle: [
  ['', '$B$', R`$\overline{B}$`, 'Summe'], ['$A$', ab, anb, a], [R`$\overline{A}$`, nab, nanb, na], ['Summe', b, nb, n]] });

WARMUP.thema('me-stochastik', { unterthemen: [
  { id: 'ereignisse', name: 'Ereignisse und Mengen', saetze: [
    [
      { a: R`**Beschreiben Sie** das Ereignis $A\cap B$ in Worten.`, l: R`$A$ und $B$ treten beide ein.`, min: .5 },
      { a: R`Ein Würfel wird geworfen. **Geben Sie** das Ereignis „gerade Augenzahl“ als Menge **an**.`, l: R`$\{2;4;6\}$`, min: .5 },
      { a: R`Es ist $A=\{1;2;3\}$ und $B=\{3;4\}$. **Geben Sie** $A\cap B$ und $A\cup B$ **an**.`, l: R`$A\cap B=\{3\}$, $A\cup B=\{1;2;3;4\}$`, min: 1 },
      { a: R`Es ist $P(A)=0,35$. **Bestimmen Sie** $P(\overline{A})$.`, l: R`$0,65$`, w: R`$1-0,35=0,65$`, p: '1-0.35', min: .5 },
    ],
    [
      { a: R`Ein Würfel wird geworfen, $A=\{1;2\}$. **Geben Sie** $\overline{A}$ **an**.`, l: R`$\{3;4;5;6\}$`, min: .5 },
      { a: R`Ein Würfel wird geworfen. **Bestimmen Sie** die Wahrscheinlichkeit für „mindestens $5$“.`, l: R`$\frac{1}{3}$`, w: R`$\frac{2}{6}=\frac{1}{3}$`, p: 'B(2,6)', min: .5 },
      { a: R`Es ist $P(A)=0,5$, $P(B)=0,4$, $P(A\cap B)=0,2$. **Berechnen Sie** $P(A\cup B)$.`, l: R`$0,7$`, w: R`$0,5+0,4-0,2=0,7$`, p: '0.5+0.4-0.2', min: 1 },
      { a: R`Ein Würfel wird geworfen. Tarek sagt: „Das Gegenteil von ‚höchstens $2$‘ ist ‚mindestens $2$‘.“ **Korrigieren Sie**.`, l: R`„mindestens $3$“ (oder „mehr als $2$“)`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Menge beschreibt „$A$ tritt ein, aber $B$ nicht“?`, wahl: [R`$A\cup\overline{B}$`, R`$\overline{A\cap B}$`, R`$A\cap\overline{B}$`], l: R`C: $A\cap\overline{B}$`, min: 1 },
      { a: R`Eine Münze wird zweimal geworfen (K | Z). **Geben Sie** die Ergebnismenge **an**.`, l: R`$\{KK;KZ;ZK;ZZ\}$`, min: .5 },
      { a: R`Aus den Zahlen $1$ bis $10$ wird eine gezogen. **Bestimmen Sie** die Wahrscheinlichkeit für eine Primzahl.`, l: R`$\frac{4}{10}=0,4$`, w: R`$2$, $3$, $5$ und $7$`, p: 'sum([1 for n in range(1,11) if isprime(n)])/10', min: 1 },
      { a: R`Es ist $A\cap B=\{\}$. Was bedeutet das für $A$ und $B$?`, l: 'Sie können nicht gleichzeitig eintreten.', min: .5 },
    ],
  ] },
  { id: 'baum', name: 'Baumdiagramm, Pfadregeln', saetze: [
    [
      { a: R`**Berechnen Sie** die Wahrscheinlichkeit für zwei verschiedene Farben.`, l: R`$\frac{3}{5}$`, w: R`$\frac{6}{20}+\frac{6}{20}=\frac{12}{20}$`, p: 'B(2,5)*B(3,4)+B(3,5)*B(2,4)', min: 1.5,
        bild: { baum: [['R', '2/5', [['R', '1/4'], ['B', '3/4']]], ['B', '3/5', [['R', '2/4'], ['B', '2/4']]]] } },
      { a: R`Wie berechnet man die Wahrscheinlichkeit eines Pfades im Baumdiagramm?`, l: 'Wahrscheinlichkeiten entlang des Pfades multiplizieren', min: .5 },
      { a: R`Welche Summe haben alle Äste, die von einem Punkt ausgehen?`, l: R`$1$`, min: .5 },
      { a: R`Eine Münze wird $3$-mal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für dreimal Kopf.`, l: R`$\frac{1}{8}$`, w: R`$(\frac{1}{2})^3$`, p: 'B(1,2)**3', min: .5 },
    ],
    [
      { a: R`Urne: $3$ rote, $2$ blaue Kugeln. Zweimal Ziehen **mit** Zurücklegen. **Berechnen Sie** $P(RR)$.`, l: R`$\frac{9}{25}$`, w: R`$\frac{3}{5}\cdot\frac{3}{5}$`, p: 'B(3,3+2)**2', min: 1 },
      { a: R`Urne: $3$ rote, $2$ blaue Kugeln. Zweimal Ziehen **ohne** Zurücklegen. **Berechnen Sie** $P(BB)$.`, l: R`$\frac{1}{10}$`, w: R`$\frac{2}{5}\cdot\frac{1}{4}$`, p: 'B(2,3+2)*B(2-1,3+2-1)', min: 1 },
      { a: R`Wann addiert man im Baumdiagramm Pfadwahrscheinlichkeiten?`, l: 'wenn mehrere Pfade zum Ereignis gehören', min: .5 },
      { a: R`Trefferwahrscheinlichkeit $0,6$, zwei Würfe. **Berechnen Sie** die Wahrscheinlichkeit für mindestens einen Treffer.`, l: R`$0,84$`, w: R`$1-0,4^2=0,84$`, p: '1-(1-0.6)**2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** die fehlende Wahrscheinlichkeit $x$.`, l: R`$x=0,3$`, w: R`$1-0,7=0,3$`, p: '1-0.7', min: .5,
        bild: { baum: [['A', '0,4', [['B', '0,7'], ['C', 'x']]], ['D', '0,6', [['B', '0,5'], ['C', '0,5']]]] } },
      { a: R`Ein Pfad hat die Wahrscheinlichkeit $0,12$, sein erster Ast $0,4$. **Bestimmen Sie** den zweiten Ast.`, l: R`$0,3$`, w: R`$0,12:0,4=0,3$`, p: '0.12/0.4', min: 1 },
      { a: R`Zwei Würfel werden geworfen. **Berechnen Sie** die Wahrscheinlichkeit für einen Pasch.`, l: R`$\frac{1}{6}$`, w: R`$\frac{6}{36}$`, p: '6*B(1,6)**2', min: 1 },
      { a: R`Ina rechnet für „zwei Sechsen in zwei Würfen“ $\frac{1}{6}+\frac{1}{6}$. **Korrigieren Sie**.`, l: R`$\frac{1}{6}\cdot\frac{1}{6}=\frac{1}{36}$`, w: 'ein Pfad: multiplizieren', p: 'B(1,6)**2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'vierfelder', name: 'Vierfeldertafel', saetze: [
    [
      { a: R`**Bestimmen Sie** $x$ und $y$.`, l: R`$x=18$, $y=40$`, w: R`$30-12=18$, $28+12=40$`, p: '(30-12,12+28)', min: 1, bild: feld('$12$', '$x$', '$30$', '$28$', '$42$', '$70$', '$y$', '$60$', '$100$') },
      { a: R`Was steht in einer Vierfeldertafel im Feld in Zeile $A$ und Spalte $B$?`, l: R`die Häufigkeit oder Wahrscheinlichkeit von $A\cap B$`, min: .5 },
      { a: R`Es ist $P(A)=0,6$ und $P(A\cap B)=0,25$. **Bestimmen Sie** $P(A\cap\overline{B})$.`, l: R`$0,35$`, w: R`$0,6-0,25=0,35$`, p: '0.6-0.25', min: 1 },
      { a: R`Welcher Wert steht in einer Vierfeldertafel mit Wahrscheinlichkeiten unten rechts?`, l: R`$1$`, min: .5 },
    ],
    [
      { a: R`**Lesen Sie** $P(\overline{A}\cap B)$ **ab**.`, l: R`$0,3$`, p: '0.3', min: .5, bild: feld('$0,1$', '$0,3$', '$0,4$', '$0,3$', '$0,3$', '$0,6$', '$0,4$', '$0,6$', '$1$') },
      { a: R`Von $200$ Personen tragen $80$ eine Brille, davon sind $30$ jünger als $18$. Wie viele mit Brille sind mindestens $18$?`, l: R`$50$`, w: R`$80-30=50$`, p: '80-30', min: 1 },
      { a: R`Es ist $P(A)=0,5$, $P(B)=0,3$, $P(A\cap B)=0,1$. **Bestimmen Sie** $P(\overline{A}\cap\overline{B})$.`, l: R`$0,3$`, w: R`$P(\overline{A}\cap B)=0,2$, dann $0,5-0,2=0,3$`, p: '1-(0.5+0.3-0.1)', min: 1.5, afb: 2 },
      { a: R`Wie viele Werte müssen mindestens bekannt sein, um eine Vierfeldertafel mit Wahrscheinlichkeiten zu füllen?`, l: R`$3$ passende (die Gesamtsumme $1$ ist bekannt)`, min: 1 },
    ],
    [
      { a: R`**Berechnen Sie** $P(B)$ aus der Tafel mit absoluten Häufigkeiten.`, l: R`$\frac{20}{50}=0,4$`, p: '(15+5)/50', min: 1, bild: feld('$15$', '$10$', '$25$', '$5$', '$20$', '$25$', '', '', '$50$') },
      { a: R`$P(A)=0,4$. Von $A$ tritt bei $50 %$ auch $B$ ein. **Berechnen Sie** $P(A\cap B)$.`, l: R`$0,2$`, w: R`$0,4\cdot0,5=0,2$`, p: '0.4*50/100', min: 1 },
      { a: R`Kann $P(A\cap B)$ größer sein als $P(A)$?`, l: R`Nein, $A\cap B$ ist ein Teil von $A$.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'bedingt', name: 'Bedingte Wahrscheinlichkeit', saetze: [
    [
      { a: R`**Geben Sie** die Formel für $P_A(B)$ **an**.`, l: R`$P_A(B)=\frac{P(A\cap B)}{P(A)}$`, min: .5 },
      { a: R`Es ist $P(A)=0,5$ und $P(A\cap B)=0,2$. **Berechnen Sie** $P_A(B)$.`, l: R`$0,4$`, w: R`$\frac{0,2}{0,5}=0,4$`, p: '0.2/0.5', min: 1 },
      { a: R`Was bedeutet $P_A(B)$ in Worten?`, l: R`Wahrscheinlichkeit von $B$ unter der Bedingung $A$`, min: .5 },
      { a: R`Es ist $P(A)=0,3$ und $P_A(B)=0,8$. **Berechnen Sie** $P(A\cap B)$.`, l: R`$0,24$`, w: R`$0,3\cdot0,8=0,24$`, p: '0.3*0.8', min: 1 },
    ],
    [
      { a: R`**Bestimmen Sie** $P_A(B)$.`, l: R`$\frac{10}{40}=0,25$`, w: R`nur die Zeile $A$ zählt`, p: '10/40', min: 1, bild: feld('$10$', '$30$', '$40$', '$20$', '$40$', '$60$', '$30$', '$70$', '$100$') },
      { a: R`Ein Würfel zeigt eine gerade Zahl. Wie groß ist die Wahrscheinlichkeit, dass es eine $6$ ist?`, l: R`$\frac{1}{3}$`, w: R`nur noch $2$, $4$ und $6$ möglich`, p: 'B(1,3)', min: 1 },
      { a: R`Wo steht $P_A(B)$ im Baumdiagramm, das mit $A$ und $\overline{A}$ beginnt?`, l: R`am Ast von $A$ nach $B$ (zweite Stufe)`, min: .5 },
      { a: R`Ist $P_A(B)$ immer gleich $P_B(A)$? **Begründen Sie** mit der Formel.`, l: R`Nein, einmal teilt man durch $P(A)$, einmal durch $P(B)$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Von $30$ Jugendlichen spielen $12$ ein Instrument, davon singen $3$ im Chor. Wie viel Prozent der Instrumentalisten singen?`, l: R`$25 %$`, w: R`$\frac{3}{12}=\frac{1}{4}$`, p: '3/12*100', min: 1 },
      { a: R`„$90 %$ der Kranken haben ein positives Testergebnis.“ Welche Schreibweise passt? ($K$ krank, $T$ positiv)`, wahl: [R`$P_K(T)=0,9$`, R`$P_T(K)=0,9$`, R`$P(K\cap T)=0,9$`], l: R`A: $P_K(T)=0,9$`, w: 'Bedingung: krank', p: "'P_K(T)=0,9'", min: 1, afb: 2 },
      { a: R`Es ist $P_A(B)=0,7$. **Bestimmen Sie** $P_A(\overline{B})$.`, l: R`$0,3$`, w: R`$1-0,7=0,3$`, p: '1-0.7', min: .5 },
      { a: R`$P(A\cap B)=0,12$ und $P_A(B)=0,6$. **Berechnen Sie** $P(A)$.`, l: R`$0,2$`, w: R`$0,12:0,6=0,2$`, p: '0.12/0.6', min: 1 },
    ],
  ] },
  { id: 'unabhaengig', name: 'Unabhängigkeit', saetze: [
    [
      { a: R`Mit welcher Gleichung prüft man, ob $A$ und $B$ stochastisch unabhängig sind?`, l: R`$P(A\cap B)=P(A)\cdot P(B)$`, min: .5 },
      { a: R`$P(A)=0,5$, $P(B)=0,4$, $P(A\cap B)=0,2$. Sind $A$ und $B$ unabhängig?`, l: R`Ja, denn $0,5\cdot0,4=0,2$.`, p: 'Rational(\'0.5\')*Rational(\'0.4\')==Rational(\'0.2\')', min: 1 },
      { a: R`$A$ und $B$ sind unabhängig, $P(A)=0,3$, $P(B)=0,6$. **Berechnen Sie** $P(A\cap B)$.`, l: R`$0,18$`, p: '0.3*0.6', min: .5 },
      { a: R`Eine faire Münze zeigte fünfmal Kopf. Ist Zahl beim nächsten Wurf wahrscheinlicher?`, l: R`Nein, die Würfe sind unabhängig: weiter $\frac{1}{2}$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Prüfen Sie:** Sind $A$ und $B$ unabhängig?`, l: R`Nein, denn $0,5\cdot0,6=0,3\neq0,4$.`, p: 'Rational(\'0.5\')*Rational(\'0.6\')==Rational(\'0.4\')', min: 1.5, bild: feld('$0,4$', '$0,1$', '$0,5$', '$0,2$', '$0,3$', '$0,5$', '$0,6$', '$0,4$', '$1$') },
      { a: R`**Ergänzen Sie:** Sind $A$ und $B$ unabhängig, dann gilt $P_A(B)=$ …`, l: R`$P(B)$`, min: .5 },
      { a: R`$A$ und $B$ sind unabhängig, $P(A)=0,5$, $P(A\cap B)=0,35$. **Bestimmen Sie** $P(B)$.`, l: R`$0,7$`, w: R`$0,35:0,5=0,7$`, p: '0.35/0.5', min: 1 },
    ],
    [
      { a: R`Zweimal Ziehen **ohne** Zurücklegen aus einer Urne: Sind „1. Kugel rot“ und „2. Kugel rot“ unabhängig?`, l: 'Nein, der erste Zug verändert den Inhalt der Urne.', min: 1 },
      { a: R`Es ist $P(B)=0,4$ und $P_A(B)=0,7$. Sind $A$ und $B$ unabhängig?`, l: R`Nein, denn $P_A(B)\neq P(B)$.`, p: '4/10==7/10', min: .5 },
      { a: R`Ein Würfel wird geworfen: $A$ „gerade“, $B$ „kleiner als $3$“. **Berechnen Sie** $P(A)\cdot P(B)$ und $P(A\cap B)$.`, l: R`beides $\frac{1}{6}$, also unabhängig`, w: R`$\frac{1}{2}\cdot\frac{1}{3}=\frac{1}{6}$, $A\cap B=\{2\}$`, p: 'B(3,6)*B(2,6)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'erwartungswert', name: 'Erwartungswert', saetze: [
    [
      { a: R`**Berechnen Sie** den Erwartungswert von $X$.`, l: R`$E(X)=2$`, w: R`$0+0,6+0,4+1=2$`, p: '0*0.1+1*0.6+2*0.2+10*0.1', min: 1,
        bild: { tabelle: [['$x$', '$0$', '$1$', '$2$', '$10$'], ['$P(X=x)$', '$0,1$', '$0,6$', '$0,2$', '$0,1$']] } },
      { a: R`Wie berechnet man den Erwartungswert einer Zufallsgröße?`, l: 'jeden Wert mit seiner Wahrscheinlichkeit multiplizieren, addieren', min: .5 },
      { a: R`Wann heißt ein Glücksspiel fair?`, l: 'wenn der erwartete Gewinn (abzüglich Einsatz) null ist', min: .5 },
      { a: R`Ein Los kostet $2 €$. Mit Wahrscheinlichkeit $\frac{1}{10}$ gewinnt man $15 €$, sonst nichts. Lohnt es sich auf Dauer?`, l: R`Nein, die erwartete Auszahlung ist nur $1,50 €$.`, p: 'B(1,10)*15>2', min: 1, afb: 2 },
    ],
    [
      { a: R`Bei einem Glücksrad erhält man $6 €$ mit Wahrscheinlichkeit $\frac{1}{3}$, sonst $0 €$. **Berechnen Sie** die erwartete Auszahlung.`, l: R`$2 €$`, w: R`$\frac{1}{3}\cdot6=2$`, p: 'B(1,3)*6', min: .5 },
      { a: R`Bei einem Spiel gewinnt man $3 €$ oder verliert $1 €$, je mit Wahrscheinlichkeit $\frac{1}{2}$. **Berechnen Sie** den erwarteten Gewinn.`, l: R`$1 €$`, w: R`$\frac{1}{2}\cdot3-\frac{1}{2}\cdot1=1$`, p: 'B(1,2)*3+B(1,2)*(-1)', min: 1 },
      { a: R`Der erwartete Gewinn pro Spiel ist $-0,50 €$. Was erwartet man nach $40$ Spielen?`, l: R`$20 €$ Verlust`, w: R`$40\cdot(-0,50)=-20$`, p: '40*0.5', min: 1 },
      { a: R`Der Erwartungswert beim Würfeln ist $3,5$. Mai sagt: „Dann kommt $3,5$ am häufigsten.“ Hat Mai recht?`, l: R`Nein, $3,5$ ist der Mittelwert auf lange Sicht.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist die Verteilung von $X$. **Berechnen Sie** den Erwartungswert.`, l: R`$E(X)=1,2$`, w: R`$0,4+0,8=1,2$`, p: '0*0.2+1*0.4+2*0.4', min: 1,
        bild: { saeulen: { werte: { 0: .2, 1: .4, 2: .4 }, schritt: .1, ny: '$P(X=k)$' } } },
      { a: R`Ein Spiel zahlt mit Wahrscheinlichkeit $\frac{1}{4}$ genau $12 €$, sonst nichts. Welcher Einsatz ist fair?`, l: R`$3 €$`, w: R`$\frac{1}{4}\cdot12=3$`, p: 'B(1,4)*12', min: 1 },
      { a: R`$X$ nimmt die Werte $0$ und $10$ an, es ist $E(X)=4$. **Bestimmen Sie** $P(X=10)$.`, l: R`$0,4$`, w: R`$10\cdot p=4$`, p: '4/10', min: 1, afb: 2 },
      { a: R`Alle Werte einer Zufallsgröße werden verdoppelt. Wie ändert sich der Erwartungswert?`, l: 'Er verdoppelt sich.', min: .5 },
    ],
  ] },
] });
})();

/* Mathe Q1 – Binomialverteilung. Datenformat: README.md */
'use strict';
WARMUP.thema('mq1-stochastik', { unterthemen: [
  { id: 'streuung', name: R`Lage- und Streumaße`, saetze: [
    [
      { a: R`**Berechnen Sie** den Mittelwert der Daten $2$; $4$; $4$; $10$.`, l: R`$5$`, w: R`$20:4=5$`, p: '(2+4+4+10)/4', min: .5 },
      { a: R`**Bestimmen Sie** den Median der Daten $3$; $9$; $5$; $7$; $4$.`, l: R`$5$`, w: R`sortiert: $3; 4; 5; 7; 9$`, p: 'median(3,9,5,7,4)', min: .5 },
      { a: R`Was gibt die Standardabweichung einer Datenreihe an?`, l: 'wie stark die Daten um den Mittelwert streuen', min: .5 },
      { a: R`Der größte Wert einer Datenreihe wird verzehnfacht. Was ändert sich stärker, Mittelwert oder Median?`, l: 'der Mittelwert, der Median reagiert kaum auf Ausreißer', min: 1, afb: 2 },
    ],
    [
      { a: R`Zehn Personen nennen die Anzahl ihrer Geschwister. **Berechnen Sie** den Mittelwert.`, l: R`$0,9$`, w: R`$\frac{0\cdot3+1\cdot5+2\cdot2}{10}=0,9$`, p: '(0*3+1*5+2*2)/10', min: 1,
        bild: { saeulen: { werte: { 0: 3, 1: 5, 2: 2 }, schritt: 1, ny: 'Personen' } } },
      { a: R`**Bestimmen Sie** die Spannweite der Daten $12$; $7$; $20$; $9$.`, l: R`$13$`, w: R`$20-7=13$`, p: 'max(12,7,20,9)-min(12,7,20,9)', min: .5 },
      { a: R`Eine Datenreihe hat die Varianz $16$. **Geben Sie** die Standardabweichung **an**.`, l: R`$4$`, w: R`$\sqrt{16}=4$`, p: 'sqrt(16)', min: .5 },
      { a: R`Reihe A: $4; 5; 6$. Reihe B: $1; 5; 9$. Welche Reihe hat die größere Standardabweichung?`, l: R`B, die Werte liegen weiter vom Mittelwert $5$ entfernt.`, min: 1 },
    ],
    [
      { a: R`**Berechnen Sie** die Varianz der Daten $1$; $1$; $5$; $5$.`, l: R`$4$`, w: R`Mittelwert $3$, jede Abweichung zum Quadrat ist $4$.`, p: '((1-3)**2+(1-3)**2+(5-3)**2+(5-3)**2)/4', min: 1.5 },
      { a: R`Der Mittelwert von fünf Zahlen ist $4$. **Geben Sie** ihre Summe **an**.`, l: R`$20$`, p: '5*4', min: .5 },
      { a: R`Alle Werte einer Datenreihe werden um $10$ erhöht. Wie ändern sich Mittelwert und Standardabweichung?`, l: R`Mittelwert $+10$, Standardabweichung bleibt gleich.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'erwartungswert', name: R`Zufallsgröße, Erwartungswert`, saetze: [
    [
      { a: R`**Berechnen Sie** den Erwartungswert von $X$.`, l: R`$E(X)=1,3$`, w: R`$0+0,3+1=1,3$`, p: '0*0.5+1*0.3+5*0.2', min: 1,
        bild: { tabelle: [['$x$', '$0$', '$1$', '$5$'], ['$P(X=x)$', '$0,5$', '$0,3$', '$0,2$']] } },
      { a: R`$X$ nimmt nur die Werte $1$, $2$ und $3$ an. $P(X=1)=0,2$, $P(X=2)=0,5$. **Bestimmen Sie** $P(X=3)$.`, l: R`$0,3$`, w: R`Summe aller Wahrscheinlichkeiten: $1$`, p: '1-0.2-0.5', min: .5 },
      { a: R`Was gibt der Erwartungswert einer Zufallsgröße an?`, l: 'den Mittelwert, den man auf lange Sicht erwartet', min: .5 },
      { a: R`Ein Spiel hat den Erwartungswert der Auszahlung $2,50 €$. Welcher Einsatz macht es fair?`, l: R`$2,50 €$`, w: 'fair: Einsatz = erwartete Auszahlung', p: '2.5', min: .5 },
    ],
    [
      { a: R`Einsatz $1 €$. Mit Wahrscheinlichkeit $\frac{1}{4}$ erhält man $4 €$, sonst nichts. Ist das Spiel fair?`, l: R`Ja, die erwartete Auszahlung ist $\frac{1}{4}\cdot4 €=1 €$.`, p: 'B(1,4)*4==1', min: 1 },
      { a: R`**Berechnen Sie** den Erwartungswert der Augenzahl beim normalen Würfel.`, l: R`$3,5$`, w: R`$\frac{1+2+3+4+5+6}{6}=\frac{21}{6}$`, p: 'sum(range(1,7))/6', min: 1 },
      { a: R`Was ordnet eine Zufallsgröße jedem Ergebnis eines Zufallsexperiments zu?`, l: 'eine Zahl', min: .5 },
      { a: R`Einsatz $2 €$, Gewinnwahrscheinlichkeit $\frac{1}{5}$, sonst keine Auszahlung. Welche Auszahlung macht das Spiel fair?`, l: R`$10 €$`, w: R`$\frac{1}{5}\cdot a=2$`, p: 'loese(B(1,5)*a-2,a)', min: 1, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist die Verteilung von $X$. **Bestimmen Sie** $P(X\geq1)$.`, l: R`$0,8$`, w: R`$0,5+0,3=0,8$`, p: '0.5+0.3', min: .5,
        bild: { saeulen: { werte: { 0: .2, 1: .5, 2: .3 }, schritt: .1, ny: '$P(X=k)$' } } },
      { a: R`Kann der Erwartungswert ein Wert sein, den die Zufallsgröße nie annimmt?`, l: R`Ja, z. B. $3,5$ beim Würfel.`, min: .5 },
      { a: R`$X$ nimmt $0$ und $2$ je mit Wahrscheinlichkeit $0,5$ an. **Berechnen Sie** Erwartungswert und Varianz.`, l: R`$E(X)=1$, $V(X)=1$`, w: R`$0,5\cdot(0-1)^2+0,5\cdot(2-1)^2=1$`, p: '(0.5*0+0.5*2,0.5*(0-1)**2+0.5*(2-1)**2)', min: 1.5 },
      { a: R`Ein Spiel hat den erwarteten Gewinn $-0,20 €$. Welchen Verlust erwartet man bei $100$ Spielen?`, l: R`$20 €$`, w: R`$100\cdot0,20=20$`, p: '100*0.2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'binomialkoeffizient', name: 'Binomialkoeffizient', saetze: [
    [
      { a: R`Was gibt $\binom{n}{k}$ an?`, l: R`die Anzahl der Möglichkeiten, $k$ aus $n$ Objekten auszuwählen`, w: 'ohne Reihenfolge, ohne Wiederholung', min: .5 },
      { a: R`**Berechnen Sie** $\binom{5}{2}$.`, l: R`$10$`, w: R`$\frac{5\cdot4}{2}=10$`, p: 'binomial(5,2)', min: 1 },
      { a: R`**Geben Sie** $\binom{7}{0}$ und $\binom{7}{1}$ **an**.`, l: R`$1$ und $7$`, p: '(binomial(7,0),binomial(7,1))', min: .5 },
      { a: R`Sechs Personen geben sich alle einmal die Hand. Wie oft werden Hände geschüttelt?`, l: R`$15$-mal`, w: R`$\binom{6}{2}=\frac{6\cdot5}{2}$`, p: 'binomial(6,2)', min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Binomialkoeffizient ist genauso groß wie $\binom{20}{3}$?`, wahl: [R`$\binom{20}{17}$`, R`$\binom{17}{3}$`, R`$\binom{3}{20}$`], l: R`A: $\binom{20}{17}$`, w: R`$3$ auswählen heißt $17$ nicht auswählen.`, min: 1 },
      { a: R`**Berechnen Sie** $\binom{10}{9}$.`, l: R`$10$`, w: R`$\binom{10}{9}=\binom{10}{1}$`, p: 'binomial(10,9)', min: .5 },
      { a: R`**Berechnen Sie** $\binom{6}{3}$.`, l: R`$20$`, w: R`$\frac{6\cdot5\cdot4}{3\cdot2\cdot1}=20$`, p: 'binomial(6,3)', min: 1 },
      { a: R`Wie viele Pfade mit genau $2$ Treffern hat ein Baum mit $4$ Stufen (Treffer | Niete)?`, l: R`$6$`, w: R`$\binom{4}{2}=6$`, p: 'binomial(4,2)', min: 1 },
    ],
    [
      { a: R`**Geben Sie** $\binom{n}{k}$ mit Fakultäten **an**.`, l: R`$\frac{n!}{k!\cdot(n-k)!}$`, min: .5 },
      { a: R`Aus $8$ Personen werden $2$ für ein Team ausgewählt. Wie viele Möglichkeiten gibt es?`, l: R`$28$`, w: R`$\frac{8\cdot7}{2}=28$`, p: 'binomial(8,2)', min: 1 },
      { a: R`Für welches $n$ gilt $\binom{n}{1}=12$?`, l: R`$n=12$`, w: R`$\binom{n}{1}=n$`, p: '12', min: .5 },
      { a: R`Rosa wählt $2$ aus $5$ Büchern und rechnet $5\cdot4=20$ Möglichkeiten. **Korrigieren Sie**.`, l: R`$20:2=10$, die Reihenfolge spielt keine Rolle.`, p: 'binomial(5,2)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'bernoulli', name: 'Bernoulli-Kette und Formel', saetze: [
    [
      { a: R`**Nennen Sie** die Bedingungen für eine Bernoulli-Kette.`, l: R`nur Treffer oder Niete, $p$ immer gleich, Durchführungen unabhängig`, min: .5 },
      { a: R`**Geben Sie** die Formel für $P(X=k)$ bei einer Bernoulli-Kette **an**.`, l: R`$\binom{n}{k}\cdot p^k\cdot(1-p)^{n-k}$`, min: 1 },
      { a: R`**Stellen Sie** den Term für $P(X=4)$ **auf**: $n=10$, $p=0,3$.`, l: R`$\binom{10}{4}\cdot0,3^4\cdot0,7^6$`, min: 1 },
      { a: R`Eine Münze wird $3$-mal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für genau einmal Kopf.`, l: R`$\frac{3}{8}$`, w: R`$3\cdot(\frac{1}{2})^3=\frac{3}{8}$`, p: 'binomial(3,1)*B(1,2)**3', min: 1 },
    ],
    [
      { a: R`Aus einer Urne wird $4$-mal **ohne** Zurücklegen gezogen. Ist das eine Bernoulli-Kette?`, l: R`Nein, die Züge sind nicht unabhängig voneinander.`, min: .5 },
      { a: R`$P(X=k)=\binom{8}{3}\cdot0,4^3\cdot0,6^5$. **Lesen Sie** $n$, $p$ und $k$ **ab**.`, l: R`$n=8$, $p=0,4$, $k=3$`, p: '(8,0.4,3)', min: .5 },
      { a: R`**Ergänzen Sie** die Lücke: $\binom{12}{5}\cdot0,2^5\cdot0,8^{…}$`, l: R`$7$`, w: R`$12-5=7$ Nieten`, p: '12-5', min: .5 },
      { a: R`Wofür steht der Faktor $\binom{n}{k}$ in der Bernoulli-Formel?`, l: R`für die Anzahl der Pfade mit genau $k$ Treffern`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechnen Sie** die Wahrscheinlichkeit für genau einen Treffer.`, l: R`$0,32$`, w: R`$2\cdot0,2\cdot0,8=0,32$`, p: '2*0.2*0.8', min: 1,
        bild: { baum: [['T', '0,2', [['T', '0,2'], ['N', '0,8']]], ['N', '0,8', [['T', '0,2'], ['N', '0,8']]]] } },
      { a: R`Ein Würfel wird $5$-mal geworfen. Welcher Term gehört zu „genau zwei Sechsen“?`, wahl: [R`$(\frac{1}{6})^2\cdot(\frac{5}{6})^3$`, R`$\binom{5}{2}\cdot(\frac{1}{6})^2\cdot(\frac{5}{6})^3$`, R`$\binom{5}{2}\cdot(\frac{1}{6})^3\cdot(\frac{5}{6})^2$`], l: R`B: $\binom{5}{2}$ Pfade, $2$ Treffer, $3$ Nieten`, min: 1 },
      { a: R`Bernoulli-Kette mit $n=2$ und $p=0,1$. **Berechnen Sie** $P(X=0)$.`, l: R`$0,81$`, w: R`$0,9^2=0,81$`, p: '(1-0.1)**2', min: 1 },
      { a: R`**Geben Sie** für eine Bernoulli-Kette der Länge $n$ einen Term für $P(X=n)$ **an**.`, l: R`$p^n$`, w: 'nur Treffer, ein einziger Pfad', p: 'p**n', min: .5 },
    ],
    [
      { a: R`Ein Test hat $10$ Fragen mit je $4$ Antworten, eine ist richtig. Jemand rät. **Geben Sie** $n$ und $p$ **an**.`, l: R`$n=10$, $p=\frac{1}{4}$`, p: '(10,B(1,4))', min: .5 },
      { a: R`Bernoulli-Kette mit $n=4$ und $p=\frac{1}{2}$. **Berechnen Sie** $P(X=2)$.`, l: R`$\frac{3}{8}$`, w: R`$\frac{6}{16}=\frac{3}{8}$`, p: 'binomial(4,2)*B(1,2)**4', min: 1 },
      { a: R`Welche Werte kann die Trefferzahl $X$ bei $n=6$ annehmen?`, l: R`$0; 1; 2; 3; 4; 5; 6$`, p: '(0,1,2,3,4,5,6)', min: .5 },
      { a: R`Karim berechnet $P(X=1)$ für $n=3$, $p=0,1$ als $0,1\cdot0,9^2$. **Nennen Sie** seinen Fehler.`, l: R`Faktor $\binom{3}{1}=3$ fehlt, es gibt drei Pfade.`, p: 'binomial(3,1)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'kenngroessen', name: 'μ und σ', saetze: [
    [
      { a: R`**Geben Sie** die Formeln für $\mu$ und $\sigma$ der Binomialverteilung **an**.`, l: R`$\mu=n\cdot p$, $\sigma=\sqrt{n\cdot p\cdot(1-p)}$`, p: '(n*p,sqrt(n*p*(1-p)))', min: .5 },
      { a: R`$X$ ist binomialverteilt mit $n=50$ und $p=0,2$. **Berechnen Sie** $\mu$.`, l: R`$\mu=10$`, p: '50*0.2', min: .5 },
      { a: R`$X$ ist binomialverteilt mit $n=100$ und $p=0,5$. **Berechnen Sie** $\sigma$.`, l: R`$\sigma=5$`, w: R`$\sqrt{100\cdot0,5\cdot0,5}=\sqrt{25}$`, p: 'sqrt(100*0.5*0.5)', min: 1 },
      { a: R`Bei einer Binomialverteilung ist $\mu=12$ und $p=0,3$. **Bestimmen Sie** $n$.`, l: R`$n=40$`, w: R`$12:0,3=40$`, p: '12/0.3', min: 1 },
    ],
    [
      { a: R`Gezeigt ist eine Binomialverteilung mit $n=5$. Welches $p$ passt?`, wahl: [R`$p=0,2$`, R`$p=0,4$`, R`$p=0,6$`], l: R`B: $p=0,4$`, w: R`Der höchste Wert liegt bei $\mu=5\cdot0,4=2$.`, p: '2/5', min: 1, afb: 2,
        bild: { saeulen: { werte: { 0: .08, 1: .26, 2: .35, 3: .23, 4: .08, 5: .01 }, schritt: .1, ny: '$P(X=k)$' } } },
      { a: R`$X$ ist binomialverteilt mit $n=100$ und $p=0,1$. **Berechnen Sie** $\sigma$.`, l: R`$\sigma=3$`, w: R`$\sqrt{100\cdot0,1\cdot0,9}=\sqrt{9}$`, p: 'sqrt(100*0.1*0.9)', min: 1 },
      { a: R`Für welches $p$ ist eine Binomialverteilung symmetrisch?`, l: R`$p=0,5$`, min: .5 },
      { a: R`Ein Würfel wird $60$-mal geworfen. Wie viele Sechsen erwarten Sie?`, l: R`$10$`, w: R`$60\cdot\frac{1}{6}=10$`, p: '60*B(1,6)', min: .5 },
    ],
    [
      { a: R`Eine Binomialverteilung hat $\mu=50$ und $\sigma=5$. **Geben Sie** das Intervall $[\mu-\sigma;\mu+\sigma]$ **an**.`, l: R`$[45;55]$`, p: 'V(50-5,50+5)', min: .5 },
      { a: R`$X$ ist binomialverteilt mit $n=36$ und $p=0,5$. **Berechnen Sie** $\mu$ und $\sigma$.`, l: R`$\mu=18$, $\sigma=3$`, w: R`$\sqrt{36\cdot0,25}=3$`, p: '(36*0.5,sqrt(36*0.5*0.5))', min: 1 },
      { a: R`Was beschreibt $\sigma$ im Histogramm einer Binomialverteilung?`, l: R`wie breit die Verteilung um $\mu$ streut`, min: .5 },
      { a: R`$n$ wird vervierfacht, $p$ bleibt gleich. Wie ändern sich $\mu$ und $\sigma$?`, l: R`$\mu$ vervierfacht sich, $\sigma$ verdoppelt sich.`, w: R`$\sqrt{4}=2$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'mindestens', name: R`Mindestens, höchstens`, saetze: [
    [
      { a: R`**Schreiben Sie** „weniger als $5$ Treffer“ mit $X$ und $\leq$.`, l: R`$X\leq4$`, p: "'X\\\\leq4'", min: .5 },
      { a: R`**Ergänzen Sie:** $P(X\geq1)=1-$ …`, l: R`$P(X=0)$`, w: 'Gegenereignis: kein Treffer', min: .5 },
      { a: R`Bernoulli-Kette mit $n=2$ und $p=0,3$. **Berechnen Sie** die Wahrscheinlichkeit für mindestens einen Treffer.`, l: R`$0,51$`, w: R`$1-0,7^2=0,51$`, p: '1-(1-0.3)**2', min: 1 },
      { a: R`Es ist $P(X\leq3)=0,65$. **Bestimmen Sie** $P(X\geq4)$.`, l: R`$0,35$`, w: R`$1-0,65=0,35$`, p: '1-0.65', min: 1 },
    ],
    [
      { a: R`Es ist $P(X\leq4)=0,7$ und $P(X\leq3)=0,5$. **Bestimmen Sie** $P(X=4)$.`, l: R`$0,2$`, w: R`$0,7-0,5=0,2$`, p: '0.7-0.5', min: 1 },
      { a: R`**Ergänzen Sie:** $P(3\leq X\leq6)=P(X\leq6)-$ …`, l: R`$P(X\leq2)$`, p: "'P(X\\\\leq2)'", min: 1 },
      { a: R`**Schreiben Sie** „mehr als $7$ Treffer“ mit $X$ und $\geq$.`, l: R`$X\geq8$`, p: "'X\\\\geq8'", min: .5 },
      { a: R`Lian rechnet $P(X\geq5)=1-P(X\leq5)$. **Korrigieren Sie**.`, l: R`$1-P(X\leq4)$`, w: R`$X=5$ gehört zu „mindestens $5$“.`, p: "'1-P(X\\\\leq4)'", min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** $P(X=2)$ aus der kumulierten Tabelle.`, l: R`$0,4$`, w: R`$0,8-0,4=0,4$`, p: '0.8-0.4', min: 1,
        bild: { tabelle: [['$k$', '$0$', '$1$', '$2$', '$3$'], [R`$P(X\leq k)$`, '$0,1$', '$0,4$', '$0,8$', '$1$']] } },
      { a: R`Welche Trefferzahlen gehören bei $n=5$ zu „mindestens $3$“?`, l: R`$3$, $4$ und $5$`, p: '(3,4,5)', min: .5 },
      { a: R`Trefferwahrscheinlichkeit $0,1$. **Geben Sie** für $n$ Versuche einen Term für „mindestens ein Treffer“ **an**.`, l: R`$1-0,9^n$`, p: '1-(1-0.1)**n', min: 1, afb: 2 },
      { a: R`Eine Münze wird $3$-mal geworfen. **Berechnen Sie** die Wahrscheinlichkeit für höchstens zweimal Kopf.`, l: R`$\frac{7}{8}$`, w: R`$1-(\frac{1}{2})^3$`, p: '1-B(1,2)**3', min: 1 },
    ],
  ] },
  { id: 'hypergeometrisch', name: 'Hypergeometrische Verteilung', n: 'eN', saetze: [
    [
      { a: R`Welches Ziehen beschreibt die hypergeometrische Verteilung: mit oder ohne Zurücklegen?`, l: R`ohne Zurücklegen`, min: .5 },
      { a: R`Urne: $4$ rote, $6$ blaue Kugeln. $3$ werden ohne Zurücklegen gezogen. **Geben Sie** einen Term für „genau $2$ rote“ **an**.`, l: R`$\frac{\binom{4}{2}\cdot\binom{6}{1}}{\binom{10}{3}}$`, min: 1.5 },
      { a: R`Von $5$ Losen gewinnen $2$. Sie ziehen $2$ Lose auf einmal. **Berechnen Sie** die Wahrscheinlichkeit für zwei Gewinne.`, l: R`$\frac{1}{10}$`, w: R`$\frac{2}{5}\cdot\frac{1}{4}=\frac{1}{10}$`, p: 'binomial(2,2)*binomial(3,0)/binomial(5,2)', min: 1 },
      { a: R`Wann darf man beim Ziehen ohne Zurücklegen näherungsweise mit der Binomialverteilung rechnen?`, l: 'wenn die Gesamtzahl viel größer als die Stichprobe ist', w: R`$p$ ändert sich dann kaum.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Unter $20$ Teilen sind $5$ defekt. $4$ werden ohne Zurücklegen gezogen. Wie viele defekte erwartet man?`, l: R`$1$`, w: R`$4\cdot\frac{5}{20}=1$`, p: '4*B(5,20)', min: 1 },
      { a: R`Beim Lotto „6 aus 49“: **Geben Sie** einen Term für „genau $4$ Richtige“ **an**.`, l: R`$\frac{\binom{6}{4}\cdot\binom{43}{2}}{\binom{49}{6}}$`, w: R`$4$ der $6$ richtigen, $2$ der $43$ falschen Zahlen`, min: 1.5, afb: 2 },
      { a: R`In $P(X=1)=\frac{\binom{3}{1}\cdot\binom{7}{4}}{\binom{10}{5}}$: Wie viele Objekte gibt es, wie viele werden gezogen?`, l: R`$10$ Objekte, $5$ werden gezogen`, p: '(3+7,1+4)', min: 1 },
    ],
  ] },
] });

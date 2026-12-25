/* Mathe 10 – Exponentialfunktionen. Datenformat: README.md */
'use strict';
WARMUP.thema('m10-exponential', { unterthemen: [
  { id: 'faktor', name: 'Wachstumsfaktor und Prozent', saetze: [
    [
      { a: R`Ein Bestand wächst jedes Jahr um $5 %$. **Gib** den Wachstumsfaktor $a$ **an**.`, l: R`$a=1,05$`, w: R`$1+0,05$`, p: '1+5/100', min: .5 },
      { a: R`Ein Bestand nimmt jede Stunde um $20 %$ ab. **Gib** den Wachstumsfaktor $a$ **an**.`, l: R`$a=0,8$`, w: R`$1-0,2$`, p: '1-20/100', min: .5 },
      { a: R`Der Wachstumsfaktor ist $a=1,3$. Um wie viel Prozent ändert sich der Bestand je Schritt?`, l: R`Er wächst um $30 %$.`, p: '(1.3-1)*100', min: .5 },
      { a: R`Eine Größe nimmt je Schritt um $3 %$ ab. Pia schreibt $a=0,3$. **Korrigiere**.`, l: R`$a=0,97$`, w: R`Es bleiben $97 %$ übrig.`, p: '1-3/100', min: 1, afb: 2 },
    ],
    [
      { a: R`$200 €$ wachsen jedes Jahr um $10 %$. Wie viel Euro sind es nach zwei Jahren?`, l: R`$242 €$`, w: R`$200\cdot 1,1=220$, $220\cdot 1,1=242$`, p: '200*(1+10/100)**2', min: 1 },
      { a: R`Der Wachstumsfaktor ist $a=0,75$. Um wie viel Prozent ändert sich der Bestand je Schritt?`, l: R`Er nimmt um $25 %$ ab.`, p: '(1-0.75)*100', min: .5 },
      { a: R`Für welche Wachstumsfaktoren $a$ nimmt ein Bestand zu?`, l: R`für $a>1$`, p: "'a>1'", min: .5 },
      { a: R`Ein Bestand verdoppelt sich in jedem Schritt. Um wie viel Prozent wächst er je Schritt?`, l: R`um $100 %$`, w: R`$a=2=1+1$`, p: '(2-1)*100', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Guthaben wächst jährlich um $2 %$. Welcher Wachstumsfaktor passt?`, wahl: [R`$a=1,2$`, R`$a=1,02$`, R`$a=0,02$`], l: R`B: $a=1,02$`, p: '1+2/100', min: .5 },
      { a: R`Ein Bestand fällt in einem Schritt von $80$ auf $60$. **Bestimme** den Wachstumsfaktor.`, l: R`$a=0,75$`, w: R`$60:80$`, p: '60/80', min: 1 },
      { a: R`Anfangswert $1000$, Wachstumsfaktor $0,9$: Wie groß ist der Bestand nach zwei Schritten?`, l: R`$810$`, w: R`$1000\cdot 0,9^2$`, p: '1000*0.9**2', min: 1 },
      { a: R`Ein Preis steigt um $10 %$ und sinkt danach um $10 %$. Ist er wieder so hoch wie am Anfang?`, l: R`Nein, er liegt $1 %$ darunter.`, w: R`$1,1\cdot 0,9=0,99$`, p: '(1+10/100)*(1-10/100)==1', min: 1, afb: 2 },
    ],
  ] },
  { id: 'vergleich', name: 'Linear oder exponentiell?', saetze: [
    [
      { a: R`Wächst $y$ linear oder exponentiell? **Begründe** kurz.`, l: R`exponentiell, immer mal $2$`, p: '20/10', min: .5, bild: { tabelle: [['$x$', '$0$', '$1$', '$2$', '$3$'], ['$y$', '$5$', '$10$', '$20$', '$40$']] } },
      { a: R`Woran erkennst du lineares Wachstum in einer Tabelle mit gleichen $x$-Schritten?`, l: R`Die Differenz benachbarter $y$-Werte ist immer gleich.`, min: .5 },
      { a: R`Eine Kerze wird jede Stunde $2 cm$ kürzer. Nimmt ihre Höhe linear oder exponentiell ab?`, l: 'linear', w: 'Je Stunde immer derselbe Betrag', min: .5 },
      { a: R`Die Folge wächst exponentiell: $2$; $6$; $18$; … **Nenne** die nächste Zahl.`, l: R`$54$`, w: R`immer mal $3$`, p: '18*(6/2)', min: .5 },
    ],
    [
      { a: R`Wächst $y$ linear oder exponentiell? **Begründe** kurz.`, l: R`linear, immer plus $3$`, p: '7-4', min: .5, bild: { tabelle: [['$x$', '$0$', '$1$', '$2$', '$3$'], ['$y$', '$4$', '$7$', '$10$', '$13$']] } },
      { a: R`Die Folge nimmt exponentiell ab: $80$; $40$; $20$; … **Nenne** die nächste Zahl.`, l: R`$10$`, w: R`immer mal $0,5$`, p: '20*40/80', min: .5 },
      { a: R`Ein Auto verliert jedes Jahr $15 %$ seines Wertes. Ist die Abnahme linear oder exponentiell?`, l: R`exponentiell, jedes Jahr mal $0,85$`, p: '1-15/100', min: 1 },
      { a: R`Welche Funktion hat für sehr große $x$ die größeren Werte: $f(x)=100x$ oder $g(x)=2^x$?`, l: R`$g$, exponentielles Wachstum überholt jedes lineare.`, w: R`z. B. $x=10$: $1000<1024$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Graph zeigt exponentielles Wachstum, der durch $A$ oder der durch $B$?`, l: R`der durch $A$`, w: R`Je Schritt verdoppelt sich $y$.`, min: .5, bild: { graph: { x: [-3, 4], y: [-1, 6], geraden: [[.5, 2.5]], f: [(x) => 2 ** x], punkte: { A: [2, 4], B: [-2, 1.5] } } } },
      { a: R`**Ergänze:** Bei exponentiellem Wachstum ist bei gleichen Schritten der … benachbarter Werte immer gleich.`, l: 'Quotient', min: .5 },
      { a: R`In ein Becken laufen jede Minute $50 l$ Wasser. Wächst die Wassermenge linear oder exponentiell?`, l: 'linear', w: 'Je Minute kommt derselbe Betrag dazu.', min: .5 },
      { a: R`Ein Bestand wächst in der ersten Stunde von $10$ auf $20$. Wie groß ist er nach zwei Stunden bei linearem, wie groß bei exponentiellem Wachstum?`, l: R`linear $30$, exponentiell $40$`, w: R`plus $10$ oder mal $2$`, p: '20+(20-10),20*20/10', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'funktion', name: 'Funktionsgleichung und Graph', saetze: [
    [
      { a: R`Was bedeuten $c$ und $a$ in $f(x)=c\cdot a^x$?`, l: R`$c$ ist der Anfangswert $f(0)$, $a$ der Wachstumsfaktor.`, min: .5 },
      { a: R`**Berechne** $f(0)$ und $f(2)$ für $f(x)=3\cdot 2^x$.`, l: R`$f(0)=3$, $f(2)=12$`, w: R`$3\cdot 2^2$`, p: '3*2**0,3*2**2', min: 1 },
      { a: R`**Bestimme** die Funktionsgleichung der Form $f(x)=c\cdot a^x$.`, l: R`$f(x)=2\cdot 2^x$`, w: R`$c=2$, $a=4:2=2$`, p: '2*(4/2)**x', min: 1, afb: 2, bild: { graph: { x: [-4, 3], y: [-1, 5], f: [(x) => 2 * 2 ** x], punkte: { ' ': [0, 2], '  ': [1, 4] } } } },
      { a: R`Liegt der Punkt $P(2|9)$ auf dem Graphen von $f(x)=3^x$?`, l: R`Ja, $3^2=9$.`, p: '3**2==9', min: .5 },
    ],
    [
      { a: R`Steigt oder fällt der Graph von $f(x)=5\cdot 0,7^x$?`, l: R`Er fällt, denn $0<0,7<1$.`, min: .5 },
      { a: R`Anfangswert $500$, Zunahme um $4 %$ je Schritt: **Gib** die Funktionsgleichung **an**.`, l: R`$f(x)=500\cdot 1,04^x$`, p: '500*(1+4/100)**x', min: 1 },
      { a: R`Der Graph von $f(x)=a^x$ verläuft durch $P(2|25)$. **Bestimme** $a$.`, l: R`$a=5$`, w: R`$a^2=25$ und $a>0$`, p: 'sqrt(25)', min: 1 },
      { a: R`Der Graph von $f(x)=4\cdot a^x$ verläuft durch $Q(1|12)$. **Bestimme** $a$.`, l: R`$a=3$`, w: R`$4\cdot a=12$`, p: '12/4', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** den Anfangswert **ab** und bestimme den Wachstumsfaktor.`, l: R`$c=4$, $a=0,5$`, w: R`von $4$ auf $2$ in einem Schritt`, p: '4,2/4', min: 1, bild: { graph: { x: [0, 6], y: [0, 5], f: [(x) => 4 * .5 ** x], punkte: { ' ': [0, 4], '  ': [1, 2] } } } },
      { a: R`Wo schneidet der Graph von $f(x)=7\cdot 3^x$ die $y$-Achse?`, l: R`in $(0|7)$`, w: R`$3^0=1$`, p: 'V(0,7*3**0)', min: .5 },
      { a: R`**Berechne** $f(-2)$ für $f(x)=0,5^x$.`, l: R`$4$`, w: R`$\left(\frac{1}{2}\right)^{-2}=2^2$`, p: '0.5**(-2)', min: 1 },
      { a: R`Ein Bestand von $60$ nimmt je Stunde um $10 %$ ab. Welche Gleichung passt?`, wahl: [R`$f(x)=60\cdot 0,1^x$`, R`$f(x)=60\cdot 1,1^x$`, R`$f(x)=60\cdot 0,9^x$`], l: R`C: $f(x)=60\cdot 0,9^x$`, p: '60*(1-10/100)**x', min: 1 },
    ],
    [
      { a: R`Durch welchen Punkt verlaufen die Graphen aller Funktionen $f(x)=a^x$?`, l: R`$(0|1)$`, w: R`$a^0=1$`, p: 'V(0,1)', min: .5 },
      { a: R`Der Graph von $f(x)=2^x$ wird an der $y$-Achse gespiegelt. **Gib** die neue Funktionsgleichung **an**.`, l: R`$g(x)=2^{-x}$`, w: R`$2^{-x}=\left(\frac{1}{2}\right)^x$`, p: '2**(-x)', min: 1 },
      { a: R`**Schreibe** $\left(\frac{1}{3}\right)^x$ als Potenz mit der Basis $3$.`, l: R`$3^{-x}$`, p: '3**(-x)', min: .5 },
      { a: R`Hat die Funktion $f(x)=2^x$ eine Nullstelle? **Begründe** kurz.`, l: R`Nein, $2^x$ ist immer positiv.`, p: 'len(loese(2**x,x))>0', min: 1, afb: 2 },
    ],
  ] },
  { id: 'parameter', name: 'Parameter und Asymptote', saetze: [
    [
      { a: R`**Gib** die Gleichung der Asymptote von $f(x)=2^x+3$ **an**.`, l: R`$y=3$`, p: 'limit(2**x+3,x,-oo)', min: .5 },
      { a: R`Wie entsteht der Graph von $g(x)=2^x-4$ aus dem Graphen von $f(x)=2^x$?`, l: R`Verschiebung um $4$ nach unten`, min: .5 },
      { a: R`Wo schneidet der Graph von $f(x)=3\cdot 2^x+1$ die $y$-Achse?`, l: R`in $(0|4)$`, w: R`$3\cdot 1+1=4$`, p: 'V(0,3*2**0+1)', min: 1 },
      { a: R`Wie entsteht der Graph von $g(x)=-2^x$ aus dem Graphen von $f(x)=2^x$?`, l: R`Spiegelung an der $x$-Achse`, min: .5 },
    ],
    [
      { a: R`**Lies** die Gleichung der Asymptote **ab**.`, l: R`$y=1$`, w: 'Nach links nähert sich der Graph dieser Geraden.', p: '1', min: .5, bild: { graph: { x: [-5, 3], y: [-1, 5], f: [(x) => 2 ** x + 1] } } },
      { a: R`Wie entsteht der Graph von $g(x)=2^{x-3}$ aus dem Graphen von $f(x)=2^x$?`, l: R`Verschiebung um $3$ nach rechts`, min: .5 },
      { a: R`**Gib** die Gleichung der Asymptote von $f(x)=4\cdot 0,5^x$ **an**.`, l: R`$y=0$, also die $x$-Achse`, p: 'limit(4*0.5**x,x,oo)', min: .5 },
      { a: R`Kann $f(x)=5^x-2$ den Wert $-3$ annehmen? **Begründe** kurz.`, l: R`Nein, alle Werte sind größer als $-2$.`, w: R`$5^x>0$`, p: 'len(loese(5**x-2+3,x))>0', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Graph von $f(x)=2^x$ wird um $5$ nach oben verschoben. **Gib** die neue Funktionsgleichung **an**.`, l: R`$g(x)=2^x+5$`, p: '2**x+5', min: .5 },
      { a: R`Tee kühlt ab: $T(t)=60\cdot 0,9^t+20$ ($t$ in Minuten, $T$ in Grad Celsius). Welcher Temperatur nähert er sich?`, l: R`$20 °C$`, w: R`$0,9^t$ geht gegen $0$.`, p: 'limit(60*0.9**t+20,t,oo)', min: 1, afb: 2 },
      { a: R`Welche Funktion hat die Asymptote $y=-2$?`, wahl: [R`$f(x)=-2\cdot 2^x$`, R`$f(x)=2^{x-2}$`, R`$f(x)=2^x-2$`], l: R`C: $f(x)=2^x-2$`, p: "'2^x-2'", min: 1 },
      { a: R`**Berechne** $f(0)$ für $f(x)=-3\cdot 2^x$.`, l: R`$-3$`, w: R`$-3\cdot 1$`, p: '-3*2**0', min: .5 },
    ],
  ] },
  { id: 'logarithmus', name: 'Logarithmus', saetze: [
    [
      { a: R`Welche Zahl gibt $\log_a(b)$ an? **Ergänze:** den … $x$ mit $a^x=b$`, l: 'den Exponenten', min: .5 },
      { a: R`**Berechne** $\log_2(32)$.`, l: R`$5$`, w: R`$2^5=32$`, p: 'log(32,2)', min: .5 },
      { a: R`**Berechne** $\log_{10}(1000)$.`, l: R`$3$`, w: R`$10^3=1000$`, p: 'log(1000,10)', min: .5 },
      { a: R`Deniz behauptet: $\log_3(9)=3$. **Korrigiere**.`, l: R`$\log_3(9)=2$`, w: R`$3^2=9$, nicht $9:3$`, p: 'log(9,3)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Schreibe** $5^3=125$ als Logarithmus.`, l: R`$\log_5(125)=3$`, p: 'log(125,5)', min: 1 },
      { a: R`**Berechne** $\log_7(1)$.`, l: R`$0$`, w: R`$7^0=1$`, p: 'log(1,7)', min: .5 },
      { a: R`**Berechne** $\log_2\left(\frac{1}{4}\right)$.`, l: R`$-2$`, w: R`$2^{-2}=\frac{1}{4}$`, p: 'log(B(1,4),2)', min: 1 },
      { a: R`**Bestimme** die Basis $a$: $\log_a(49)=2$`, l: R`$a=7$`, w: R`$a^2=49$ und $a>0$`, p: 'sqrt(49)', min: 1, afb: 2 },
    ],
    [
      { a: R`Zwischen welchen benachbarten ganzen Zahlen liegt $\log_2(20)$?`, l: R`zwischen $4$ und $5$`, w: R`$2^4=16$, $2^5=32$`, p: 'floor(log(20,2)),floor(log(20,2))+1', min: 1 },
      { a: R`**Schreibe** $\log_4(64)=3$ als Potenz.`, l: R`$4^3=64$`, p: "'4^3=64'", min: .5 },
      { a: R`**Berechne** $\log_5(5)$.`, l: R`$1$`, w: R`$5^1=5$`, p: 'log(5,5)', min: .5 },
      { a: R`Welche Zahl ist $\log_9(3)$?`, wahl: [R`$3$`, R`$\frac{1}{2}$`, R`$\frac{1}{3}$`], l: R`B: $\frac{1}{2}$`, w: R`$9^{\frac{1}{2}}=\sqrt{9}=3$`, p: 'log(3,9)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gleichungen', name: 'Exponentialgleichungen', saetze: [
    [
      { a: R`**Löse** $2^x=16$.`, l: R`$x=4$`, p: 'loese(2**x-16,x)', min: .5 },
      { a: R`**Löse** $10^x=0,01$.`, l: R`$x=-2$`, w: R`$0,01=\frac{1}{100}$`, p: 'log(0.01,10)', min: .5 },
      { a: R`**Gib** die Lösung von $3^x=20$ als Logarithmus **an**.`, l: R`$x=\log_3(20)$`, p: 'log(20,3)', min: .5 },
      { a: R`**Löse** $5\cdot 2^x=40$.`, l: R`$x=3$`, w: R`$2^x=8$`, p: 'log(40/5,2)', min: 1 },
    ],
    [
      { a: R`**Löse** $3^{x+1}=27$.`, l: R`$x=2$`, w: R`$27=3^3$, also $x+1=3$`, p: 'log(27,3)-1', min: 1 },
      { a: R`Hat die Gleichung $2^x=-4$ eine Lösung?`, l: R`Nein, $2^x$ ist immer positiv.`, p: 'len(loese(2**x+4,x))>0', min: .5 },
      { a: R`**Gib** nur den ersten Schritt **an**: $4\cdot 3^x=36$`, l: R`durch $4$ teilen: $3^x=9$`, p: '36/4', min: .5 },
      { a: R`$100$ Bakterien verdoppeln sich jede Stunde. Nach wie vielen Stunden sind es $800$?`, l: R`nach $3$ Stunden`, w: R`$100\cdot 2^x=800$, $2^x=8$`, p: 'log(800/100,2)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Löse** $4^x=2$.`, l: R`$x=\frac{1}{2}$`, w: R`$4^{\frac{1}{2}}=\sqrt{4}=2$`, p: 'log(2,4)', min: 1 },
      { a: R`**Löse** $2^x+3=11$.`, l: R`$x=3$`, w: R`$2^x=8$`, p: 'log(11-3,2)', min: 1 },
      { a: R`Mit welchem Term berechnest du die Lösung von $5^x=12$?`, wahl: [R`$\frac{\log(5)}{\log(12)}$`, R`$\frac{\log(12)}{\log(5)}$`, R`$\log\left(\frac{12}{5}\right)$`], l: R`B: $x=\frac{\log(12)}{\log(5)}$`, p: 'log(12)/log(5)', min: 1 },
      { a: R`Kim rechnet: $2\cdot 3^x=18$, also $6^x=18$. **Korrigiere** und löse die Gleichung.`, l: R`Erst durch $2$ teilen: $3^x=9$, $x=2$`, p: 'log(18/2,3)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'zeiten', name: 'Halbwerts- und Verdopplungszeit', saetze: [
    [
      { a: R`Was gibt die Halbwertszeit an?`, l: 'die Zeit, in der ein Bestand auf die Hälfte sinkt', min: .5 },
      { a: R`Im Blut sind $80 mg$ eines Wirkstoffs, die Halbwertszeit ist $3 h$. Wie viel ist nach $9 h$ noch übrig?`, l: R`$10 mg$`, w: R`drei Halbwertszeiten: $80\cdot\left(\frac{1}{2}\right)^3$`, p: '80*B(1,2)**(9/3)', min: 1 },
      { a: R`Wie viel Prozent sind nach zwei Halbwertszeiten noch übrig?`, l: R`$25 %$`, w: R`$\frac{1}{2}\cdot\frac{1}{2}=\frac{1}{4}$`, p: '100/2/2', min: .5 },
      { a: R`Ein Bestand verdoppelt sich alle $5$ Tage. Nach wie vielen Tagen ist er achtmal so groß?`, l: R`nach $15$ Tagen`, w: R`$8=2^3$, also $3\cdot 5$`, p: '5*log(8,2)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Halbwertszeit **ab**.`, l: R`$2 h$`, w: R`von $8 mg$ auf $4 mg$`, p: '2', min: .5, bild: { graph: { x: [0, 8], y: [0, 8], ey: 2, f: [(x) => 8 * .5 ** (x / 2)], nx: '$t$ in h', ny: '$m$ in mg' } } },
      { a: R`Ein Bestand wächst je Jahr mit dem Faktor $1,05$. **Gib** eine Gleichung für die Verdopplungszeit $t$ **an**.`, l: R`$1,05^t=2$`, p: "'1,05^t=2'", min: 1 },
      { a: R`Ein Bestand sinkt exponentiell in $12 h$ von $64$ auf $8$. **Bestimme** die Halbwertszeit.`, l: R`$4 h$`, w: R`dreimal halbiert, $12:3$`, p: '12/log(64/8,2)', min: 1.5, afb: 2 },
      { a: R`Ist ein Stoff nach zwei Halbwertszeiten vollständig zerfallen?`, l: R`Nein, $\frac{1}{4}$ ist noch da.`, p: 'B(1,2)**2==0', min: .5 },
    ],
    [
      { a: R`Ein Bestand hat je Tag den Wachstumsfaktor $0,9$. Mit welcher Gleichung bestimmst du die Halbwertszeit $t$?`, wahl: [R`$0,9^t=2$`, R`$0,9^t=0,5$`, R`$0,5^t=0,9$`], l: R`B: $0,9^t=0,5$`, p: "'0,9^t=0,5'", min: 1 },
      { a: R`Ein Guthaben von $500 €$ verdoppelt sich alle $10$ Jahre. Wie hoch ist es nach $30$ Jahren?`, l: R`$4000 €$`, w: R`$500\cdot 2^3$`, p: '500*2**(30/10)', min: 1 },
      { a: R`Nach wie vielen Halbwertszeiten ist noch $\frac{1}{16}$ des Bestands übrig?`, l: R`nach $4$`, w: R`$\left(\frac{1}{2}\right)^4=\frac{1}{16}$`, p: 'log(16,2)', min: .5 },
      { a: R`Hängt die Halbwertszeit bei exponentieller Abnahme vom Anfangswert ab?`, l: R`Nein, sie hängt nur vom Wachstumsfaktor ab.`, w: R`$c\cdot a^t=\frac{c}{2}$, also $a^t=\frac{1}{2}$`, min: 1, afb: 2 },
    ],
  ] },
] });

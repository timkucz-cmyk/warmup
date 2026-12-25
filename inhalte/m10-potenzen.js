/* Mathe 10 – Potenzen. Datenformat: README.md */
'use strict';
WARMUP.thema('m10-potenzen', { unterthemen: [
  { id: 'begriff', name: 'Potenzen und Zehnerpotenzen', saetze: [
    [
      { a: R`**Nenne** die Fachwörter für die Zahlen $5$ und $3$ in der Potenz $5^3$.`, l: R`$5$ ist die Basis, $3$ der Exponent.`, min: .5 },
      { a: R`**Berechne** $2^5$.`, l: R`$32$`, w: R`$2\cdot 2\cdot 2\cdot 2\cdot 2$`, p: '2**5', min: .5 },
      { a: R`**Schreibe** $100000$ als Zehnerpotenz.`, l: R`$10^5$`, w: 'fünf Nullen', p: '100000', min: .5 },
      { a: R`Jonas rechnet $3^4=12$. **Korrigiere**.`, l: R`$3^4=81$`, w: R`$3\cdot 3\cdot 3\cdot 3$, nicht $3\cdot 4$`, p: '3**4', min: 1, afb: 2 },
    ],
    [
      { a: R`**Schreibe** als Potenz: $7\cdot 7\cdot 7\cdot 7$`, l: R`$7^4$`, p: '7*7*7*7', min: .5 },
      { a: R`**Berechne** $(-2)^4$ und $-2^4$.`, l: R`$16$ und $-16$`, w: 'Ohne Klammer gehört das Minus nicht zur Basis.', p: '(-2)**4,-2**4', min: 1, afb: 2 },
      { a: R`Welche Zahl fehlt? $10^{\square}=1000000$`, l: R`$6$`, p: 'log(1000000,10)', min: .5 },
      { a: R`**Gib** den Wert von $4^0$ **an**.`, l: R`$1$`, w: R`$a^0=1$ für $a\neq 0$`, p: '4**0', min: .5 },
    ],
    [
      { a: R`**Ergänze** die fehlende Zahl.`, l: R`$27$`, w: R`$9\cdot 3=3^3$`, p: '3**3', min: .5, bild: { tabelle: [['$n$', '$1$', '$2$', '$3$', '$4$'], ['$3^n$', '$3$', '$9$', '?', '$81$']] } },
      { a: R`**Berechne** $0,1^3$.`, l: R`$0,001$`, w: 'drei Nachkommastellen', p: '0.1**3', min: .5 },
      { a: R`**Ordne** der Größe nach, beginne mit der kleinsten Zahl: $2^3$, $3^2$, $1^9$`, l: R`$1^9<2^3<3^2$`, w: R`$1<8<9$`, p: "'1^9<2^3<3^2'", min: 1 },
      { a: R`Eine Zelle teilt sich jede Stunde in zwei Zellen, alle neuen ebenso. Wie viele Zellen sind es nach $6$ Stunden?`, l: R`$64$ Zellen`, w: R`$2^6$`, p: '2**6', min: 1 },
    ],
  ] },
  { id: 'negativ', name: 'Negative Exponenten', saetze: [
    [
      { a: R`**Ergänze** die Regel für $a\neq 0$: $a^{-n}=\ldots$`, l: R`$\frac{1}{a^n}$`, p: 'a**(-n)', min: .5 },
      { a: R`**Schreibe** $5^{-2}$ als Bruch.`, l: R`$\frac{1}{25}$`, w: R`$\frac{1}{5^2}$`, p: '5**(-2)', min: .5 },
      { a: R`**Schreibe** $0,001$ als Zehnerpotenz.`, l: R`$10^{-3}$`, w: R`$\frac{1}{1000}$`, p: '0.001', min: .5 },
      { a: R`Mia rechnet $2^{-3}=-8$. **Korrigiere**.`, l: R`$2^{-3}=\frac{1}{8}$`, w: 'Das Minus im Exponenten bedeutet Kehrwert.', p: '2**(-3)', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Zahl ist gleich $4^{-2}$?`, wahl: [R`$-16$`, R`$\frac{1}{16}$`, R`$-8$`], l: R`B: $\frac{1}{16}$`, w: R`$\frac{1}{4^2}$`, p: '4**(-2)', min: 1 },
      { a: R`**Schreibe** $\frac{1}{x^5}$ mit negativem Exponenten.`, l: R`$x^{-5}$`, p: '1/x**5', min: .5 },
      { a: R`**Berechne** $300\cdot 10^{-2}$.`, l: R`$3$`, w: R`$300:100$`, p: '300*10**(-2)', min: .5 },
      { a: R`**Berechne** $\left(\frac{1}{2}\right)^{-3}$.`, l: R`$8$`, w: R`Kehrwert: $2^3$`, p: 'B(1,2)**(-3)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze** die fehlende Zahl.`, l: R`$\frac{1}{3}$`, w: R`Jeder Schritt nach rechts teilt durch $3$.`, p: '3**(-1)', min: .5, bild: { tabelle: [['$x$', '$2$', '$1$', '$0$', '$-1$'], ['$3^x$', '$9$', '$3$', '$1$', '?']] } },
      { a: R`**Schreibe** $\frac{1}{32}$ als Potenz mit der Basis $2$.`, l: R`$2^{-5}$`, w: R`$32=2^5$`, p: '1/32', min: 1 },
      { a: R`Ist $10^{-4}$ eine negative Zahl?`, l: R`Nein, $10^{-4}=0,0001$.`, p: '10**(-4)<0', min: .5 },
      { a: R`Welche Zahl ist größer, $3^{-2}$ oder $2^{-3}$?`, l: R`$2^{-3}$`, w: R`$\frac{1}{8}>\frac{1}{9}$`, p: 'max(3**(-2),2**(-3))', min: 1, afb: 2 },
    ],
  ] },
  { id: 'wurzeln', name: 'Gebrochene Exponenten, Wurzeln', saetze: [
    [
      { a: R`**Schreibe** $x^{\frac{1}{2}}$ als Wurzel ($x\geq 0$).`, l: R`$\sqrt{x}$`, p: 'x**B(1,2)', min: .5 },
      { a: R`**Berechne** $27^{\frac{1}{3}}$.`, l: R`$3$`, w: R`$\sqrt[3]{27}$, denn $3^3=27$`, p: '27**B(1,3)', min: .5 },
      { a: R`**Berechne** $\sqrt[4]{16}$.`, l: R`$2$`, w: R`$2^4=16$`, p: '16**B(1,4)', min: .5 },
      { a: R`**Schreibe** $\sqrt[3]{a^2}$ als Potenz ($a\geq 0$).`, l: R`$a^{\frac{2}{3}}$`, w: 'Der Wurzelexponent steht im Nenner.', p: 'a**B(2,3)', min: 1 },
    ],
    [
      { a: R`Was steht unter der Wurzel? $a^{\frac{m}{n}}=\sqrt[n]{\square}$ für $a>0$`, l: R`$a^m$`, p: "'a^m'", min: .5 },
      { a: R`**Berechne** $8^{\frac{2}{3}}$.`, l: R`$4$`, w: R`erst $\sqrt[3]{8}=2$, dann $2^2=4$`, p: '8**B(2,3)', min: 1 },
      { a: R`Zwischen welchen benachbarten ganzen Zahlen liegt $\sqrt[3]{30}$?`, l: R`zwischen $3$ und $4$`, w: R`$3^3=27$, $4^3=64$`, p: 'floor(30**B(1,3)),floor(30**B(1,3))+1', min: 1 },
      { a: R`Elif rechnet $16^{\frac{1}{2}}=8$. **Korrigiere**.`, l: R`$16^{\frac{1}{2}}=\sqrt{16}=4$`, w: 'Wurzel ziehen, nicht halbieren', p: '16**B(1,2)', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Zahl ist gleich $9^{-\frac{1}{2}}$?`, wahl: [R`$-3$`, R`$-4,5$`, R`$\frac{1}{3}$`], l: R`C: $\frac{1}{3}$`, w: R`$\frac{1}{\sqrt{9}}$`, p: '9**(-B(1,2))', min: 1.5, afb: 2 },
      { a: R`Ein Würfel hat das Volumen $125 cm^3$. Wie lang ist eine Kante?`, l: R`$5 cm$`, w: R`$\sqrt[3]{125}$`, p: '125**B(1,3)', min: 1 },
      { a: R`**Berechne** $32^{\frac{1}{5}}$.`, l: R`$2$`, w: R`$2^5=32$`, p: '32**B(1,5)', min: .5 },
      { a: R`**Schreibe** $\sqrt{5}$ als Potenz.`, l: R`$5^{\frac{1}{2}}$`, p: 'sqrt(5)', min: .5 },
    ],
  ] },
  { id: 'basis', name: 'Potenzgesetze: gleiche Basis', saetze: [
    [
      { a: R`**Ergänze** das Potenzgesetz: $a^m\cdot a^n=\ldots$`, l: R`$a^{m+n}$`, p: 'a**m*a**n', min: .5 },
      { a: R`**Vereinfache** $x^7:x^3$ für $x\neq 0$.`, l: R`$x^4$`, w: R`$7-3=4$`, p: 'x**7/x**3', min: .5 },
      { a: R`**Schreibe** $2^3\cdot 2^6$ als eine Potenz.`, l: R`$2^9$`, p: '2**3*2**6', min: .5 },
      { a: R`Ben rechnet $3^2\cdot 3^4=9^6$. **Korrigiere**.`, l: R`$3^2\cdot 3^4=3^6$`, w: 'Die Basis bleibt gleich.', p: '3**2*3**4', min: 1, afb: 2 },
    ],
    [
      { a: R`**Vereinfache** $y^5\cdot y$.`, l: R`$y^6$`, w: R`$y=y^1$`, p: 'y**5*y', min: .5 },
      { a: R`**Berechne** $5^9:5^7$.`, l: R`$25$`, w: R`$5^{9-7}=5^2$`, p: '5**9/5**7', min: 1 },
      { a: R`Welche Zahl fehlt? $x^{\square}\cdot x^4=x^{10}$`, l: R`$6$`, w: R`$10-4$`, p: '10-4', min: .5 },
      { a: R`Lässt sich $x^3+x^4$ zu einer einzigen Potenz zusammenfassen?`, l: 'Nein, das Potenzgesetz gilt nur für Produkte und Quotienten.', w: R`Probe mit $x=1$: $1+1=2$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Vereinfache** $a^{-2}\cdot a^5$ für $a\neq 0$.`, l: R`$a^3$`, w: R`$-2+5=3$`, p: 'a**(-2)*a**5', min: .5 },
      { a: R`**Vereinfache** $b^2:b^6$ für $b\neq 0$.`, l: R`$b^{-4}=\frac{1}{b^4}$`, w: R`$2-6=-4$`, p: 'b**2/b**6', min: 1 },
      { a: R`**Berechne** $10^8:10^5\cdot 10^{-1}$.`, l: R`$100$`, w: R`$8-5-1=2$, also $10^2$`, p: '10**8/10**5*10**(-1)', min: 1 },
      { a: R`Was ergibt $x^{\frac{1}{2}}\cdot x^{\frac{3}{2}}$ für $x>0$?`, wahl: [R`$x^{\frac{3}{4}}$`, R`$x^2$`, R`$x^4$`], l: R`B: $x^2$`, w: R`$\frac{1}{2}+\frac{3}{2}=2$`, p: 'x**B(1,2)*x**B(3,2)', min: 1 },
    ],
    [
      { a: R`**Vereinfache** $3x^2\cdot 4x^3$.`, l: R`$12x^5$`, w: 'Zahlen multiplizieren, Exponenten addieren', p: '3*x**2*4*x**3', min: 1 },
      { a: R`Mit welchem Rechenzeichen verknüpfst du die Exponenten bei $a^m:a^n$?`, l: R`mit Minus: $a^{m-n}$`, p: 'a**m/a**n', min: .5 },
      { a: R`**Kürze** $\frac{6a^5}{2a^2}$ für $a\neq 0$.`, l: R`$3a^3$`, p: '6*a**5/(2*a**2)', min: 1 },
      { a: R`Wahr oder falsch? $2^{10}+2^{10}=2^{11}$`, l: 'Wahr', w: R`$2\cdot 2^{10}=2^{11}$`, p: '2**10+2**10==2**11', min: 1, afb: 2 },
    ],
  ] },
  { id: 'exponent', name: 'Gleiche Exponenten, Potenz hoch', saetze: [
    [
      { a: R`**Berechne** geschickt: $2^4\cdot 5^4$`, l: R`$10000$`, w: R`$(2\cdot 5)^4=10^4$`, p: '2**4*5**4', min: .5 },
      { a: R`**Vereinfache** $(x^3)^4$.`, l: R`$x^{12}$`, w: R`$3\cdot 4=12$`, p: '(x**3)**4', min: .5 },
      { a: R`**Schreibe** ohne Klammer: $(3a)^2$`, l: R`$9a^2$`, w: R`$3^2\cdot a^2$`, p: '(3*a)**2', min: .5 },
      { a: R`Lea rechnet $(x^2)^3=x^5$. **Korrigiere**.`, l: R`$(x^2)^3=x^6$`, w: R`$x^2\cdot x^2\cdot x^2$`, p: 'x**2*x**2*x**2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze** das Potenzgesetz: $(a^m)^n=\ldots$`, l: R`$a^{m\cdot n}$`, p: 'a**(m*n)', min: .5 },
      { a: R`**Berechne** geschickt: $12^3:6^3$`, l: R`$8$`, w: R`$(12:6)^3=2^3$`, p: '12**3/6**3', min: 1 },
      { a: R`**Schreibe** ohne Klammer: $(2x^3)^2$`, l: R`$4x^6$`, p: '(2*x**3)**2', min: 1 },
      { a: R`**Schreibe** $(10^3)^{-2}$ als eine Zehnerpotenz.`, l: R`$10^{-6}$`, w: R`$3\cdot(-2)=-6$`, p: '(10**3)**(-2)', min: 1 },
    ],
    [
      { a: R`**Berechne** $\left(\frac{2}{3}\right)^3$.`, l: R`$\frac{8}{27}$`, w: 'Zähler und Nenner potenzieren', p: 'B(2,3)**3', min: 1 },
      { a: R`Welcher Term ist gleich $(5x)^2$?`, wahl: [R`$25x^2$`, R`$10x^2$`, R`$5x^2$`], l: R`A: $25x^2$`, p: '(5*x)**2', min: 1 },
      { a: R`**Berechne** geschickt: $0,5^6\cdot 2^6$`, l: R`$1$`, w: R`$(0,5\cdot 2)^6=1^6$`, p: '0.5**6*2**6', min: .5 },
      { a: R`**Schreibe** $8^5$ als Potenz mit der Basis $2$.`, l: R`$2^{15}$`, w: R`$8=2^3$, also $(2^3)^5$`, p: '8**5', min: 1, afb: 2 },
    ],
  ] },
  { id: 'wissenschaftlich', name: 'Wissenschaftliche Schreibweise', saetze: [
    [
      { a: R`**Schreibe** $45000$ in wissenschaftlicher Schreibweise.`, l: R`$4,5\cdot 10^4$`, p: '45000', min: .5 },
      { a: R`**Schreibe** $3,2\cdot 10^{-3}$ als Dezimalzahl.`, l: R`$0,0032$`, w: 'Komma drei Stellen nach links', p: '3.2*10**(-3)', min: .5 },
      { a: R`**Berechne** $(2\cdot 10^3)\cdot(4\cdot 10^5)$.`, l: R`$8\cdot 10^8$`, p: '2*10**3*4*10**5', min: 1 },
      { a: R`Tarek schreibt $3400000=34\cdot 10^5$. **Gib** die wissenschaftliche Schreibweise **an**.`, l: R`$3,4\cdot 10^6$`, w: 'Vor dem Komma steht genau eine Ziffer, nicht 0.', p: '34*10**5', min: 1, afb: 2 },
    ],
    [
      { a: R`**Schreibe** $0,00007$ in wissenschaftlicher Schreibweise.`, l: R`$7\cdot 10^{-5}$`, p: '0.00007', min: .5 },
      { a: R`Welche Zahl ist größer, $9\cdot 10^4$ oder $2\cdot 10^5$?`, l: R`$2\cdot 10^5$`, w: R`$200000>90000$`, p: 'max(9*10**4,2*10**5)', min: .5 },
      { a: R`**Berechne** $(8\cdot 10^9):(2\cdot 10^3)$.`, l: R`$4\cdot 10^6$`, w: R`$8:2=4$ und $9-3=6$`, p: '8*10**9/(2*10**3)', min: 1 },
      { a: R`Licht legt in einer Sekunde etwa $3\cdot 10^8 m$ zurück. Wie weit kommt es in $100 s$?`, l: R`$3\cdot 10^{10} m$`, w: R`$3\cdot 10^8\cdot 10^2$`, p: '3*10**8*100', min: 1 },
    ],
    [
      { a: R`**Schreibe** $5 nm$ mit einer Zehnerpotenz in Metern.`, l: R`$5\cdot 10^{-9} m$`, w: 'nano: ein Milliardstel', p: '5*10**(-9)', min: .5 },
      { a: R`Welche Schreibweise passt zu $0,00062$?`, wahl: [R`$6,2\cdot 10^{-3}$`, R`$6,2\cdot 10^4$`, R`$6,2\cdot 10^{-4}$`], l: R`C: $6,2\cdot 10^{-4}$`, p: '0.00062', min: 1 },
      { a: R`**Schreibe** $2,05\cdot 10^6$ ohne Zehnerpotenz.`, l: R`$2050000$`, p: '2.05*10**6', min: .5 },
      { a: R`**Berechne** $3\cdot 10^4+5\cdot 10^3$ und gib das Ergebnis in wissenschaftlicher Schreibweise an.`, l: R`$3,5\cdot 10^4$`, w: R`$30000+5000=35000$`, p: '3*10**4+5*10**3', min: 1, afb: 2 },
    ],
  ] },
] });

/* Mathe 9 – Reelle Zahlen und Wurzeln. Datenformat: README.md */
'use strict';
WARMUP.thema('m9-reell', { unterthemen: [
  { id: 'wurzel', name: 'Quadratwurzel', saetze: [
    [
      { a: R`**Berechne** $\sqrt{81}$ und $\sqrt{144}$.`, l: R`$9$ und $12$`, p: '(sqrt(81),sqrt(144))', min: .5 },
      { a: R`**Ergänze:** $\sqrt{a}$ ist die nicht negative Zahl, die …`, l: R`… quadriert $a$ ergibt.`, min: 1 },
      { a: R`**Berechne** $\sqrt{0,49}$.`, l: R`$0,7$`, w: R`$0,7\cdot 0,7=0,49$`, p: 'sqrt(0.49)', min: .5 },
      { a: R`Jonas sagt: „$\sqrt{25}=5$ oder $-5$.“ **Korrigiere**.`, l: R`$\sqrt{25}=5$, eine Wurzel ist nie negativ.`, p: 'sqrt(25)', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Quadrat hat den Flächeninhalt $121 cm^2$. Wie lang ist eine Seite?`, l: R`$11 cm$`, w: R`$\sqrt{121}$`, p: 'sqrt(121)', min: .5 },
      { a: R`**Berechne** $\sqrt{\frac{9}{64}}$.`, l: R`$\frac{3}{8}$`, p: 'sqrt(B(9,64))', min: .5 },
      { a: R`Warum gibt es $\sqrt{-16}$ in den reellen Zahlen nicht?`, l: 'Kein Quadrat einer reellen Zahl ist negativ.', min: 1 },
      { a: R`$\sqrt{x}=7$. **Gib** $x$ **an**.`, l: R`$x=49$`, w: R`$7^2$`, p: '7**2', min: .5 },
    ],
    [
      { a: R`Wie heißt die Zahl unter dem Wurzelzeichen?`, l: 'Radikand', min: .5 },
      { a: R`**Berechne** $\sqrt{13^2}$ und $(\sqrt{5})^2$.`, l: R`$13$ und $5$`, p: '(sqrt(13**2),sqrt(5)**2)', min: .5 },
      { a: R`**Berechne** $\sqrt{(-6)^2}$.`, l: R`$6$`, w: R`$\sqrt{36}$`, p: 'sqrt((-6)**2)', min: 1, afb: 2 },
      { a: R`Welche Zahl ist $\sqrt{1,44}$?`, wahl: [R`$0,72$`, R`$1,2$`, R`$0,12$`], l: R`B: $1,2$`, p: 'sqrt(1.44)', min: 1 },
    ],
  ] },
  { id: 'schaetzen', name: 'Wurzeln abschätzen', saetze: [
    [
      { a: R`Zwischen welchen benachbarten ganzen Zahlen liegt $\sqrt{30}$?`, l: R`zwischen $5$ und $6$`, w: R`$25<30<36$`, p: '(int(sqrt(30)),int(sqrt(30))+1)', min: .5 },
      { a: R`**Setze** $<$ oder $>$ **ein**: $\sqrt{50}\;\square\;7$`, l: R`$\sqrt{50}>7$`, w: R`$7=\sqrt{49}$`, p: "'\\\\sqrt{50}>7'", min: .5 },
      { a: R`Liegt $\sqrt{20}$ näher an $4$ oder an $5$?`, l: R`an $4$`, w: R`$4,5^2=20,25>20$`, min: 1, afb: 2 },
      { a: R`**Runde** $\sqrt{99}$ im Kopf auf eine ganze Zahl.`, l: R`$\sqrt{99}\approx 10$`, w: R`$10^2=100$`, p: 'sqrt(99)', min: .5 },
    ],
    [
      { a: R`Welche markierte Stelle gehört zu $\sqrt{7}$?`, l: R`$B$`, w: R`$2,5^2=6,25$ und $3^2=9$`, p: "'B'", min: 1, bild: { strahl: { von: 0, bis: 4, schritt: 1, teil: 2, marken: { A: 1.8, B: 2.646, C: 3.5 } } } },
      { a: R`**Ordne** der Größe nach: $4$, $\sqrt{15}$, $\sqrt{17}$`, l: R`$\sqrt{15}<4<\sqrt{17}$`, w: R`$4=\sqrt{16}$`, p: "'\\\\sqrt{15}<4<\\\\sqrt{17}'", min: 1 },
      { a: R`**Gib** eine ganze Zahl **an**, deren Wurzel zwischen $6$ und $6,5$ liegt.`, l: R`z. B. $40$ (möglich: $37$ bis $42$)`, w: R`$6^2=36$, $6,5^2=42,25$`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Es ist $1,4^2=1,96$ und $1,5^2=2,25$. **Gib** $\sqrt{2}$ auf eine Nachkommastelle gerundet **an**.`, l: R`$\sqrt{2}\approx 1,4$`, w: R`$1,45^2\approx 2,10>2$`, p: 'sqrt(2)', min: .5 },
      { a: R`Zwischen welchen benachbarten ganzen Zahlen liegt $\sqrt{110}$?`, l: R`zwischen $10$ und $11$`, w: R`$100<110<121$`, p: '(int(sqrt(110)),int(sqrt(110))+1)', min: .5 },
      { a: R`Eine quadratische Terrasse ist $70 m^2$ groß. Passt eine $8,5 m$ lange Hecke an eine Seite?`, l: R`Nein, $8,5^2=72,25>70$.`, p: 'sqrt(70)>=8.5', min: 1.5, afb: 2 },
      { a: R`Welche Zahl ist größer: $\sqrt{0,25}$ oder $0,25$?`, l: R`$\sqrt{0,25}=0,5$ ist größer.`, p: 'max(sqrt(0.25),0.25)', min: 1 },
    ],
  ] },
  { id: 'mengen', name: 'Irrationale Zahlen', saetze: [
    [
      { a: R`Woran erkennt man eine irrationale Zahl an der Dezimaldarstellung?`, l: 'unendlich viele Stellen, nicht periodisch', min: .5 },
      { a: R`Welche der Zahlen sind irrational? $\sqrt{9}$, $\sqrt{10}$, $0{,}\overline{3}$, $\pi$`, l: R`$\sqrt{10}$ und $\pi$`, w: R`$\sqrt{9}=3$, $0{,}\overline{3}=\frac{1}{3}$`, min: 1 },
      { a: R`**Nenne** die kleinste der Mengen $\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$, in der $-4$ liegt.`, l: R`$\mathbb{Z}$`, min: .5 },
      { a: R`Sara sagt: „Jede Wurzel ist irrational.“ **Widerlege** mit einem Beispiel.`, l: R`z. B. $\sqrt{4}=2$ ist rational.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Ordne** von der kleinsten zur größten Menge: $\mathbb{R}$, $\mathbb{N}$, $\mathbb{Q}$, $\mathbb{Z}$`, l: R`$\mathbb{N}$, $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$`, min: .5 },
      { a: R`Ist $\sqrt{\frac{4}{25}}$ rational? **Begründe** kurz.`, l: R`Ja, $\sqrt{\frac{4}{25}}=\frac{2}{5}$ ist ein Bruch.`, min: 1 },
      { a: R`**Schreibe** $0,75$ als gekürzten Bruch.`, l: R`$\frac{3}{4}$`, p: '0.75', min: .5 },
      { a: R`Welche Zahl ist rational?`, wahl: [R`$\sqrt{5}$`, R`$2\cdot\pi$`, R`$\sqrt{2}\cdot\sqrt{2}$`], l: R`C: $\sqrt{2}\cdot\sqrt{2}=2$`, min: 1, afb: 2 },
    ],
    [
      { a: R`Was ist eine rationale Zahl?`, l: 'eine Zahl, die sich als Bruch ganzer Zahlen schreiben lässt', min: .5 },
      { a: R`In welchen der Mengen $\mathbb{Z}$, $\mathbb{Q}$, $\mathbb{R}$ liegt $\frac{1}{2}$?`, l: R`in $\mathbb{Q}$ und in $\mathbb{R}$`, min: 1 },
      { a: R`Der Taschenrechner zeigt $\sqrt{3}=1,732050808$. Ist das der genaue Wert?`, l: R`Nein, $\sqrt{3}$ hat unendlich viele Nachkommastellen.`, w: 'Die Anzeige ist gerundet.', min: 1, afb: 2 },
      { a: R`**Nenne** eine irrationale Zahl zwischen $1$ und $2$.`, l: R`z. B. $\sqrt{2}$ oder $\sqrt{3}$`, min: .5 },
    ],
  ] },
  { id: 'gesetze', name: 'Wurzelgesetze', saetze: [
    [
      { a: R`**Berechne** $\sqrt{2}\cdot\sqrt{18}$.`, l: R`$6$`, w: R`$\sqrt{36}$`, p: 'sqrt(2)*sqrt(18)', min: .5 },
      { a: R`**Ergänze** für $a,b\geq 0$: $\sqrt{a}\cdot\sqrt{b}=\ldots$`, l: R`$\sqrt{a\cdot b}$`, min: .5 },
      { a: R`**Berechne** $\frac{\sqrt{75}}{\sqrt{3}}$.`, l: R`$5$`, w: R`$\sqrt{25}$`, p: 'sqrt(75)/sqrt(3)', min: .5 },
      { a: R`Deniz rechnet $\sqrt{9+16}=3+4=7$. **Korrigiere**.`, l: R`$\sqrt{9+16}=\sqrt{25}=5$`, w: 'Aus Summen darf man nicht einzeln die Wurzel ziehen.', p: 'sqrt(9+16)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Vereinfache** $3\sqrt{5}+4\sqrt{5}$.`, l: R`$7\sqrt{5}$`, w: R`wie $3x+4x$`, p: '3*sqrt(5)+4*sqrt(5)', min: .5 },
      { a: R`**Berechne** $\sqrt{49\cdot 100}$.`, l: R`$70$`, w: R`$7\cdot 10$`, p: 'sqrt(49*100)', min: .5 },
      { a: R`**Berechne** $(2\sqrt{3})^2$.`, l: R`$12$`, w: R`$4\cdot 3$`, p: '(2*sqrt(3))**2', min: 1 },
      { a: R`Welche Gleichung ist **falsch**?`, wahl: [R`$\sqrt{4}\cdot\sqrt{9}=\sqrt{36}$`, R`$\sqrt{4}+\sqrt{9}=\sqrt{13}$`, R`$\sqrt{36}:\sqrt{4}=\sqrt{9}$`], l: R`B, denn $\sqrt{4}+\sqrt{9}=5$`, p: 'sqrt(4)+sqrt(9)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** $\sqrt{5}\cdot\sqrt{20}$.`, l: R`$10$`, w: R`$\sqrt{100}$`, p: 'sqrt(5)*sqrt(20)', min: .5 },
      { a: R`**Bestimme** $x$: $\sqrt{3}\cdot\sqrt{x}=6$`, l: R`$x=12$`, w: R`$3x=36$`, p: '6**2/3', min: 1, afb: 2 },
      { a: R`**Vereinfache** $\sqrt{a}\cdot\sqrt{a}$ für $a\geq 0$.`, l: R`$a$`, min: .5 },
      { a: R`Ein Rechteck hat die Seiten $\sqrt{8} cm$ und $\sqrt{2} cm$. **Berechne** den Flächeninhalt.`, l: R`$4 cm^2$`, w: R`$\sqrt{16}$`, p: 'sqrt(8)*sqrt(2)', min: 1 },
    ],
  ] },
  { id: 'teilweise', name: 'Teilweise Wurzelziehen', saetze: [
    [
      { a: R`**Ergänze:** $\sqrt{50}=\sqrt{25\cdot\ldots}=5\sqrt{\ldots}$`, l: R`$\sqrt{25\cdot 2}=5\sqrt{2}$`, p: 'sqrt(50)', min: .5 },
      { a: R`**Ziehe** teilweise die Wurzel: $\sqrt{12}$`, l: R`$2\sqrt{3}$`, w: R`$\sqrt{4\cdot 3}$`, p: 'sqrt(12)', min: 1 },
      { a: R`**Schreibe** $3\sqrt{2}$ als eine Wurzel.`, l: R`$\sqrt{18}$`, w: R`$\sqrt{9\cdot 2}$`, p: '3*sqrt(2)', min: 1 },
      { a: R`Welche Zahl sucht man beim teilweisen Wurzelziehen als Faktor im Radikanden?`, l: 'eine möglichst große Quadratzahl', min: .5 },
    ],
    [
      { a: R`**Ziehe** teilweise die Wurzel: $\sqrt{45}$`, l: R`$3\sqrt{5}$`, w: R`$\sqrt{9\cdot 5}$`, p: 'sqrt(45)', min: 1 },
      { a: R`Aylin schreibt $\sqrt{48}=2\sqrt{12}$. Kann man noch weiter vereinfachen? **Gib** das Ergebnis **an**.`, l: R`Ja, $4\sqrt{3}$`, w: R`$\sqrt{16\cdot 3}$`, p: 'sqrt(48)', min: 1, afb: 2 },
      { a: R`Welche Zahl ist gleich $\sqrt{72}$?`, wahl: [R`$6\sqrt{2}$`, R`$8\sqrt{3}$`, R`$2\sqrt{6}$`], l: R`A: $6\sqrt{2}$`, w: R`$\sqrt{36\cdot 2}$`, p: 'sqrt(72)', min: 1 },
    ],
    [
      { a: R`**Vereinfache** $\sqrt{8}+\sqrt{2}$.`, l: R`$3\sqrt{2}$`, w: R`$2\sqrt{2}+\sqrt{2}$`, p: 'sqrt(8)+sqrt(2)', min: 1.5, afb: 2 },
      { a: R`**Ziehe** teilweise die Wurzel: $\sqrt{300}$`, l: R`$10\sqrt{3}$`, w: R`$\sqrt{100\cdot 3}$`, p: 'sqrt(300)', min: .5 },
      { a: R`Was ist größer: $2\sqrt{7}$ oder $5$?`, l: R`$2\sqrt{7}$`, w: R`$2\sqrt{7}=\sqrt{28}>\sqrt{25}$`, p: 'max(2*sqrt(7),5)', min: 1 },
      { a: R`**Nenne** alle Quadratzahlen von $4$ bis $100$.`, l: R`$4; 9; 16; 25; 36; 49; 64; 81; 100$`, p: '(4,9,16,25,36,49,64,81,100)', min: .5 },
    ],
  ] },
  { id: 'gleichung', name: 'Reinquadratische Gleichungen', saetze: [
    [
      { a: R`**Löse** die Gleichung $x^2=64$.`, l: R`$x_1=-8$, $x_2=8$`, p: 'loese(x**2-64,x)', min: .5 },
      { a: R`Wie viele Lösungen hat $x^2=a$ für $a>0$, $a=0$ und $a<0$?`, l: 'zwei, eine, keine', min: 1 },
      { a: R`**Löse** die Gleichung $x^2+3=19$.`, l: R`$x_1=-4$, $x_2=4$`, w: R`$x^2=16$`, p: 'loese(x**2+3-19,x)', min: 1 },
      { a: R`Finn löst $x^2=36$ und schreibt nur $x=6$. **Nenne** seinen Fehler.`, l: R`Die Lösung $x=-6$ fehlt.`, p: 'min(loese(x**2-36,x))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Löse** die Gleichung $x^2=7$. Lass die Wurzel stehen.`, l: R`$x_1=-\sqrt{7}$, $x_2=\sqrt{7}$`, p: 'loese(x**2-7,x)', min: .5 },
      { a: R`Hat die Gleichung $x^2+9=0$ eine reelle Lösung?`, l: R`Nein, $x^2=-9$ ist nicht möglich.`, p: 'len(loese(x**2+9,x))>0', min: 1 },
      { a: R`**Löse** die Gleichung $2x^2=50$.`, l: R`$x_1=-5$, $x_2=5$`, w: R`$x^2=25$`, p: 'loese(2*x**2-50,x)', min: 1 },
      { a: R`Eine Gleichung $x^2=a$ hat die Lösung $-3$. **Gib** $a$ und die andere Lösung **an**.`, l: R`$a=9$, andere Lösung $3$`, p: '((-3)**2,3)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Lösungen von $x^2=4$ am Graphen **ab**.`, l: R`$x_1=-2$, $x_2=2$`, w: 'Stellen, an denen die Parabel die Höhe 4 hat', p: 'loese(x**2-4,x)', min: 1, bild: { graph: { x: [-3, 3], y: [-1, 5], f: [(x) => x * x], geraden: [[0, 4]] } } },
      { a: R`**Löse** die Gleichung $x^2=\frac{25}{4}$.`, l: R`$x_1=-\frac{5}{2}$, $x_2=\frac{5}{2}$`, p: 'loese(x**2-B(25,4),x)', min: .5 },
      { a: R`Ein Quadrat hat den Flächeninhalt $36 cm^2$. Warum gehört zur Gleichung $s^2=36$ hier nur eine Lösung?`, l: R`Eine Länge ist nicht negativ, also nur $s=6 cm$.`, p: 'sqrt(36)', min: 1, afb: 2 },
    ],
  ] },
] });

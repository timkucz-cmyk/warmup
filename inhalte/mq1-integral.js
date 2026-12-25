/* Mathe Q1 – Integralrechnung. Datenformat: README.md */
'use strict';
WARMUP.thema('mq1-integral', { unterthemen: [
  { id: 'stammfunktionen', name: 'Stammfunktionen', saetze: [
    [
      { a: R`**Ergänzen Sie:** $F$ ist eine Stammfunktion von $f$, wenn gilt …`, l: R`$F'(x)=f(x)$ für alle $x$`, min: .5 },
      { a: R`**Geben Sie** eine Stammfunktion von $f(x)=x^3$ **an**.`, l: R`$F(x)=\frac{1}{4}x^4$`, p: 'integrate(x**3,x)', min: .5 },
      { a: R`**Geben Sie** alle Stammfunktionen von $f(x)=6x^2-4$ **an**.`, l: R`$F(x)=2x^3-4x+C$`, p: 'integrate(6*x**2-4,x)+C', min: 1 },
      { a: R`Ist $F(x)=x^2+7$ eine Stammfunktion von $f(x)=2x$? **Prüfen Sie** durch Ableiten.`, l: R`Ja, denn $F'(x)=2x$.`, p: 'diff(x**2+7,x)==2*x', min: 1 },
    ],
    [
      { a: R`Welche Funktion ist eine Stammfunktion von $f(x)=4x^3$?`, wahl: [R`$12x^2$`, R`$x^4-3$`, R`$4x^4$`], l: R`B: $x^4-3$`, w: R`A ist die Ableitung.`, p: 'integrate(4*x**3,x)-3', min: 1 },
      { a: R`**Geben Sie** für $n\neq-1$ eine Stammfunktion von $f(x)=x^n$ **an**.`, l: R`$F(x)=\frac{1}{n+1}x^{n+1}$`, p: 'x**(n+1)/(n+1)', min: .5 },
      { a: R`**Bestimmen Sie** eine Stammfunktion von $f(x)=\frac{1}{2}x+3$.`, l: R`$F(x)=\frac{1}{4}x^2+3x$`, p: 'integrate(x/2+3,x)', min: 1 },
      { a: R`Lena sagt: „Die einzige Stammfunktion von $f(x)=3x^2$ ist $x^3$.“ **Korrigieren Sie**.`, l: R`Es gibt unendlich viele: $F(x)=x^3+C$`, p: 'integrate(3*x**2,x)+C', min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** eine Stammfunktion von $f(x)=\frac{1}{x^2}$ **an**.`, l: R`$F(x)=-\frac{1}{x}$`, w: R`$x^{-2}$ hat die Stammfunktion $-x^{-1}$.`, p: 'integrate(1/x**2,x)', min: 1 },
      { a: R`$F(x)=x^3-2x$ ist eine Stammfunktion von $f$. **Bestimmen Sie** $f(x)$.`, l: R`$f(x)=3x^2-2$`, p: 'diff(x**3-2*x,x)', min: .5 },
      { a: R`**Nennen Sie** eine Stammfunktion der konstanten Funktion $f(x)=5$.`, l: R`$F(x)=5x$`, p: 'integrate(5,x)', min: .5 },
      { a: R`**Bestimmen Sie** die Stammfunktion von $f(x)=2x$ mit $F(1)=5$.`, l: R`$F(x)=x^2+4$`, w: R`$1^2+C=5$`, p: 'integrate(2*x,x)+5-1**2', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Gezeigt ist der Graph von $f$. An welcher Stelle hat jede Stammfunktion $F$ ein Minimum?`, l: R`bei $x=2$`, w: R`$f$ wechselt dort das Vorzeichen von $-$ nach $+$.`, p: '2', min: 1,
        bild: { graph: { x: [-1, 5], y: [-3, 3], geraden: [[1, -2]] } } },
      { a: R`**Ergänzen Sie:** Wo $f$ nur positive Werte hat, ist eine Stammfunktion $F$ …`, l: R`… streng monoton steigend.`, w: R`$F'=f>0$`, min: .5 },
      { a: R`**Bestimmen Sie** eine Stammfunktion von $f(x)=x\cdot(x+2)$.`, l: R`$F(x)=\frac{1}{3}x^3+x^2$`, w: R`zuerst ausmultiplizieren: $x^2+2x$`, p: 'integrate(expand(x*(x+2)),x)', min: 1 },
      { a: R`$F$ und $G$ sind Stammfunktionen von $f$ mit $F(2)=3$ und $G(2)=8$. **Bestimmen Sie** $G(6)-F(6)$.`, l: R`$5$`, w: R`$F$ und $G$ unterscheiden sich nur um eine Konstante.`, p: '8-3', min: 1, afb: 2 },
    ],
  ] },
  { id: 'hauptsatz', name: 'Hauptsatz', saetze: [
    [
      { a: R`$F$ ist eine Stammfunktion von $f$. **Ergänzen Sie** den Hauptsatz: $\int_a^b f(x) dx=$ …`, l: R`$F(b)-F(a)$`, min: .5 },
      { a: R`**Berechnen Sie** $\int_0^2 3x^2 dx$.`, l: R`$8$`, w: R`$2^3-0^3=8$`, p: 'integrate(3*x**2,(x,0,2))', min: 1 },
      { a: R`**Berechnen Sie** $\int_2^5 2x dx$.`, l: R`$21$`, w: R`$25-4=21$`, p: 'integrate(2*x,(x,2,5))', min: 1 },
      { a: R`Ben rechnet: $\int_1^2 4x^3 dx=1-16=-15$. **Korrigieren Sie**.`, l: R`$16-1=15$`, w: 'obere Grenze zuerst einsetzen', p: 'integrate(4*x**3,(x,1,2))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechnen Sie** $\int_{-1}^1 x^2 dx$.`, l: R`$\frac{2}{3}$`, w: R`$\frac{1}{3}-(-\frac{1}{3})=\frac{2}{3}$`, p: 'integrate(x**2,(x,-1,1))', min: 1 },
      { a: R`**Berechnen Sie** $\int_0^3 (x^2-2) dx$.`, l: R`$3$`, w: R`$9-6=3$`, p: 'integrate(x**2-2,(x,0,3))', min: 1 },
      { a: R`**Geben Sie** $\int_5^5 x^7 dx$ ohne Rechnung **an**.`, l: R`$0$`, w: 'Beide Grenzen sind gleich.', p: 'integrate(x**7,(x,5,5))', min: .5 },
      { a: R`Für welches $b>0$ gilt $\int_0^b 2x dx=49$?`, l: R`$b=7$`, w: R`$b^2=49$`, p: 'max(loese(integrate(2*x,(x,0,b))-49,b))', min: 1, afb: 2 },
    ],
    [
      { a: R`Es ist $\int_0^4 f(x) dx=6$. **Geben Sie** $\int_0^4 3\cdot f(x) dx$ **an**.`, l: R`$18$`, p: '3*6', min: .5 },
      { a: R`Es ist $\int_0^2 f(x) dx=5$ und $\int_2^6 f(x) dx=-1$. **Bestimmen Sie** $\int_0^6 f(x) dx$.`, l: R`$4$`, w: R`$5+(-1)=4$`, p: '5+(-1)', min: 1 },
      { a: R`Es ist $\int_1^3 f(x) dx=7$. **Geben Sie** $\int_3^1 f(x) dx$ **an**.`, l: R`$-7$`, w: 'Grenzen vertauscht, Vorzeichen wechselt', p: '-7', min: .5 },
      { a: R`Es ist $\int_0^2 f(x) dx=9$ und $\int_0^2 g(x) dx=2$. **Bestimmen Sie** $\int_0^2 (f(x)-2g(x)) dx$.`, l: R`$5$`, w: R`$9-2\cdot2=5$`, p: '9-2*2', min: 1, afb: 2 },
    ],
    [
      { a: R`$F$ ist eine Stammfunktion von $f$. **Bestimmen Sie** $\int_0^3 f(x) dx$ mit der Tabelle.`, l: R`$1$`, w: R`$F(3)-F(0)=5-4$`, p: '5-4', min: 1,
        bild: { tabelle: [['$x$', '$0$', '$1$', '$2$', '$3$'], ['$F(x)$', '$4$', '$1$', '$0$', '$5$']] } },
      { a: R`**Berechnen Sie** $\int_2^7 3 dx$.`, l: R`$15$`, w: R`Rechteck: $5\cdot3=15$`, p: 'integrate(3,(x,2,7))', min: .5 },
      { a: R`**Berechnen Sie** $\int_0^1 (4x^3+2x) dx$.`, l: R`$2$`, w: R`$1+1=2$`, p: 'integrate(4*x**3+2*x,(x,0,1))', min: 1 },
      { a: R`Warum spielt die Konstante $C$ der Stammfunktion beim bestimmten Integral keine Rolle?`, l: R`Sie hebt sich in $F(b)-F(a)$ auf.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'orientiert', name: 'Orientierter Flächeninhalt', saetze: [
    [
      { a: R`**Bestimmen Sie** $\int_0^3 f(x) dx$ mithilfe von Dreiecksflächen.`, l: R`$1,5$`, w: R`$2-0,5=1,5$`, p: '2*2/2-1*1/2', min: 1,
        bild: { graph: { x: [-1, 5], y: [-3, 3], geraden: [[-1, 2]] } } },
      { a: R`**Ergänzen Sie:** Flächen unterhalb der $x$-Achse gehen in das Integral … ein.`, l: 'negativ', min: .5 },
      { a: R`Über $[0;5]$ liegen $7 FE$ oberhalb und $4 FE$ unterhalb der $x$-Achse. **Geben Sie** Integral und Flächeninhalt **an**.`, l: R`Integral $3$, Flächeninhalt $11 FE$`, p: '(7-4,7+4)', min: 1 },
      { a: R`Es gilt $\int_0^4 f(x) dx=0$. Muss dann $f(x)=0$ für alle $x$ in $[0;4]$ sein?`, l: R`Nein, positive und negative Anteile können sich aufheben.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** $\int_{-2}^2 x^3 dx$ ohne Rechnung **an**.`, l: R`$0$`, w: 'Graph punktsymmetrisch zum Ursprung', p: 'integrate(x**3,(x,-2,2))', min: .5 },
      { a: R`Der Graph von $f$ ist symmetrisch zur $y$-Achse, $\int_0^3 f(x) dx=4$. **Geben Sie** $\int_{-3}^3 f(x) dx$ **an**.`, l: R`$8$`, w: R`$2\cdot4=8$`, p: '2*4', min: 1 },
      { a: R`**Entscheiden Sie** ohne Rechnung: Ist $\int_0^2 (-x^2-1) dx$ negativ?`, l: R`Ja, der Graph liegt unterhalb der $x$-Achse.`, p: 'integrate(-x**2-1,(x,0,2))<0', min: 1 },
      { a: R`Welches Integral hat den Wert null?`, wahl: [R`$\int_{-1}^1 x^2 dx$`, R`$\int_0^2 x dx$`, R`$\int_{-3}^3 x dx$`], l: R`C: Die Teilflächen heben sich auf.`, min: 1 },
    ],
    [
      { a: R`**Bestimmen Sie** $\int_0^6 f(x) dx$.`, l: R`$4$`, w: R`$4+2-2=4$`, p: '2*2+2*2/2-2*2/2', min: 1,
        bild: { graph: { x: [0, 6], y: [-3, 3], linien: [[[0, 2], [2, 2], [6, -2]]] } } },
      { a: R`Es ist $\int_1^3 f(x) dx=-6$, $f$ hat keine Nullstelle in $[1;3]$. Wie groß ist die Fläche zwischen Graph und $x$-Achse?`, l: R`$6 FE$`, p: 'abs(-6)', min: 1 },
      { a: R`Kann ein bestimmtes Integral negativ sein? Kann ein Flächeninhalt negativ sein?`, l: 'Integral: ja, Flächeninhalt: nein', min: .5 },
      { a: R`**Berechnen Sie** $\int_0^3 (x^2-9) dx$.`, l: R`$-18$`, w: R`$9-27=-18$`, p: 'integrate(x**2-9,(x,0,3))', min: 1 },
    ],
  ] },
  { id: 'flaechen', name: 'Flächen an Graphen', saetze: [
    [
      { a: R`Gezeigt ist der Graph von $f(x)=4-x^2$. **Berechnen Sie** den markierten Flächeninhalt.`, l: R`$\frac{32}{3} FE$`, w: R`$2\cdot(8-\frac{8}{3})=\frac{32}{3}$`, p: 'integrate(4-x**2,(x,-2,2))', min: 1.5,
        bild: { graph: { x: [-3, 3], y: [-1, 5], f: [(x) => 4 - x * x], flaeche: [-2, 2] } } },
      { a: R`Gesucht ist die Fläche, die ein Graph mit der $x$-Achse einschließt. **Nennen Sie** den ersten Schritt.`, l: 'Nullstellen bestimmen', w: 'Sie sind die Integrationsgrenzen.', min: .5 },
      { a: R`**Berechnen Sie** die Fläche unter dem Graphen von $f(x)=x^2$ über $[0;3]$.`, l: R`$9 FE$`, p: 'integrate(x**2,(x,0,3))', min: 1 },
    ],
    [
      { a: R`Gezeigt sind $f(x)=x+2$ und $g(x)=x^2$. **Geben Sie** ein Integral für die markierte Fläche **an**.`, l: R`$\int_{-1}^2 (x+2-x^2) dx$`, w: 'obere minus untere Funktion', min: 1,
        bild: { graph: { x: [-3, 4], y: [-1, 5], f: [(x) => x + 2, (x) => x * x], flaeche: [-1, 2] } } },
      { a: R`**Bestimmen Sie** die Schnittstellen der Graphen von $f(x)=x^2$ und $g(x)=3x$.`, l: R`$x_1=0$, $x_2=3$`, w: R`$x\cdot(x-3)=0$`, p: 'loese(x**2-3*x,x)', min: .5 },
      { a: R`Die Graphen von $f(x)=2x$ und $g(x)=x^2$ schneiden sich bei $0$ und $2$. **Berechnen Sie** die eingeschlossene Fläche.`, l: R`$\frac{4}{3} FE$`, w: R`$4-\frac{8}{3}=\frac{4}{3}$`, p: 'integrate(2*x-x**2,(x,0,2))', min: 1.5 },
      { a: R`Zwischen zwei benachbarten Schnittstellen ist $\int_a^b (f(x)-g(x)) dx=-5$. Welcher Graph liegt dort oben?`, l: R`der Graph von $g$ (Fläche: $5 FE$)`, min: .5 },
    ],
    [
      { a: R`**Bestimmen Sie** die Nullstellen von $f(x)=x^2-4x$.`, l: R`$x_1=0$, $x_2=4$`, w: R`$x\cdot(x-4)=0$`, p: 'loese(x**2-4*x,x)', min: .5 },
      { a: R`$f$ wechselt nur bei $x=2$ das Vorzeichen. Welcher Term gibt die Fläche zwischen Graph und $x$-Achse über $[0;5]$ an?`, wahl: [R`$|\int_0^5 f(x) dx|$`, R`$|\int_0^2 f(x) dx|+|\int_2^5 f(x) dx|$`, R`$\int_0^2 f(x) dx+\int_2^5 f(x) dx$`], l: 'B: Beträge der Teilintegrale addieren', min: 1.5 },
      { a: R`**Berechnen Sie** die Fläche zwischen dem Graphen von $f(x)=x-1$ und der $x$-Achse über $[0;3]$.`, l: R`$2,5 FE$`, w: R`$\frac{1}{2}+2=2,5$, Nullstelle bei $1$`, p: 'integrate(1-x,(x,0,1))+integrate(x-1,(x,1,3))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Bestimmen Sie** den markierten Flächeninhalt.`, l: R`$4,5 FE$`, w: R`Dreieck: $\frac{1}{2}\cdot3\cdot3=4,5$`, p: '3*3/2', min: 1,
        bild: { graph: { x: [-1, 5], y: [-1, 5], f: [() => 3, (x) => x], flaeche: [0, 3] } } },
      { a: R`**Berechnen Sie** die Fläche unter dem Graphen von $f(x)=x^3$ über $[0;2]$.`, l: R`$4 FE$`, w: R`$\frac{1}{4}\cdot16=4$`, p: 'integrate(x**3,(x,0,2))', min: 1 },
      { a: R`Wie groß ist die Fläche zwischen den Graphen von $f(x)=x^2+1$ und $g(x)=x^2$ über $[0;6]$?`, l: R`$6 FE$`, w: R`Differenz konstant $1$, also $6\cdot1$`, p: 'integrate(x**2+1-x**2,(x,0,6))', min: 1, afb: 2 },
      { a: R`Für welches $k>0$ ist die Fläche unter $f(x)=x$ über $[0;k]$ genau $8 FE$ groß?`, l: R`$k=4$`, w: R`$\frac{1}{2}k^2=8$`, p: 'max(loese(integrate(x,(x,0,k))-8,k))', min: 1 },
    ],
  ] },
  { id: 'rekonstruktion', name: 'Bestand aus Änderungsrate', saetze: [
    [
      { a: R`$f$ gibt die Zuflussrate eines Beckens in $m^3/h$ an. Was gibt $\int_0^5 f(t) dt$ an?`, l: R`das in den ersten 5 Stunden zugeflossene Volumen in $m^3$`, min: .5 },
      { a: R`Gezeigt ist die Zuflussrate eines leeren Beckens. **Bestimmen Sie** das Volumen nach $6 h$.`, l: R`$15 m^3$`, w: R`$4\cdot3+\frac{1}{2}\cdot2\cdot3=15$`, p: '4*3+2*3/2', min: 1.5,
        bild: { graph: { x: [0, 7], y: [0, 4], linien: [[[0, 3], [4, 3], [6, 0]]], nx: '$t$ in h', ny: '$f(t)$ in $m^3/h$' } } },
      { a: R`Ein Körper startet mit $v(t)=2t$ ($t$ in s, $v$ in m/s). **Berechnen Sie** den Weg in den ersten $3 s$.`, l: R`$9 m$`, w: R`$\int_0^3 2t dt=9$`, p: 'integrate(2*t,(t,0,3))', min: 1 },
      { a: R`In einem Tank sind $20 l$. Es fließen $4 l$ pro Minute zu. **Geben Sie** das Volumen nach $5 min$ **an**.`, l: R`$40 l$`, w: R`$20+5\cdot4=40$`, p: '20+5*4', min: .5 },
    ],
    [
      { a: R`**Ergänzen Sie:** Bestand zum Zeitpunkt $b$ = Bestand bei $t=0$ + …`, l: R`… $\int_0^b f(t) dt$ mit der Änderungsrate $f$`, min: .5 },
      { a: R`Ein Bestand hat die Änderungsrate $f(t)=6t$ und den Anfangsbestand $10$. **Bestimmen Sie** $B(t)$.`, l: R`$B(t)=3t^2+10$`, p: 'integrate(6*t,t)+10', min: 1 },
      { a: R`Gezeigt ist die Änderungsrate eines Bestands. Zu welchem Zeitpunkt ist der Bestand am größten?`, l: R`bei $t=4$`, w: 'Dort wechselt die Rate von Zunahme zu Abnahme.', p: '4', min: 1, afb: 2,
        bild: { graph: { x: [0, 7], y: [-3, 4], geraden: [[-1, 4]], nx: '$t$', ny: '$f(t)$' } } },
      { a: R`Eine Rate ist in Liter pro Minute angegeben, die Zeit in Minuten. **Nennen Sie** die Einheit des Integrals.`, l: 'Liter', min: .5 },
    ],
    [
      { a: R`Die Änderungsrate eines Bestands ist negativ. Was bedeutet das für den Bestand?`, l: 'Der Bestand nimmt ab.', min: .5 },
      { a: R`Ein Tank verliert $8 h$ lang $3 l$ pro Stunde. **Geben Sie** die Änderung des Volumens **an**.`, l: R`$-24 l$`, w: R`$8\cdot(-3)=-24$`, p: '8*(-3)', min: .5 },
      { a: R`Eine Pflanze ist $12 cm$ hoch und wächst $0,5 cm$ pro Tag. **Berechnen Sie** die Höhe nach 10 Tagen.`, l: R`$17 cm$`, w: R`$12+10\cdot0,5=17$`, p: '12+10*0.5', min: 1 },
      { a: R`Das Integral der Änderungsrate eines Wasserstands über einen Tag ist null. Was folgt für den Wasserstand?`, l: 'Er ist am Ende des Tages so hoch wie am Anfang.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'mittelwert', name: 'Mittelwert', saetze: [
    [
      { a: R`**Geben Sie** die Formel für den Mittelwert von $f$ auf $[a;b]$ **an**.`, l: R`$\frac{1}{b-a}\cdot\int_a^b f(x) dx$`, min: .5 },
      { a: R`Es ist $\int_1^5 f(x) dx=12$. **Bestimmen Sie** den Mittelwert von $f$ auf $[1;5]$.`, l: R`$3$`, w: R`$12:4=3$`, p: '12/(5-1)', min: .5 },
      { a: R`**Berechnen Sie** den Mittelwert von $f(x)=3x^2$ auf $[0;2]$.`, l: R`$4$`, w: R`$\frac{1}{2}\cdot8=4$`, p: 'integrate(3*x**2,(x,0,2))/2', min: 1 },
      { a: R`Der Mittelwert von $f$ auf $[2;8]$ ist $5$. **Bestimmen Sie** $\int_2^8 f(x) dx$.`, l: R`$30$`, w: R`$6\cdot5=30$`, p: '5*(8-2)', min: 1 },
    ],
    [
      { a: R`**Bestimmen Sie** den Mittelwert von $f$ auf $[0;4]$.`, l: R`$2$`, w: 'bei einer Geraden: Funktionswert in der Mitte', p: 'integrate(x/2+1,(x,0,4))/4', min: 1,
        bild: { graph: { x: [-1, 5], y: [-1, 4], geraden: [[.5, 1]] } } },
      { a: R`Ein Rechteck über $[a;b]$ hat den Mittelwert von $f>0$ als Höhe. Welche Fläche ist genauso groß?`, l: R`die Fläche unter dem Graphen von $f$ über $[a;b]$`, min: 1 },
      { a: R`Kim berechnet den Mittelwert von $f(x)=x^2$ auf $[0;3]$ als $\frac{0+9}{2}=4,5$. **Korrigieren Sie**.`, l: R`$\frac{1}{3}\cdot9=3$`, w: 'Integral durch Intervalllänge, nicht Mittel der Randwerte', p: 'integrate(x**2,(x,0,3))/3', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Geben Sie** den Mittelwert von $f(x)=7$ auf $[2;9]$ **an**.`, l: R`$7$`, p: 'integrate(7,(x,2,9))/(9-2)', min: .5 },
      { a: R`**Geben Sie** den Mittelwert von $f(x)=x^3$ auf $[-1;1]$ **an**.`, l: R`$0$`, w: 'Graph punktsymmetrisch zum Ursprung', p: 'integrate(x**3,(x,-1,1))/2', min: 1 },
      { a: R`Ein Zug fährt mit $v(t)=4t$ an ($t$ in s, $v$ in m/s). **Berechnen Sie** die mittlere Geschwindigkeit in den ersten $5 s$.`, l: R`$10 m/s$`, w: R`Weg $50 m$ in $5 s$`, p: 'integrate(4*t,(t,0,5))/5', min: 1.5 },
      { a: R`Kann der Mittelwert einer Funktion auf einem Intervall null sein, obwohl sie dort auch positive Werte hat?`, l: R`Ja, wenn sich positive und negative Anteile aufheben.`, min: 1, afb: 2 },
    ],
  ] },
] });

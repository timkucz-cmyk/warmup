/* Mathe 9 – Basal: je Satz vier Themen aus Klasse 5 bis 8. Datenformat: README.md */
'use strict';
WARMUP.thema('m9-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{2}{3}+\frac{1}{4}$.`, l: R`$\frac{11}{12}$`, w: R`$\frac{8}{12}+\frac{3}{12}$`, p: 'B(2,3)+B(1,4)', min: 1 },
      { t: 'Prozente', a: R`**Berechne** $15 %$ von $80 €$.`, l: R`$12 €$`, w: R`$8 €+4 €$`, p: '80*15/100', min: 1 },
      { t: 'Gleichungen', a: R`**Löse** die Gleichung $3x-7=11$.`, l: R`$x=6$`, w: R`$3x=18$`, p: 'loese(3*x-7-11,x)', min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $2,5 m^2$ in $\text{dm}^2$ **um**.`, l: R`$250 dm^2$`, w: R`$1 m^2=100 dm^2$`, p: '2.5*100', min: .5 },
    ],
    [
      { t: 'Funktionen', a: R`**Gib** die Funktionsgleichung der Geraden **an**.`, l: R`$y=\frac{1}{2}x+1$`, p: 'x/2+1', min: 1,
        bild: { graph: { x: [-3, 4], y: [-1, 4], geraden: [[.5, 1]] } } },
      { t: 'Negative Zahlen', a: R`**Berechne** $-8+3\cdot(-2)$.`, l: R`$-14$`, w: R`$-8-6$`, p: '-8+3*(-2)', min: .5 },
      { t: 'Terme', a: R`**Vereinfache** $4(x-3)-2x$.`, l: R`$2x-12$`, w: R`$4x-12-2x$`, p: 'expand(4*(x-3)-2*x)', min: 1 },
      { t: 'Dreisatz', a: R`4 Hefte kosten $6 €$. Wie viel kosten 10 Hefte?`, l: R`$15 €$`, w: R`1 Heft: $1,50 €$`, p: '6/4*10', min: 1 },
    ],
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{3}{4}\cdot\frac{8}{9}$ und kürze.`, l: R`$\frac{2}{3}$`, w: R`$\frac{24}{36}$`, p: 'B(3,4)*B(8,9)', min: 1 },
      { t: 'Binomische Formeln', a: R`**Löse** die Klammer **auf**: $(x+5)^2$`, l: R`$x^2+10x+25$`, p: 'expand((x+5)**2)', min: .5 },
      { t: 'Flächen', a: R`Ein Dreieck hat die Grundseite $8 cm$ und die Höhe $5 cm$. **Berechne** den Flächeninhalt.`, l: R`$20 cm^2$`, w: R`$\frac{1}{2}\cdot 8\cdot 5$`, p: '8*5/2', min: 1 },
      { t: 'Prozente', a: R`Wie viel Prozent sind 12 von 48?`, l: R`$25 %$`, w: R`$\frac{12}{48}=\frac{1}{4}$`, p: '12/48', min: .5 },
    ],
    [
      { t: 'Dezimalzahlen', a: R`**Berechne** $0,6\cdot 0,05$.`, l: R`$0,03$`, w: R`$6\cdot 5=30$, drei Nachkommastellen`, p: '0.6*0.05', min: 1 },
      { t: 'Gleichungen', a: R`**Löse** die Gleichung $5x+4=2x-8$.`, l: R`$x=-4$`, w: R`$3x=-12$`, p: 'loese(5*x+4-2*x+8,x)', min: 1 },
      { t: 'Winkel', a: R`Zwei Winkel im Dreieck sind $35°$ und $65°$ groß. Wie groß ist der dritte?`, l: R`$80°$`, w: R`$180°-100°$`, p: '180-35-65', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $0,75 h$ in Minuten **um**.`, l: R`$45 min$`, w: R`$\frac{3}{4}$ von $60 min$`, p: '0.75*60', min: .5 },
    ],
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{5}{6}:\frac{10}{3}$ und kürze.`, l: R`$\frac{1}{4}$`, w: R`$\frac{5}{6}\cdot\frac{3}{10}=\frac{15}{60}$`, p: 'B(5,6)/B(10,3)', min: 1 },
      { t: 'Terme', a: R`**Klammere** so weit wie möglich **aus**: $6x^2-9x$`, l: R`$3x(2x-3)$`, p: '6*x**2-9*x', min: 1 },
      { t: 'Funktionen', a: R`**Berechne** die Nullstelle von $f(x)=-2x+6$.`, l: R`$x=3$`, w: R`$2x=6$`, p: 'loese(-2*x+6,x)', min: 1 },
      { t: 'Prozente', a: R`Eine Hose kostet $50 €$ und wird um $20 %$ reduziert. **Gib** den neuen Preis **an**.`, l: R`$40 €$`, w: R`$50 €-10 €$`, p: '50-50*20/100', min: .5 },
    ],
    [
      { t: 'Negative Zahlen', a: R`**Berechne** $(-4)^2-5^2$.`, l: R`$-9$`, w: R`$16-25$`, p: '(-4)**2-5**2', min: .5 },
      { t: 'Gleichungssysteme', a: R`**Bestimme** den Schnittpunkt von $y=x+1$ und $y=3x-5$.`, l: R`$S(3|4)$`, w: R`$x+1=3x-5$, also $2x=6$`, p: 'V(3,4)', min: 1.5 },
      { t: 'Flächen', a: R`Ein Trapez hat die parallelen Seiten $7 cm$ und $3 cm$ und die Höhe $4 cm$. **Berechne** den Flächeninhalt.`, l: R`$20 cm^2$`, w: R`$\frac{7+3}{2}\cdot 4$`, p: '(7+3)/2*4', min: 1 },
      { t: 'Zufall', a: R`Ein Würfel wird geworfen. Wie wahrscheinlich ist eine Zahl größer als 4?`, l: R`$\frac{1}{3}$`, w: R`5 und 6: $\frac{2}{6}$`, p: 'B(2,6)', min: .5 },
    ],
    [
      { t: 'Prozente', a: R`$30 %$ einer Klasse sind 9 Kinder. Wie viele Kinder sind in der Klasse?`, l: '30 Kinder', w: R`$10 %$ sind 3 Kinder`, p: '9/0.30', min: 1 },
      { t: 'Binomische Formeln', a: R`**Schreibe** als Produkt: $x^2-49$`, l: R`$(x-7)(x+7)$`, p: 'x**2-49', min: .5 },
      { t: 'Funktionen', a: R`Eine Gerade geht durch $A(1|2)$ und $B(3|8)$. **Berechne** die Steigung.`, l: R`$m=3$`, w: R`$\frac{8-2}{3-1}=\frac{6}{2}$`, p: 'B(8-2,3-1)', min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $3500 cm^3$ in Liter **um**.`, l: R`$3,5 l$`, w: R`$1 l=1000 cm^3$`, p: '3500/1000', min: .5 },
    ],
    [
      { t: 'Brüche', a: R`**Ordne** der Größe nach: $\frac{3}{8}$, $0,3$ und $\frac{1}{3}$`, l: R`$0,3<\frac{1}{3}<\frac{3}{8}$`, w: R`$\frac{3}{8}=0,375$`, p: "r'0,3<\\frac{1}{3}<\\frac{3}{8}'", min: 1 },
      { t: 'Formeln', a: R`**Stelle** $A=\frac{g\cdot h}{2}$ nach $h$ **um**.`, l: R`$h=\frac{2A}{g}$`, p: '2*A/g', min: 1 },
      { t: 'Dreisatz', a: R`6 gleiche Pumpen leeren ein Becken in $4 h$. Wie lange brauchen 8 Pumpen?`, l: R`$3 h$`, w: R`1 Pumpe: $24 h$`, p: '4*6/8', min: 1 },
      { t: 'Flächen', a: R`Ein Parallelogramm hat $A=42 cm^2$ und die Grundseite $7 cm$. **Berechne** die Höhe.`, l: R`$6 cm$`, w: R`$42:7$`, p: '42/7', min: .5 },
    ],
    [
      { t: 'Terme', a: R`**Löse** die Klammer **auf** und fasse zusammen: $5a-(2a-3)$`, l: R`$3a+3$`, w: R`$5a-2a+3$`, p: 'expand(5*a-(2*a-3))', min: 1 },
      { t: 'Brüche', a: R`**Berechne** $\frac{2}{5}$ von $45 kg$.`, l: R`$18 kg$`, w: R`$45:5=9$, $9\cdot 2=18$`, p: '45*2/5', min: .5 },
      { t: 'Mittelwert', a: R`**Berechne** den Mittelwert von $4$, $7$, $9$ und $12$.`, l: R`$8$`, w: R`$32:4$`, p: '(4+7+9+12)/4', min: 1 },
      { t: 'Winkel', a: R`Zwei Geraden schneiden sich, ein Winkel ist $70°$ groß. Wie groß ist sein Nebenwinkel?`, l: R`$110°$`, w: R`$180°-70°$`, p: '180-70', min: .5 },
    ],
    [
      { t: 'Funktionen', a: R`**Entscheide**, ob $P(2|7)$ auf dem Graphen von $f(x)=4x-1$ liegt.`, l: R`Ja, $4\cdot 2-1=7$.`, p: '4*2-1==7', min: .5 },
      { t: 'Potenzen', a: R`**Berechne** $2^5-3^2$.`, l: R`$23$`, w: R`$32-9$`, p: '2**5-3**2', min: .5 },
      { t: 'Prozente', a: R`Ein Preis steigt von $40 €$ auf $50 €$. Um wie viel Prozent ist er gestiegen?`, l: R`um $25 %$`, w: R`$\frac{10}{40}=\frac{1}{4}$`, p: '(50-40)/40', min: 1 },
      { t: 'Gleichungen', a: R`**Löse** die Gleichung $2(x+3)=16$.`, l: R`$x=5$`, w: R`$x+3=8$`, p: 'loese(2*(x+3)-16,x)', min: 1 },
    ],
    [
      { t: 'Bruch und Dezimalzahl', a: R`Welche Zahl gehört zur Marke $A$? **Gib** sie als Bruch **an**.`, l: R`$\frac{3}{4}$`, w: 'Viertelschritte', p: '0.75', min: .5, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 4, marken: { A: .75 } } } },
      { t: 'Gleichungssysteme', a: R`**Löse** das Gleichungssystem: $x+y=10$ und $x-y=4$`, l: R`$x=7$, $y=3$`, w: R`Addieren: $2x=14$`, p: '((10+4)/2,(10-4)/2)', min: 1.5 },
      { t: 'Negative Zahlen', a: R`Um $6$ Uhr sind es $-7 °C$, mittags $5 °C$. Um wie viel Grad ist die Temperatur gestiegen?`, l: R`um $12$ Grad`, w: R`$5-(-7)$`, p: '5-(-7)', min: .5 },
      { t: 'Volumen', a: R`Ein Quader ist $4 cm$ lang, $3 cm$ breit und $5 cm$ hoch. **Berechne** das Volumen.`, l: R`$60 cm^3$`, w: R`$4\cdot 3\cdot 5$`, p: '4*3*5', min: .5 },
    ],
    [
      { t: 'Binomische Formeln', a: R`**Ergänze:** $(x-\ldots)^2=x^2-8x+\ldots$`, l: R`$(x-4)^2=x^2-8x+16$`, p: '(x-8/2)**2', min: 1 },
      { t: 'Geschwindigkeit', a: R`Ein Zug fährt in $2,5 h$ genau $200 km$. **Berechne** die Durchschnittsgeschwindigkeit.`, l: R`$80 km/h$`, w: R`$200:2,5$`, p: '200/2.5', min: 1 },
      { t: 'Runden', a: R`**Runde** $4,3872$ auf Hundertstel.`, l: R`$4,39$`, p: 'runde(4.3872,2)', min: .5 },
      { t: 'Zufall', a: R`In einem Beutel sind 6 rote und 4 blaue Kugeln. Wie wahrscheinlich ist Blau?`, l: R`$\frac{4}{10}=40 %$`, p: 'B(4,6+4)', min: .5 },
    ],
  ] },
] });

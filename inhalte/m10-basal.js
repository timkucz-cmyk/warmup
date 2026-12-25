/* Mathe 10 – Basal: Grundlagen aus Klasse 5 bis 9. Datenformat: README.md */
'use strict';
WARMUP.thema('m10-basal', { basal: true, unterthemen: [
  { id: 'mix', name: 'Basal', saetze: [
    [
      { t: 'Brüche', a: R`**Berechne** $\frac{2}{3}+\frac{1}{4}$.`, l: R`$\frac{11}{12}$`, w: R`$\frac{8}{12}+\frac{3}{12}$`, p: 'B(2,3)+B(1,4)', min: 1 },
      { t: 'Prozente', a: R`Wie viel sind $15 %$ von $60 €$?`, l: R`$9 €$`, w: R`$10 %$ sind $6 €$, $5 %$ sind $3 €$.`, p: '60*15/100', min: 1 },
      { t: 'Lineare Funktionen', a: R`**Lies** die Funktionsgleichung **ab**.`, l: R`$y=2x-1$`, w: R`$y$-Achsenabschnitt $-1$, Steigung $2$`, p: '2*x-1', min: 1, bild: { graph: { x: [-2, 5], y: [-3, 4], geraden: [[2, -1]] } } },
      { t: 'Pythagoras', a: R`Katheten $6 cm$ und $8 cm$: Wie lang ist die Hypotenuse?`, l: R`$10 cm$`, w: R`$36+64=100$`, p: 'sqrt(6**2+8**2)', min: .5 },
    ],
    [
      { t: 'Gleichungen', a: R`**Löse** $4x-9=15$.`, l: R`$x=6$`, w: R`$4x=24$`, p: 'loese(4*x-9-15,x)', min: .5 },
      { t: 'Binomische Formeln', a: R`**Löse** die Klammer **auf**: $(x+4)^2$`, l: R`$x^2+8x+16$`, p: 'expand((x+4)**2)', min: .5 },
      { t: 'Einheiten', a: R`**Wandle** $2,5 m^2$ in $cm^2$ **um**.`, l: R`$25000 cm^2$`, w: R`$1 m^2=10000 cm^2$`, p: '2.5*100**2', min: 1 },
      { t: 'Zufall', a: R`Ein Würfel wird zweimal geworfen. **Berechne** die Wahrscheinlichkeit für zwei Sechsen.`, l: R`$\frac{1}{36}$`, w: R`$\frac{1}{6}\cdot\frac{1}{6}$`, p: 'B(1,6)**2', min: 1 },
    ],
    [
      { t: 'Negative Zahlen', a: R`**Berechne** $-7-(-12)$.`, l: R`$5$`, w: R`$-7+12$`, p: '-7-(-12)', min: .5 },
      { t: 'Flächen', a: R`**Berechne** den Flächeninhalt des Dreiecks.`, l: R`$24 cm^2$`, w: R`$\frac{1}{2}\cdot 8\cdot 6$`, p: '8*6/2', min: 1, bild: { punkte: { A: [0, 0], B: [8, 0], C: [1.3, 6], F: [1.3, 0] }, hoch: 5, flaeche: 'ABC', linien: ['CF'], rechts: ['BFC'], texte: { AB: '$8 cm$', 'CF<': '$6 cm$' } } },
      { t: 'Wurzeln', a: R`**Vereinfache** $\sqrt{50}$ durch teilweises Wurzelziehen.`, l: R`$5\sqrt{2}$`, w: R`$\sqrt{25\cdot 2}$`, p: 'sqrt(50)', min: 1 },
      { t: 'Prozente', a: R`Ein Preis sinkt von $80 €$ auf $60 €$. Um wie viel Prozent sinkt er?`, l: R`um $25 %$`, w: R`$\frac{20}{80}=\frac{1}{4}$`, p: '(80-60)/80*100', min: 1 },
    ],
    [
      { t: 'Dreisatz', a: R`$3$ Hefte kosten $2,40 €$. Wie viel kosten $5$ Hefte?`, l: R`$4 €$`, w: R`ein Heft: $0,80 €$`, p: '2.40/3*5', min: 1 },
      { t: 'Terme', a: R`**Vereinfache** $5a-2(a-3)$.`, l: R`$3a+6$`, w: R`$5a-2a+6$`, p: 'expand(5*a-2*(a-3))', min: 1 },
      { t: 'Winkel', a: R`Zwei Winkel eines Dreiecks sind $35°$ und $85°$ groß. **Berechne** den dritten.`, l: R`$60°$`, w: R`$180°-120°$`, p: '180-35-85', min: .5 },
      { t: 'Quadratische Funktionen', a: R`**Gib** den Scheitelpunkt von $f(x)=(x-3)^2+2$ **an**.`, l: R`$S(3|2)$`, p: 'V(3,2)', min: .5 },
    ],
    [
      { t: 'Gleichungen', a: R`**Löse** $x^2-25=0$.`, l: R`$x_1=5$, $x_2=-5$`, p: 'loese(x**2-25,x)', min: .5 },
      { t: 'Kreis', a: R`Ein Kreis hat den Radius $3 cm$. **Berechne** den Flächeninhalt. Lass $\pi$ stehen.`, l: R`$9\pi cm^2$`, w: R`$A=\pi r^2$`, p: 'pi*3**2', min: .5 },
      { t: 'Brüche', a: R`**Berechne** $\frac{3}{5}:\frac{9}{10}$.`, l: R`$\frac{2}{3}$`, w: R`$\frac{3}{5}\cdot\frac{10}{9}$`, p: 'B(3,5)/B(9,10)', min: 1 },
      { t: 'Daten', a: R`**Bestimme** den Median: $4$; $9$; $1$; $7$; $5$`, l: R`$5$`, w: R`geordnet: $1$; $4$; $5$; $7$; $9$`, p: 'median(4,9,1,7,5)', min: 1 },
    ],
    [
      { t: 'Lineare Funktionen', a: R`**Berechne** die Steigung der Geraden durch $A(1|2)$ und $B(3|8)$.`, l: R`$m=3$`, w: R`$\frac{8-2}{3-1}$`, p: '(8-2)/(3-1)', min: 1 },
      { t: 'Volumen', a: R`Ein Aquarium ist $5 dm$ lang, $4 dm$ breit und $3 dm$ hoch. Wie viele Liter passen hinein?`, l: R`$60 l$`, w: R`$1 dm^3=1 l$`, p: "'60 l'", min: 1 },
      { t: 'Binomische Formeln', a: R`**Faktorisiere** $x^2-49$.`, l: R`$(x+7)(x-7)$`, w: '3. binomische Formel', p: 'factor(x**2-49)', min: .5 },
      { t: 'Prozente', a: R`$12$ von $40$ Jugendlichen spielen ein Instrument. Wie viel Prozent sind das?`, l: R`$30 %$`, w: R`$\frac{12}{40}=\frac{3}{10}$`, p: '12/40*100', min: 1 },
    ],
    [
      { t: 'Gleichungssysteme', a: R`**Löse** das LGS: $y=x+1$ und $x+y=7$`, l: R`$x=3$, $y=4$`, w: R`$2x+1=7$`, p: '(7-1)/2,(7-1)/2+1', min: 1 },
      { t: 'Zufall', a: R`**Bestimme** die fehlende Wahrscheinlichkeit (Fragezeichen) im Baumdiagramm.`, l: R`$0,65$`, w: R`$1-0,35$`, p: '1-0.35', min: .5, bild: { baum: [['R', '0,35', [['R', '0,2'], ['B', '0,8']]], ['B', '?', [['R', '0,4'], ['B', '0,6']]]] } },
      { t: 'Dezimalzahlen', a: R`**Berechne** $0,4\cdot 0,2$.`, l: R`$0,08$`, w: 'zwei Nachkommastellen', p: '0.4*0.2', min: .5 },
      { t: 'Pythagoras', a: R`Hypotenuse $13 cm$, eine Kathete $5 cm$: Wie lang ist die andere Kathete?`, l: R`$12 cm$`, w: R`$169-25=144$`, p: 'sqrt(13**2-5**2)', min: 1 },
    ],
    [
      { t: 'Terme', a: R`**Klammere** so weit wie möglich **aus**: $6x^2+9x$`, l: R`$3x(2x+3)$`, p: '6*x**2+9*x', min: 1 },
      { t: 'Einheiten', a: R`**Wandle** $72 km/h$ in $m/s$ **um**.`, l: R`$20 m/s$`, w: R`$72:3,6$`, p: "'20 m/s'", min: 1 },
      { t: 'Negative Zahlen', a: R`**Berechne** $(-3)^2-4\cdot 2$.`, l: R`$1$`, w: R`$9-8$`, p: '(-3)**2-4*2', min: .5 },
      { t: 'Prozente', a: R`$20 %$ eines Betrags sind $14 €$. **Bestimme** den ganzen Betrag.`, l: R`$70 €$`, w: R`$14\cdot 5$`, p: '14/20*100', min: 1 },
    ],
    [
      { t: 'Quadratische Funktionen', a: R`**Lies** die Nullstellen **ab**.`, l: R`$x_1=-2$, $x_2=2$`, p: '-2,2', min: .5, bild: { graph: { x: [-4, 4], y: [-5, 2], f: [(x) => x * x - 4] } } },
      { t: 'Formeln', a: R`**Stelle** $U=2a+2b$ nach $a$ **um**.`, l: R`$a=\frac{U-2b}{2}$`, p: '(U-2*b)/2', min: 1 },
      { t: 'Brüche', a: R`**Berechne** $\frac{3}{4}$ von $28$.`, l: R`$21$`, w: R`$28:4=7$, $7\cdot 3=21$`, p: 'B(3,4)*28', min: .5 },
      { t: 'Flächen', a: R`Ein Trapez hat die parallelen Seiten $4 cm$ und $6 cm$ und die Höhe $3 cm$. **Berechne** den Flächeninhalt.`, l: R`$15 cm^2$`, w: R`$\frac{4+6}{2}\cdot 3$`, p: '(4+6)/2*3', min: 1 },
    ],
    [
      { t: 'Gleichungen', a: R`**Löse** $3(x+2)=x+12$.`, l: R`$x=3$`, w: R`$3x+6=x+12$, also $2x=6$`, p: 'loese(3*(x+2)-(x+12),x)', min: 1 },
      { t: 'Kreis', a: R`Ein Kreis hat den Durchmesser $10 cm$. **Berechne** den Umfang. Lass $\pi$ stehen.`, l: R`$10\pi cm$`, w: R`$u=\pi\cdot d$`, p: 'pi*10', min: .5 },
      { t: 'Daten', a: R`**Berechne** das arithmetische Mittel von $6$, $8$, $10$ und $12$.`, l: R`$9$`, w: R`$36:4$`, p: '(6+8+10+12)/4', min: .5 },
      { t: 'Wurzeln', a: R`Zwischen welchen benachbarten ganzen Zahlen liegt $\sqrt{40}$?`, l: R`zwischen $6$ und $7$`, w: R`$36<40<49$`, p: 'floor(sqrt(40)),floor(sqrt(40))+1', min: .5 },
    ],
    [
      { t: 'Prozente', a: R`Ein Rad für $400 €$ wird um $15 %$ reduziert. **Berechne** den neuen Preis.`, l: R`$340 €$`, w: R`$400\cdot 0,85$`, p: '400*(1-15/100)', min: 1 },
      { t: 'Antiproportional', a: R`$4$ gleiche Pumpen leeren ein Becken in $6 h$. Wie lange brauchen $3$ Pumpen?`, l: R`$8 h$`, w: R`$4\cdot 6=24$, $24:3=8$`, p: '4*6/3', min: 1 },
      { t: 'Binomische Formeln', a: R`Paul rechnet $(a-5)^2=a^2-25$. **Korrigiere**.`, l: R`$a^2-10a+25$`, p: 'expand((a-5)**2)', min: 1, afb: 2 },
      { t: 'Zufall', a: R`In einer Urne sind $3$ rote und $7$ blaue Kugeln. **Gib** die Wahrscheinlichkeit für „rot“ in Prozent **an**.`, l: R`$30 %$`, w: R`$\frac{3}{10}$`, p: '3/(3+7)*100', min: .5 },
    ],
    [
      { t: 'Winkel', a: R`**Berechne** $\alpha$.`, l: R`$\alpha=40°$`, w: R`Basiswinkel sind gleich: $180°-2\cdot 70°$`, p: '180-2*70', min: 1, bild: { punkte: { A: [0, 0], B: [4, 0], C: [2, 5.495] }, flaeche: 'ABC', winkel: { BAC: '$70°$', ACB: '$\\alpha$' }, texte: { BC: '$s$', CA: '$s$' } } },
      { t: 'Lineare Funktionen', a: R`**Berechne** die Nullstelle von $f(x)=2x-8$.`, l: R`$x=4$`, w: R`$2x=8$`, p: 'loese(2*x-8,x)', min: .5 },
      { t: 'Potenzen', a: R`**Berechne** $2^3+3^2$.`, l: R`$17$`, w: R`$8+9$`, p: '2**3+3**2', min: .5 },
      { t: 'Volumen', a: R`Ein Prisma hat die Grundfläche $12 cm^2$ und die Höhe $5 cm$. **Berechne** das Volumen.`, l: R`$60 cm^3$`, w: R`$V=G\cdot h$`, p: '12*5', min: .5 },
    ],
  ] },
] });

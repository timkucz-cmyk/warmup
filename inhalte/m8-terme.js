/* Mathe 8 – Terme. Datenformat: README.md */
'use strict';
(() => {
const rechteck = (b, h, texte) => ({ punkte: { A: [0, 0], B: [b, 0], C: [b, h], D: [0, h] }, flaeche: 'ABCD', texte });
// Rechteck, durch PQ in zwei Teile zerlegt
const zerlegt = (p, b, h, texte) => ({ punkte: { A: [0, 0], P: [p, 0], B: [b, 0], C: [b, h], Q: [p, h], D: [0, h] }, flaeche: 'APBCQD', linien: ['PQ'], texte });
// Rechteck aus vier Feldern
const vier = (p, q, b, h, texte) => ({ punkte: { A: [0, 0], P: [p, 0], B: [b, 0], R: [b, q], C: [b, h], Q: [p, h], D: [0, h], S: [0, q] }, flaeche: 'APBRCQDS', linien: ['PQ', 'SR'], texte });

WARMUP.thema('m8-terme', { unterthemen: [
  { id: 'aufstellen', name: 'Terme aufstellen und deuten', saetze: [
    [
      { a: R`**Gib** einen Term **an**: das Dreifache einer Zahl $x$, vermindert um 5`, l: R`$3x-5$`, p: '3*x-5', min: .5 },
      { a: R`**Gib** einen Term für den Umfang des Rechtecks **an**.`, l: R`$2a+8$`, w: R`$2\cdot a+2\cdot 4$`, p: '2*a+2*4', min: 1, bild: rechteck(5, 2.6, { AB: '$a$', BC: '$4$' }) },
      { a: R`Eine Kinokarte kostet $9 €$, eine Tüte Popcorn $4 €$. Was gibt der Term $9k+4p$ an?`, l: R`den Preis in Euro für $k$ Karten und $p$ Tüten Popcorn`, min: 1 },
      { a: R`Emre ist $x$ Jahre alt, seine Schwester ist 3 Jahre jünger. **Gib** einen Term für die Summe ihrer Alter **an**.`, l: R`$2x-3$`, w: R`$x+(x-3)$`, p: 'x+(x-3)', min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Term passt? „Addiere 4 zu einer Zahl und verdopple das Ergebnis.“`, wahl: [R`$2x+4$`, R`$2\cdot(x+4)$`, R`$x+2\cdot 4$`], l: R`B: $2\cdot(x+4)$`, w: 'Erst addieren, deshalb die Klammer.', p: '2*(x+4)', min: 1 },
      { a: R`Ein Taxi kostet $4 €$ Grundpreis und $2 €$ je Kilometer. **Gib** einen Term für $x$ Kilometer **an**.`, l: R`$2x+4$`, p: '2*x+4', min: .5 },
      { a: R`**Beschreibe** den Term $\frac{x}{2}+7$ in Worten.`, l: R`die Hälfte einer Zahl, vermehrt um 7`, min: .5 },
      { a: R`$n$ ist eine natürliche Zahl. **Gib** einen Term für die nächstgrößere Zahl **an**.`, l: R`$n+1$`, p: 'n+1', min: .5 },
    ],
    [
      { a: R`Aus Hölzchen werden Quadrate in einer Reihe gelegt. Wie viele Hölzchen kommen je Quadrat dazu?`, l: R`3 Hölzchen`, w: 'Eine Seite ist schon da.', min: .5,
        bild: { punkte: { A: [0, 0], B: [2, 0], C: [4, 0], D: [6, 0], E: [0, 2], F: [2, 2], G: [4, 2], H: [6, 2] }, linien: ['AB', 'BC', 'CD', 'EF', 'FG', 'GH', 'AE', 'BF', 'CG', 'DH'], dots: 'ABCDEFGH' } },
      { a: R`Eine Figur besteht aus 4 Hölzchen, mit jedem Schritt kommen 3 dazu. **Gib** einen Term für die Anzahl nach $n$ Schritten **an**.`, l: R`$3n+4$`, p: '4+3*n', min: 1 },
      { a: R`Was bedeutet die 15 im Term $15+0,2\cdot x$ für einen Handytarif mit $x$ Gesprächsminuten?`, l: R`die Grundgebühr, also die Kosten bei 0 Minuten`, min: 1 },
      { a: R`$n$ ist eine natürliche Zahl. Warum ist $2n$ immer gerade?`, l: R`$2n$ ist ein Vielfaches von 2, also durch 2 teilbar.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'berechnen', name: 'Terme berechnen', saetze: [
    [
      { a: R`**Berechne** $5x-3$ für $x=4$.`, l: R`$17$`, w: R`$5\cdot 4-3$`, p: '5*4-3', min: .5 },
      { a: R`**Berechne** $x^2$ für $x=-3$.`, l: R`$9$`, w: R`$(-3)\cdot(-3)$`, p: '(-3)**2', min: .5 },
      { a: R`**Berechne** $2a-3b$ für $a=5$ und $b=-2$.`, l: R`$16$`, w: R`$10+6$`, p: '2*5-3*(-2)', min: 1 },
      { a: R`Für welches $x$ hat der Term $4x+1$ den Wert 21?`, l: R`$x=5$`, w: R`$4x=20$`, p: 'loese(4*x+1-21,x)', min: 1 },
    ],
    [
      { a: R`**Bestimme** den fehlenden Wert.`, l: R`$-7$`, w: R`$3\cdot(-2)-1$`, p: '3*(-2)-1', min: .5, bild: { tabelle: [['$x$', '$-2$', '$0$', '$2$'], ['$3x-1$', '?', '$-1$', '$5$']] } },
      { a: R`Jonas berechnet $2x^2$ für $x=3$ und erhält 36. **Korrigiere**.`, l: R`$18$`, w: R`Erst das Quadrat: $2\cdot 9$`, p: '2*3**2', min: 1, afb: 2 },
      { a: R`**Berechne** $\frac{x+6}{2}$ für $x=8$.`, l: R`$7$`, w: R`$\frac{14}{2}$`, p: '(8+6)/2', min: .5 },
      { a: R`**Berechne** $-x+4$ für $x=-6$.`, l: R`$10$`, w: R`$6+4$`, p: '-(-6)+4', min: .5 },
    ],
    [
      { a: R`Wann heißen zwei Terme äquivalent (gleichwertig)?`, l: R`wenn sie für jede Einsetzung denselben Wert haben`, min: .5 },
      { a: R`Die Terme $2x$ und $x^2$ haben für $x=2$ denselben Wert. Sind sie äquivalent?`, l: R`Nein, für $x=3$ gilt z. B. $2\cdot 3=6$, aber $3^2=9$.`, p: '2*x==x**2', min: 1, afb: 2 },
      { a: R`**Berechne** $a\cdot b-a$ für $a=6$ und $b=5$.`, l: R`$24$`, w: R`$30-6$`, p: '6*5-6', min: .5 },
      { a: R`**Berechne** $(x-2)\cdot(x+2)$ für $x=10$.`, l: R`$96$`, w: R`$8\cdot 12$`, p: '(10-2)*(10+2)', min: 1 },
    ],
  ] },
  { id: 'zusammenfassen', name: 'Zusammenfassen', saetze: [
    [
      { a: R`**Vereinfache** $7x-2x+x$.`, l: R`$6x$`, w: R`$x=1x$`, p: 'expand(7*x-2*x+x)', min: .5 },
      { a: R`**Vereinfache** $3a+5b-a+2b$.`, l: R`$2a+7b$`, p: 'expand(3*a+5*b-a+2*b)', min: 1 },
      { a: R`Welche Teile von $4x+4+x^2+x$ sind gleichartig?`, l: R`$4x$ und $x$`, min: .5 },
      { a: R`Mia rechnet $3x+4=7x$. **Nenne** ihren Fehler.`, l: R`$3x$ und $4$ sind nicht gleichartig, man kann nicht zusammenfassen.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Vereinfache** $4x\cdot 3x$.`, l: R`$12x^2$`, w: R`$4\cdot 3\cdot x\cdot x$`, p: '4*x*3*x', min: .5 },
      { a: R`**Vereinfache** $4x+3x$.`, l: R`$7x$`, p: '4*x+3*x', min: .5 },
      { a: R`**Vereinfache** $2a\cdot 5b$.`, l: R`$10ab$`, p: '2*a*5*b', min: .5 },
      { a: R`Welcher Term ist äquivalent zu $x+x+x\cdot x$?`, wahl: [R`$4x$`, R`$2x+x^2$`, R`$x^4$`], l: R`B: $2x+x^2$`, w: 'Punkt vor Strich', p: 'x+x+x*x', min: 1 },
    ],
    [
      { a: R`**Gib** den Umfang der Figur als möglichst einfachen Term **an**.`, l: R`$8x+6$`, w: R`$2\cdot 3x+2\cdot(x+3)$`, p: 'expand(2*3*x+2*(x+3))', min: 1, bild: rechteck(5.4, 2.8, { AB: '$3x$', BC: '$x+3$' }) },
      { a: R`**Vereinfache** $2x^2+3x-x^2-5x$.`, l: R`$x^2-2x$`, p: 'expand(2*x**2+3*x-x**2-5*x)', min: 1 },
      { a: R`**Ergänze** den fehlenden Summanden: $5y+\square=2y$`, l: R`$-3y$`, p: '2*y-5*y', min: .5 },
      { a: R`**Vereinfache** $6x:2$.`, l: R`$3x$`, p: '6*x/2', min: .5 },
    ],
  ] },
  { id: 'klammern', name: 'Ausmultiplizieren, Ausklammern', saetze: [
    [
      { a: R`**Ergänze** das Distributivgesetz: $a\cdot(b+c)=$ …`, l: R`$a\cdot b+a\cdot c$`, p: 'expand(a*(b+c))', min: .5 },
      { a: R`**Löse** die Klammer **auf**: $4(x-3)$`, l: R`$4x-12$`, p: 'expand(4*(x-3))', min: .5 },
      { a: R`**Klammere** 6 **aus**: $6x+18$`, l: R`$6(x+3)$`, p: '6*x+18', min: .5 },
      { a: R`Leo rechnet $5(x+2)=5x+2$. **Korrigiere**.`, l: R`$5x+10$`, w: 'Beide Summanden mit 5 multiplizieren.', p: 'expand(5*(x+2))', min: 1 },
    ],
    [
      { a: R`**Gib** den Flächeninhalt des großen Rechtecks als Term ohne Klammer **an**.`, l: R`$3x+15$`, w: R`$3\cdot(x+5)$`, p: 'expand(3*(x+5))', min: 1, bild: zerlegt(2.2, 6.2, 2.5, { AP: '$x$', PB: '$5$', DA: '$3$' }) },
      { a: R`**Löse** die Klammer **auf**: $-2(x-4)$`, l: R`$-2x+8$`, w: R`$(-2)\cdot(-4)=8$`, p: 'expand(-2*(x-4))', min: .5 },
      { a: R`**Klammere** $x$ **aus**: $x^2+7x$`, l: R`$x(x+7)$`, p: 'x**2+7*x', min: .5 },
      { a: R`**Vereinfache** $3(x+2)-x$.`, l: R`$2x+6$`, w: R`$3x+6-x$`, p: 'expand(3*(x+2)-x)', min: 1 },
    ],
    [
      { a: R`Was passiert mit den Vorzeichen in der Klammer, wenn ein Minus davor steht?`, l: R`Beim Auflösen drehen sich alle Vorzeichen um.`, min: .5 },
      { a: R`**Löse** die Klammer **auf** und vereinfache: $8x-(3x-5)$`, l: R`$5x+5$`, w: R`$8x-3x+5$`, p: 'expand(8*x-(3*x-5))', min: 1 },
      { a: R`**Klammere** so weit wie möglich **aus**: $4x^2-12x$`, l: R`$4x(x-3)$`, p: "'4x(x-3)'", min: 1 },
      { a: R`Wie heißt das Vorgehen von $7a+7b$ zu $7(a+b)$?`, l: R`Ausklammern (Faktorisieren)`, min: .5 },
    ],
    [
      { a: R`Welcher Term ist äquivalent zu $10-2(x+1)$?`, wahl: [R`$8x+8$`, R`$12-2x$`, R`$8-2x$`], l: R`C: $8-2x$`, w: R`$10-2x-2$`, p: 'expand(10-2*(x+1))', min: 1 },
      { a: R`**Löse** die Klammer **auf**: $x(x-6)$`, l: R`$x^2-6x$`, p: 'expand(x*(x-6))', min: .5 },
      { a: R`**Berechne** geschickt: $7\cdot 18+7\cdot 2$`, l: R`$140$`, w: R`$7\cdot(18+2)$`, p: '7*18+7*2', min: .5 },
      { a: R`**Ergänze** die Klammer: $15a-10=5\cdot(\square)$`, l: R`$3a-2$`, p: 'expand((15*a-10)/5)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'summen', name: 'Klammer mal Klammer', saetze: [
    [
      { a: R`**Beschreibe** in einem Satz, wie man zwei Summen multipliziert.`, l: R`Jeden Summanden der ersten mit jedem der zweiten Klammer multiplizieren.`, min: .5 },
      { a: R`**Löse** die Klammern **auf** und fasse zusammen: $(x+2)(x+3)$`, l: R`$x^2+5x+6$`, w: R`$x^2+3x+2x+6$`, p: 'expand((x+2)*(x+3))', min: 1 },
      { a: R`**Löse** die Klammern **auf** und fasse zusammen: $(x+4)(x-1)$`, l: R`$x^2+3x-4$`, w: R`$x^2-x+4x-4$`, p: 'expand((x+4)*(x-1))', min: 1 },
      { a: R`Aylin rechnet $(x+3)(x+5)=x^2+15$. **Nenne** ihren Fehler.`, l: R`Die Produkte $5x$ und $3x$ fehlen, richtig: $x^2+8x+15$`, p: 'expand((x+3)*(x+5))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** den Flächeninhalt des großen Rechtecks als Summe **an**.`, l: R`$x^2+6x+8$`, w: R`$(x+4)(x+2)=x^2+2x+4x+8$`, p: 'expand((x+4)*(x+2))', min: 1.5, bild: vier(2.4, 2.4, 6, 4.2, { AP: '$x$', PB: '$4$', DS: '$2$', SA: '$x$' }) },
      { a: R`**Löse** die Klammern **auf**: $(a+b)(c+d)$`, l: R`$ac+ad+bc+bd$`, p: 'expand((a+b)*(c+d))', min: .5 },
      { a: R`**Löse** die Klammern **auf** und fasse zusammen: $(x-2)(x-5)$`, l: R`$x^2-7x+10$`, w: R`$x^2-5x-2x+10$`, p: 'expand((x-2)*(x-5))', min: 1 },
    ],
    [
      { a: R`Wie viele Produkte entstehen beim Auflösen von $(a+b)(x+y)$?`, l: R`4 Produkte`, w: R`$ax+ay+bx+by$`, p: '2*2', min: .5 },
      { a: R`**Löse** die Klammern **auf** und fasse zusammen: $(2x+1)(x+3)$`, l: R`$2x^2+7x+3$`, w: R`$2x^2+6x+x+3$`, p: 'expand((2*x+1)*(x+3))', min: 1 },
      { a: R`**Ergänze** die Zahl: $(x+2)(x+\square)=x^2+6x+8$`, l: R`$4$`, w: R`$2\cdot 4=8$ und $2+4=6$`, p: '8/2', min: 1, afb: 2 },
      { a: R`Welche Zahl ohne $x$ entsteht beim Auflösen von $(x-3)(x+7)$?`, l: R`$-21$`, w: R`$(-3)\cdot 7$`, p: '-3*7', min: .5 },
    ],
  ] },
  { id: 'binome', name: 'Binomische Formeln', saetze: [
    [
      { a: R`**Gib** die erste binomische Formel **an**: $(a+b)^2=$ …`, l: R`$a^2+2ab+b^2$`, p: 'expand((a+b)**2)', min: .5 },
      { a: R`**Löse** die Klammer **auf**: $(x+4)^2$`, l: R`$x^2+8x+16$`, p: 'expand((x+4)**2)', min: .5 },
      { a: R`**Löse** die Klammer **auf**: $(x-3)^2$`, l: R`$x^2-6x+9$`, p: 'expand((x-3)**2)', min: .5 },
      { a: R`Ben rechnet $(x+5)^2=x^2+25$. **Korrigiere**.`, l: R`$x^2+10x+25$`, w: R`Das mittlere Glied $2\cdot x\cdot 5$ fehlt.`, p: 'expand((x+5)**2)', min: 1 },
    ],
    [
      { a: R`**Gib** den Flächeninhalt der beiden Rechtecke, die keine Quadrate sind, zusammen als Term **an**.`, l: R`$2ab$`, w: R`$a\cdot b+a\cdot b$`, p: 'a*b+a*b', min: 1, bild: vier(3, 3, 5, 5, { AP: '$a$', PB: '$b$', DS: '$b$', SA: '$a$' }) },
      { a: R`**Gib** die dritte binomische Formel **an**: $(a+b)(a-b)=$ …`, l: R`$a^2-b^2$`, p: 'expand((a+b)*(a-b))', min: .5 },
      { a: R`**Löse** die Klammern **auf**: $(x+7)(x-7)$`, l: R`$x^2-49$`, p: 'expand((x+7)*(x-7))', min: .5 },
      { a: R`**Berechne** geschickt mit der dritten binomischen Formel: $21\cdot 19$`, l: R`$399$`, w: R`$(20+1)(20-1)=400-1$`, p: '21*19', min: 1, afb: 2 },
    ],
    [
      { a: R`**Schreibe** als Quadrat einer Klammer: $x^2+6x+9$`, l: R`$(x+3)^2$`, w: R`$2\cdot x\cdot 3=6x$`, p: "'(x+3)^2'", min: 1 },
      { a: R`**Schreibe** als Produkt: $x^2-16$`, l: R`$(x+4)(x-4)$`, p: "'(x+4)(x-4)'", min: .5 },
      { a: R`**Löse** die Klammer **auf**: $(2x+1)^2$`, l: R`$4x^2+4x+1$`, p: 'expand((2*x+1)**2)', min: 1 },
      { a: R`**Ergänze** das mittlere Glied: $(y-5)^2=y^2$ … $+25$`, l: R`$-10y$`, p: 'expand((y-5)**2-y**2-25)', min: .5 },
    ],
    [
      { a: R`Welcher Term ist äquivalent zu $(3-x)^2$?`, wahl: [R`$9-6x+x^2$`, R`$9-x^2$`, R`$9-6x-x^2$`], l: R`A: $9-6x+x^2$`, p: 'expand((3-x)**2)', min: 1 },
      { a: R`**Ergänze** die Zahl, damit eine binomische Formel passt: $x^2+12x+$ …`, l: R`$36$`, w: R`Hälfte von 12, dann quadrieren: $6^2$`, p: '(12/2)**2', min: 1 },
      { a: R`**Berechne** $31^2$ mit einer binomischen Formel.`, l: R`$961$`, w: R`$30^2+2\cdot 30\cdot 1+1^2$`, p: '31**2', min: 1 },
      { a: R`Lässt sich $x^2+9$ mit der dritten binomischen Formel als Produkt schreiben?`, l: R`Nein, dafür müsste ein Minus stehen: $x^2-9$`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

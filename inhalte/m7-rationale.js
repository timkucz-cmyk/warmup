/* Mathe 7 – Rationale Zahlen. Datenformat: README.md */
'use strict';
(() => {
// Zahlengerade von … bis … mit Pfeil von s nach t
const pfeil = (von, bis, s, t) => {
  const b = { punkte: { P: [von - .4, 0], Q: [bis + .5, 0], S: [s, .5], T: [t, .5] }, linien: ['PQ'], pfeile: ['ST'], dots: '', texte: {} };
  for (let z = von; z <= bis; z++) { const [k, l] = ['abcdefghij'[z - von], '0123456789'[z - von]]; b.punkte[k] = [z, 0]; b.punkte[l] = [z + .01, 0]; b.dots += k; if (z % 2 === 0) b.texte[k + l] = `$${z}$`; }
  return b;
};
WARMUP.thema('m7-rationale', { unterthemen: [
  { id: 'zahlengerade', name: 'Zahlengerade, Betrag, Ordnen', saetze: [
    [
      { a: R`**Lies** die Zahlen $A$, $B$ und $C$ **ab**.`, l: R`$A=-4$; $B=-1$; $C=3$`, p: '(-4,-1,3)', min: .5,
        bild: { strahl: { von: -5, bis: 5, schritt: 1, zahlen: [0, 1], marken: { A: -4, B: -1, C: 3 } } } },
      { a: R`**Gib** den Betrag von $-7$ **an**.`, l: R`$|{-7}|=7$`, w: 'Abstand zur Null', p: 'Abs(-7)', min: .5 },
      { a: R`**Ordne** von klein nach groß: $-3$; $2$; $-8$; $0$`, l: R`$-8<-3<0<2$`, p: "'-8<-3<0<2'", min: .5 },
      { a: R`Emre sagt: „$-9$ ist größer als $-4$, weil $9$ größer als $4$ ist.“ Hat Emre recht?`, l: R`Nein, $-9$ liegt weiter links: $-9<-4$.`, p: '-9>-4', min: 1, afb: 2 },
    ],
    [
      { a: R`Was gibt der Betrag einer Zahl auf der Zahlengerade an?`, l: 'den Abstand der Zahl zur Null', min: .5 },
      { a: R`**Nenne** alle Zahlen mit dem Betrag $6$.`, l: R`$6$ und $-6$`, p: 'loese(Abs(x)-6,x)', min: .5 },
      { a: R`**Nenne** alle ganzen Zahlen zwischen $-3$ und $2$.`, l: R`$-2$; $-1$; $0$; $1$`, p: 'tuple(range(-2,2))', min: .5 },
      { a: R`Welche Zahl liegt auf der Zahlengerade genau in der Mitte zwischen $-6$ und $2$?`, l: R`$-2$`, w: R`Abstand $8$, also von $-6$ aus $4$ nach rechts`, p: '(-6+2)/2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** die Gegenzahl von $-12$ **an**.`, l: R`$12$`, p: '-(-12)', min: .5 },
      { a: R`Welches Zeichen gehört zwischen $-15$ und $-11$: $<$ oder $>$?`, l: R`$-15<-11$`, p: "'-15<-11'", min: .5 },
      { a: R`Morgens sind es $-6 °C$, mittags $3 °C$. Um wie viel Grad ist die Temperatur gestiegen?`, l: R`um $9$ Grad`, w: R`$6$ Grad bis zur Null, dann noch $3$`, p: '3-(-6)', min: .5 },
      { a: R`Welche Zahl hat den größten Betrag?`, wahl: [R`$5$`, R`$-8$`, R`$7$`], l: R`B: $-8$`, w: R`$|{-8}|=8$`, min: 1 },
    ],
  ] },
  { id: 'addieren', name: 'Addieren und Subtrahieren', saetze: [
    [
      { a: R`**Berechne** $-7+4$.`, l: R`$-3$`, p: '-7+4', min: .5 },
      { a: R`**Berechne** $5-(-3)$.`, l: R`$8$`, w: R`$5+3$`, p: '5-(-3)', min: .5 },
      { a: R`**Ergänze:** Statt eine negative Zahl zu subtrahieren, kann man …`, l: '… ihre Gegenzahl addieren.', min: .5 },
      { a: R`Leni rechnet $-6-2=-4$. **Korrigiere**.`, l: R`$-6-2=-8$`, w: R`Von $-6$ geht es $2$ nach links.`, p: '-6-2', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Rechnung zeigt der Pfeil?`, wahl: [R`$3-5$`, R`$-2+5$`, R`$-2-5$`], l: R`B: $-2+5=3$`, w: R`Start bei $-2$, $5$ nach rechts`, min: 1,
        bild: pfeil(-3, 4, -2, 3) },
      { a: R`**Berechne** $-9+(-6)$.`, l: R`$-15$`, p: '-9+(-6)', min: .5 },
      { a: R`**Berechne** $4-11$.`, l: R`$-7$`, p: '4-11', min: .5 },
      { a: R`**Bestimme** $x$: $x+8=3$`, l: R`$-5$`, w: R`$3-8$`, p: '3-8', min: 1 },
    ],
    [
      { a: R`**Schreibe** ohne Klammern und **berechne**: $-2-(-10)$`, l: R`$-2+10=8$`, p: '-2-(-10)', min: .5 },
      { a: R`**Berechne** $-12+20-5$.`, l: R`$3$`, w: R`$8-5$`, p: '-12+20-5', min: .5 },
      { a: R`Ein Konto steht bei $-30 €$. Es werden $50 €$ eingezahlt. **Gib** den neuen Kontostand **an**.`, l: R`$20 €$`, p: '-30+50', min: .5 },
      { a: R`Ist die Summe zweier negativer Zahlen immer negativ? **Begründe** in einem Satz.`, l: R`Ja, man geht vom Negativen aus weiter nach links.`, w: R`z. B. $-3+(-4)=-7$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze** die beiden fehlenden Summen.`, l: R`$-9$ und $-4$`, p: '(-4+(-5),6+(-10))', min: 1,
        bild: { tabelle: [['$a$', '$-4$', '$6$'], ['$b$', '$-5$', '$-10$'], ['$a+b$', '?', '?']] } },
      { a: R`**Berechne** $-14-6$.`, l: R`$-20$`, p: '-14-6', min: .5 },
      { a: R`**Berechne** $7+(-13)$.`, l: R`$-6$`, w: R`$7-13$`, p: '7+(-13)', min: .5 },
      { a: R`Von welcher Zahl muss man $4$ subtrahieren, um $-9$ zu erhalten?`, l: R`von $-5$`, w: R`$-9+4$`, p: '-9+4', min: 1 },
    ],
  ] },
  { id: 'multiplizieren', name: 'Multiplizieren und Dividieren', saetze: [
    [
      { a: R`**Berechne** $-6\cdot 7$.`, l: R`$-42$`, p: '-6*7', min: .5 },
      { a: R`**Berechne** $(-8)\cdot(-5)$.`, l: R`$40$`, p: '(-8)*(-5)', min: .5 },
      { a: R`**Ergänze:** Haben zwei Faktoren verschiedene Vorzeichen, dann ist das Produkt …`, l: '… negativ.', min: .5 },
      { a: R`**Bestimme** $x$: $x\cdot(-4)=36$`, l: R`$-9$`, w: R`$36:(-4)$`, p: '36/(-4)', min: 1 },
    ],
    [
      { a: R`**Berechne** $-54:9$.`, l: R`$-6$`, p: '-54/9', min: .5 },
      { a: R`**Berechne** $(-63):(-7)$.`, l: R`$9$`, p: '(-63)/(-7)', min: .5 },
      { a: R`**Berechne** $(-2)\cdot(-3)\cdot(-5)$.`, l: R`$-30$`, w: R`$6\cdot(-5)$`, p: '(-2)*(-3)*(-5)', min: .5 },
      { a: R`Ein Produkt hat vier negative Faktoren und keinen positiven. Welches Vorzeichen hat es? **Begründe** kurz.`, l: 'Plus, denn je zwei Minuszeichen ergeben Plus.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** $(-3)^2$.`, l: R`$9$`, w: R`$(-3)\cdot(-3)$`, p: '(-3)**2', min: .5 },
      { a: R`Welche Rechnung hat ein negatives Ergebnis?`, wahl: [R`$(-4)\cdot(-6)$`, R`$(-24):(-6)$`, R`$24:(-6)$`], l: R`C: $24:(-6)=-4$`, p: '24/(-6)', min: 1 },
      { a: R`**Berechne** $-5\cdot 0\cdot(-17)$.`, l: R`$0$`, w: R`Ein Faktor ist $0$.`, p: '-5*0*(-17)', min: .5 },
      { a: R`Jonas sagt: „Minus und Minus ergibt immer Plus.“ **Prüfe** an $-3-4$.`, l: R`Falsch: $-3-4=-7$`, w: 'Die Regel gilt für Produkte und Quotienten.', p: '-3-4', min: 1, afb: 2 },
    ],
  ] },
  { id: 'brueche', name: 'Negative Brüche und Kommazahlen', saetze: [
    [
      { a: R`**Lies** die Zahlen $A$ und $B$ als Dezimalzahl **ab**.`, l: R`$A=-1,5$; $B=-0,25$`, p: '(-1.5,-0.25)', min: 1,
        bild: { strahl: { von: -2, bis: 1, schritt: 1, teil: 4, marken: { A: -1.5, B: -.25 } } } },
      { a: R`**Berechne** $-2,5+1,2$.`, l: R`$-1,3$`, p: '-2.5+1.2', min: .5 },
      { a: R`**Berechne** $-\frac{3}{4}+\frac{1}{4}$.`, l: R`$-\frac{1}{2}$`, w: R`$-\frac{2}{4}$`, p: '-B(3,4)+B(1,4)', min: .5 },
      { a: R`**Ordne** von klein nach groß: $-0,4$; $-0,35$; $-0,5$`, l: R`$-0,5<-0,4<-0,35$`, p: "'-0,5<-0,4<-0,35'", min: 1 },
    ],
    [
      { a: R`**Berechne** $-\frac{2}{3}\cdot\frac{3}{5}$.`, l: R`$-\frac{2}{5}$`, w: R`kürzen mit $3$`, p: '-B(2,3)*B(3,5)', min: 1 },
      { a: R`**Berechne** $(-0,3)\cdot(-4)$.`, l: R`$1,2$`, p: '(-0.3)*(-4)', min: .5 },
      { a: R`**Schreibe** $-\frac{3}{5}$ als Dezimalzahl.`, l: R`$-0,6$`, w: R`$-\frac{6}{10}$`, p: '-B(3,5)', min: .5 },
      { a: R`Welche Zahl ist größer: $-\frac{1}{3}$ oder $-\frac{1}{2}$? **Begründe** kurz.`, l: R`$-\frac{1}{3}$, sie liegt näher an der Null.`, p: 'max(-B(1,3),-B(1,2))', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** $-\frac{1}{2}-\frac{1}{4}$.`, l: R`$-\frac{3}{4}$`, w: R`$-\frac{2}{4}-\frac{1}{4}$`, p: '-B(1,2)-B(1,4)', min: 1 },
      { a: R`**Berechne** $-4,8:6$.`, l: R`$-0,8$`, p: '-4.8/6', min: .5 },
      { a: R`**Berechne** $-\frac{4}{5}:\frac{2}{5}$.`, l: R`$-2$`, w: R`$-\frac{4}{5}\cdot\frac{5}{2}$`, p: '-B(4,5)/B(2,5)', min: 1 },
      { a: R`Aylin rechnet $-1,5+0,7=-2,2$. **Korrigiere**.`, l: R`$-0,8$`, w: R`Von $-1,5$ geht es nach rechts.`, p: '-1.5+0.7', min: 1, afb: 2 },
    ],
  ] },
  { id: 'gesetze', name: 'Rechengesetze, Minusklammer', saetze: [
    [
      { a: R`**Berechne** $-8+2\cdot(-3)$.`, l: R`$-14$`, w: R`$-8-6$`, p: '-8+2*(-3)', min: .5 },
      { a: R`**Schreibe** ohne Klammer: $20-(a+b)$`, l: R`$20-a-b$`, p: '20-(a+b)', min: .5 },
      { a: R`**Berechne** geschickt: $-17+38+17$`, l: R`$38$`, w: R`$-17+17=0$`, p: '-17+38+17', min: .5 },
      { a: R`Noah rechnet $12-(5-3)=12-5-3=4$. **Korrigiere**.`, l: R`$12-5+3=10$`, w: 'Alle Vorzeichen in der Klammer wechseln.', p: '12-(5-3)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** geschickt: $(-4)\cdot 13\cdot(-25)$`, l: R`$1300$`, w: R`$(-4)\cdot(-25)=100$`, p: '(-4)*13*(-25)', min: 1 },
      { a: R`Was wird zuerst berechnet: Klammer, Punkt oder Strich? **Gib** die Reihenfolge **an**.`, l: 'Klammer, dann Punkt, dann Strich', min: .5 },
      { a: R`**Berechne** $(6-10)\cdot(-5)$.`, l: R`$20$`, w: R`$-4\cdot(-5)$`, p: '(6-10)*(-5)', min: .5 },
      { a: R`Welcher Term hat denselben Wert wie $9-(4-6)$?`, wahl: [R`$9-4+6$`, R`$9-4-6$`, R`$9+4-6$`], l: R`A: $9-4+6=11$`, p: '9-(4-6)', min: 1 },
    ],
    [
      { a: R`**Berechne** mit dem Distributivgesetz: $-7\cdot 98$`, l: R`$-686$`, w: R`$-7\cdot 100+7\cdot 2$`, p: '-7*98', min: 1 },
      { a: R`**Berechne** geschickt: $-3\cdot 17+(-3)\cdot 3$`, l: R`$-60$`, w: R`$-3\cdot(17+3)$`, p: '-3*17+(-3)*3', min: 1 },
      { a: R`Gilt $a-b=b-a$ für alle Zahlen? **Prüfe** mit $a=2$ und $b=5$.`, l: R`Nein: $2-5=-3$, aber $5-2=3$`, p: '2-5==5-2', min: 1, afb: 2 },
      { a: R`**Berechne** $30-(-8+18)$.`, l: R`$20$`, w: R`$30-10$`, p: '30-(-8+18)', min: .5 },
    ],
  ] },
  { id: 'mengen', name: 'Zahlenmengen', saetze: [
    [
      { a: R`Welche Zahlen gehören zu $\mathbb{Z}$?`, l: R`alle ganzen Zahlen: …; $-2$; $-1$; $0$; $1$; $2$; …`, min: .5 },
      { a: R`Welche der Zahlen sind natürliche Zahlen? $-3$; $0$; $\frac{1}{2}$; $5$`, l: R`$0$ und $5$`, min: .5 },
      { a: R`Gehört $-0,75$ zu $\mathbb{Q}$? **Begründe** kurz.`, l: R`Ja, denn $-0,75=-\frac{3}{4}$ ist ein Bruch.`, min: 1 },
      { a: R`Wahr oder falsch? Jede ganze Zahl ist auch eine rationale Zahl.`, l: R`Wahr, z. B. $-4=-\frac{4}{1}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** das Zeichen für die Menge der rationalen Zahlen.`, l: R`$\mathbb{Q}$`, min: .5 },
      { a: R`**Nenne** die kleinste natürliche Zahl.`, l: R`$0$`, min: .5 },
      { a: R`Welche Zahl ist ganz, aber nicht natürlich?`, wahl: [R`$-\frac{1}{2}$`, R`$-6$`, R`$0$`], l: R`B: $-6$`, min: 1 },
      { a: R`Gehört $\frac{12}{4}$ zu $\mathbb{N}$? **Begründe** kurz.`, l: R`Ja, denn $\frac{12}{4}=3$.`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

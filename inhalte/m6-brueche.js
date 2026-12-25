/* Mathe 6 – Brüche. Datenformat: README.md */
'use strict';
WARMUP.thema('m6-brueche', { unterthemen: [
  { id: 'anteile', name: 'Anteile erkennen', saetze: [
    [
      { a: R`Welcher Anteil der Fläche ist gefärbt?`, l: R`$\frac{3}{8}$`, w: R`$3$ von $8$ gleich großen Teilen`, p: 'B(3,4*2)', min: .5, bild: { bruch: [4, 2, 3] } },
      { a: R`Wie heißt die Zahl **unter** dem Bruchstrich?`, l: 'Nenner', min: .5 },
      { a: R`Eine Pizza hat $6$ gleich große Stücke. Ali isst $5$. Welcher Anteil bleibt übrig?`, l: R`$\frac{1}{6}$`, w: R`$6-5=1$ Stück`, p: 'B(6-5,6)', min: 1 },
      { a: R`**Schreibe** $3:7$ als Bruch.`, l: R`$\frac{3}{7}$`, p: 'B(3,7)', min: .5 },
    ],
    [
      { a: R`Welcher Anteil des Kreises ist gefärbt?`, l: R`$\frac{3}{4}$`, w: R`$3$ von $4$ gleich großen Teilen`, p: 'B(3*90,360)', min: .5, bild: { kreis: [['', 90, 1], ['', 90, 1], ['', 90, 1], ['', 90]] } },
      { a: R`Was gibt der Nenner eines Bruchs an?`, wahl: ['wie viele Teile gefärbt sind', 'in wie viele gleich große Teile geteilt wird', 'wie groß das Ganze ist'], l: 'B: in wie viele gleich große Teile geteilt wird', min: 1 },
      { a: R`In einer Klasse sind $25$ Kinder. $12$ kommen mit dem Rad. **Gib** den Anteil als Bruch **an**.`, l: R`$\frac{12}{25}$`, p: 'B(12,25)', min: .5 },
      { a: R`Wie viele Achtel sind ein Ganzes?`, l: R`$8$ Achtel`, w: R`$\frac{8}{8}=1$`, p: '8', min: .5 },
    ],
    [
      { a: R`Welcher Anteil der Fläche ist **nicht** gefärbt?`, l: R`$\frac{7}{10}$`, w: R`$7$ von $10$ Feldern`, p: 'B(5*2-3,5*2)', min: 1, bild: { bruch: [5, 2, 3] } },
      { a: R`Ein Rechteck wird in $4$ **verschieden** große Teile geteilt, ein Teil ist gefärbt. Ist sicher $\frac{1}{4}$ gefärbt?`, l: 'Nein, die Teile müssen gleich groß sein.', min: 1, afb: 2 },
      { a: R`Welcher Bruch ist gleich $1$: $\frac{1}{5}$, $\frac{5}{5}$ oder $\frac{5}{1}$?`, l: R`$\frac{5}{5}$`, w: R`$5:5=1$`, p: 'B(5,5)', min: .5 },
      { a: R`Ein Weg hat $9$ gleich lange Abschnitte. $4$ sind geschafft. Welcher Anteil fehlt noch?`, l: R`$\frac{5}{9}$`, w: R`$9-4=5$`, p: 'B(9-4,9)', min: 1 },
    ],
  ] },
  { id: 'kuerzen', name: 'Erweitern und Kürzen', saetze: [
    [
      { a: R`**Erweitere** $\frac{2}{5}$ mit $3$.`, l: R`$\frac{6}{15}$`, w: R`$\frac{2\cdot 3}{5\cdot 3}$`, p: 'B(2*3,5*3)', min: .5 },
      { a: R`**Kürze** $\frac{8}{12}$ vollständig.`, l: R`$\frac{2}{3}$`, w: R`durch $4$`, p: 'B(8,12)', min: .5 },
      { a: R`**Ergänze** den Zähler: $\frac{3}{4}=\frac{\square}{20}$`, l: R`$15$`, w: R`mit $5$ erweitert`, p: '3*20/4', min: 1 },
      { a: R`Ändert sich der Wert eines Bruchs beim Erweitern?`, l: 'Nein, nur die Einteilung wird feiner.', min: .5 },
    ],
    [
      { a: R`Welcher Anteil ist gefärbt? **Kürze** vollständig.`, l: R`$\frac{1}{3}$`, w: R`$\frac{4}{12}$, gekürzt durch $4$`, p: 'B(4,4*3)', min: 1, bild: { bruch: [4, 3, 4] } },
      { a: R`Wie kürzt man einen Bruch?`, l: 'Zähler und Nenner durch dieselbe Zahl teilen.', min: .5 },
      { a: R`Mit welcher Zahl wurde erweitert? $\frac{5}{6}=\frac{35}{42}$`, l: R`mit $7$`, w: R`$5\cdot 7=35$, $6\cdot 7=42$`, p: '35/5', min: .5 },
      { a: R`**Erweitere** $\frac{7}{20}$ auf den Nenner $100$.`, l: R`$\frac{35}{100}$`, w: R`mit $5$`, p: 'B(7*5,20*5)', min: 1 },
    ],
    [
      { a: R`Welcher Bruch ist **nicht** gleich $\frac{1}{2}$?`, wahl: [R`$\frac{6}{12}$`, R`$\frac{9}{18}$`, R`$\frac{7}{15}$`], l: R`C: $\frac{7}{15}$`, w: R`Die Hälfte von $14$ ist $7$.`, p: 'tuple(q for q in (B(6,12),B(9,18),B(7,15)) if q!=B(1,2))', min: 1 },
      { a: R`**Kürze** $\frac{24}{36}$ vollständig.`, l: R`$\frac{2}{3}$`, w: R`durch $12$`, p: 'B(24,36)', min: 1 },
      { a: R`Tom rechnet $\frac{3+2}{4+2}$ und sagt: „So erweitere ich $\frac{3}{4}$ mit $2$.“ **Korrigiere**.`, l: R`$\frac{6}{8}$`, w: 'Beim Erweitern wird multipliziert.', p: 'B(3*2,4*2)', min: 1, afb: 2 },
      { a: R`Kann man $\frac{5}{9}$ kürzen?`, l: R`Nein, $5$ und $9$ haben nur den gemeinsamen Teiler $1$.`, p: 'gcd(5,9)>1', min: .5 },
    ],
    [
      { a: R`**Schreibe** $3$ als Bruch mit dem Nenner $4$.`, l: R`$\frac{12}{4}$`, w: R`$3\cdot 4=12$`, p: 'B(3*4,4)', min: .5 },
      { a: R`**Ergänze** den Nenner: $\frac{4}{7}=\frac{16}{\square}$`, l: R`$28$`, w: R`mit $4$ erweitert`, p: '7*16/4', min: 1 },
      { a: R`**Kürze** $\frac{45}{60}$ vollständig.`, l: R`$\frac{3}{4}$`, w: R`durch $15$`, p: 'B(45,60)', min: 1 },
      { a: R`Sind $\frac{2}{3}$ und $\frac{10}{15}$ gleich groß?`, l: R`Ja, $\frac{2}{3}$ wurde mit $5$ erweitert.`, p: 'B(2,3)==B(10,15)', min: .5 },
    ],
  ] },
  { id: 'vergleichen', name: 'Vergleichen und Zahlengerade', saetze: [
    [
      { a: R`Welcher Bruch liegt bei $A$?`, l: R`$\frac{3}{5}$`, w: R`Die Einheit ist in $5$ Teile geteilt.`, p: 'B(3,5)', min: .5, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 5, marken: { A: .6 } } } },
      { a: R`Welcher Bruch ist größer: $\frac{3}{7}$ oder $\frac{5}{7}$?`, l: R`$\frac{5}{7}$`, w: 'gleiche Nenner, größerer Zähler', p: 'max(B(3,7),B(5,7))', min: .5 },
      { a: R`Welcher Bruch ist größer: $\frac{1}{4}$ oder $\frac{1}{6}$?`, l: R`$\frac{1}{4}$`, w: 'Viertel sind größer als Sechstel.', p: 'max(B(1,4),B(1,6))', min: .5 },
      { a: R`**Setze** $<$ oder $>$ **ein**: $\frac{2}{3}\;\square\;\frac{5}{6}$`, l: R`$\frac{2}{3}<\frac{5}{6}$`, w: R`$\frac{2}{3}=\frac{4}{6}$`, p: "'\\\\frac{2}{3}<\\\\frac{5}{6}'", min: 1 },
    ],
    [
      { a: R`**Ordne** von klein nach groß: $\frac{1}{2}$; $\frac{3}{8}$; $\frac{3}{4}$`, l: R`$\frac{3}{8}<\frac{1}{2}<\frac{3}{4}$`, w: R`$\frac{4}{8}$; $\frac{3}{8}$; $\frac{6}{8}$`, p: "'\\\\frac{3}{8}<\\\\frac{1}{2}<\\\\frac{3}{4}'", min: 1.5 },
      { a: R`Ist $\frac{4}{9}$ größer als $\frac{1}{2}$?`, l: R`Nein, die Hälfte von $9$ ist $4,5$.`, p: 'B(4,9)>B(1,2)', min: .5 },
      { a: R`Kim sagt: „$\frac{1}{8}$ ist größer als $\frac{1}{5}$, weil $8$ größer als $5$ ist.“ Stimmt das?`, l: 'Nein, Achtel sind kleinere Teile als Fünftel.', p: 'B(1,8)>B(1,5)', min: 1, afb: 2 },
      { a: R`Welcher Bruch ist größer als $1$: $\frac{7}{8}$ oder $\frac{9}{8}$?`, l: R`$\frac{9}{8}$`, w: R`$1=\frac{8}{8}$`, p: 'max(B(7,8),B(9,8))', min: .5 },
    ],
    [
      { a: R`**Gib** die Brüche bei $A$ und $B$ **an**.`, l: R`$A=\frac{1}{4}$, $B=\frac{5}{4}$`, p: '(B(1,4),B(5,4))', min: 1, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 4, marken: { A: .25, B: 1.25 } } } },
      { a: R`Welcher Bruch ist größer: $\frac{4}{5}$ oder $\frac{4}{7}$?`, l: R`$\frac{4}{5}$`, w: 'gleiche Zähler: Fünftel sind größer als Siebtel', p: 'max(B(4,5),B(4,7))', min: .5 },
      { a: R`Welche Zahl liegt genau in der Mitte zwischen $0$ und $\frac{1}{2}$?`, l: R`$\frac{1}{4}$`, p: 'B(1,2)/2', min: 1 },
      { a: R`Zwischen welchen natürlichen Zahlen liegt $\frac{7}{3}$?`, l: R`zwischen $2$ und $3$`, w: R`$\frac{6}{3}=2$, $\frac{9}{3}=3$`, p: '(floor(B(7,3)),floor(B(7,3))+1)', min: 1 },
    ],
  ] },
  { id: 'plus', name: 'Addieren und Subtrahieren', saetze: [
    [
      { a: R`**Berechne** $\frac{2}{7}+\frac{3}{7}$.`, l: R`$\frac{5}{7}$`, p: 'B(2,7)+B(3,7)', min: .5 },
      { a: R`Was musst du tun, bevor du Brüche mit verschiedenen Nennern addierst?`, l: 'sie auf denselben Nenner bringen', min: .5 },
      { a: R`**Berechne** $\frac{1}{2}+\frac{1}{5}$.`, l: R`$\frac{7}{10}$`, w: R`$\frac{5}{10}+\frac{2}{10}$`, p: 'B(1,2)+B(1,5)', min: 1 },
      { a: R`**Berechne** $\frac{3}{4}-\frac{1}{8}$.`, l: R`$\frac{5}{8}$`, w: R`$\frac{6}{8}-\frac{1}{8}$`, p: 'B(3,4)-B(1,8)', min: 1 },
    ],
    [
      { a: R`Welche Zahl ist ein gemeinsamer Nenner für $\frac{1}{4}$ und $\frac{1}{6}$?`, wahl: [R`$10$`, R`$12$`, R`$16$`], l: R`B: $12$`, w: R`$12$ ist Vielfaches von $4$ und $6$.`, p: 'lcm(4,6)', min: 1 },
      { a: R`**Berechne** $1-\frac{3}{8}$.`, l: R`$\frac{5}{8}$`, w: R`$\frac{8}{8}-\frac{3}{8}$`, p: '1-B(3,8)', min: .5 },
      { a: R`Aylin rechnet $\frac{1}{3}+\frac{1}{4}=\frac{2}{7}$. **Korrigiere**.`, l: R`$\frac{7}{12}$`, w: R`$\frac{4}{12}+\frac{3}{12}$`, p: 'B(1,3)+B(1,4)', min: 1, afb: 2 },
      { a: R`**Berechne** und **kürze**: $\frac{7}{9}-\frac{4}{9}$`, l: R`$\frac{1}{3}$`, w: R`$\frac{3}{9}$`, p: 'B(7,9)-B(4,9)', min: .5 },
    ],
    [
      { a: R`Wie viel fehlt noch bis zum ganzen Kreis?`, l: R`$\frac{1}{4}$`, w: R`$\frac{1}{2}+\frac{1}{4}=\frac{3}{4}$`, p: '1-B(1,2)-B(1,4)', min: 1, bild: { kreis: [['½', 180, 1], ['¼', 90, 1], ['?', 90]] } },
      { a: R`**Ergänze**: $\frac{2}{5}+\square=\frac{4}{5}$`, l: R`$\frac{2}{5}$`, p: 'B(4,5)-B(2,5)', min: .5 },
      { a: R`**Berechne** $\frac{2}{3}-\frac{1}{2}$.`, l: R`$\frac{1}{6}$`, w: R`$\frac{4}{6}-\frac{3}{6}$`, p: 'B(2,3)-B(1,2)', min: 1 },
      { a: R`**Berechne** $\frac{1}{6}+\frac{2}{3}$.`, l: R`$\frac{5}{6}$`, w: R`$\frac{1}{6}+\frac{4}{6}$`, p: 'B(1,6)+B(2,3)', min: 1 },
    ],
    [
      { a: R`Beim Addieren mit gleichem Nenner: Was passiert mit dem Nenner?`, l: 'Er bleibt gleich.', w: 'Nur die Zähler werden addiert.', min: .5 },
      { a: R`**Berechne** $\frac{3}{5}+\frac{3}{10}$.`, l: R`$\frac{9}{10}$`, w: R`$\frac{6}{10}+\frac{3}{10}$`, p: 'B(3,5)+B(3,10)', min: 1 },
      { a: R`Von einem Kuchen ist noch $\frac{3}{4}$ da. Davon wird $\frac{1}{2}$ Kuchen verschenkt. Wie viel Kuchen bleibt?`, l: R`$\frac{1}{4}$ Kuchen`, w: R`$\frac{3}{4}-\frac{2}{4}$`, p: 'B(3,4)-B(1,2)', min: 1 },
      { a: R`Ist $\frac{1}{2}+\frac{4}{7}$ größer als $1$? **Entscheide** ohne genaue Rechnung.`, l: R`Ja, denn $\frac{4}{7}$ ist mehr als die Hälfte.`, p: 'B(1,2)+B(4,7)>1', min: 1, afb: 2 },
    ],
  ] },
  { id: 'mal', name: 'Multiplizieren und Dividieren', saetze: [
    [
      { a: R`**Berechne** $\frac{2}{3}\cdot\frac{4}{5}$.`, l: R`$\frac{8}{15}$`, w: 'Zähler mal Zähler, Nenner mal Nenner', p: 'B(2,3)*B(4,5)', min: .5 },
      { a: R`Wie heißt der Kehrwert von $\frac{3}{7}$?`, l: R`$\frac{7}{3}$`, p: '1/B(3,7)', min: .5 },
      { a: R`**Berechne** $\frac{1}{5}:\frac{2}{3}$.`, l: R`$\frac{3}{10}$`, w: R`$\frac{1}{5}\cdot\frac{3}{2}$`, p: 'B(1,5)/B(2,3)', min: 1 },
      { a: R`**Berechne** $3\cdot\frac{2}{7}$.`, l: R`$\frac{6}{7}$`, p: '3*B(2,7)', min: .5 },
    ],
    [
      { a: R`Wie dividiert man durch einen Bruch?`, l: 'Man multipliziert mit dem Kehrwert.', min: .5 },
      { a: R`**Berechne** und **kürze**: $\frac{3}{4}\cdot\frac{2}{9}$`, l: R`$\frac{1}{6}$`, w: R`$\frac{6}{36}$`, p: 'B(3,4)*B(2,9)', min: 1 },
      { a: R`**Berechne** $\frac{6}{7}:3$.`, l: R`$\frac{2}{7}$`, w: R`$6:3=2$`, p: 'B(6,7)/3', min: .5 },
      { a: R`Can rechnet $4\cdot\frac{2}{9}=\frac{8}{36}$. **Korrigiere**.`, l: R`$\frac{8}{9}$`, w: R`Nur der Zähler wird mit $4$ multipliziert.`, p: '4*B(2,9)', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie oft passt $\frac{1}{4}$ in $2$?`, l: R`$8$-mal`, w: R`$2:\frac{1}{4}=2\cdot 4$`, p: '2/B(1,4)', min: 1, bild: { strahl: { von: 0, bis: 2, schritt: 1, teil: 4 } } },
      { a: R`**Berechne** die Hälfte von $\frac{4}{5}$.`, l: R`$\frac{2}{5}$`, w: R`$\frac{1}{2}\cdot\frac{4}{5}=\frac{4}{10}$`, p: 'B(4,5)/2', min: .5 },
      { a: R`Welche Rechnung passt zu $\frac{5}{6}:\frac{2}{3}$?`, wahl: [R`$\frac{5}{6}\cdot\frac{3}{2}$`, R`$\frac{6}{5}\cdot\frac{2}{3}$`, R`$\frac{5}{6}\cdot\frac{2}{3}$`], l: R`A: $\frac{5}{6}\cdot\frac{3}{2}$`, w: 'nur den zweiten Bruch umdrehen', p: 'B(5,6)/B(2,3)', min: 1 },
      { a: R`**Berechne** $\frac{5}{8}\cdot\frac{8}{5}$.`, l: R`$1$`, w: 'Bruch mal Kehrwert', p: 'B(5,8)*B(8,5)', min: .5 },
    ],
    [
      { a: R`**Berechne** $\frac{3}{8}:\frac{1}{8}$.`, l: R`$3$`, w: R`$\frac{1}{8}$ passt dreimal in $\frac{3}{8}$.`, p: 'B(3,8)/B(1,8)', min: .5 },
      { a: R`**Gib** den Kehrwert von $5$ **an**.`, l: R`$\frac{1}{5}$`, w: R`$5=\frac{5}{1}$`, p: 'B(1,5)', min: .5 },
      { a: R`Ist das Ergebnis von $12\cdot\frac{3}{4}$ größer oder kleiner als $12$?`, l: R`kleiner, denn $\frac{3}{4}$ ist kleiner als $1$`, w: R`$12\cdot\frac{3}{4}=9$`, p: "'kleiner'", min: 1, afb: 2 },
      { a: R`Eine Flasche enthält $\frac{3}{4} l$ Saft. Ein Glas fasst $\frac{1}{8} l$. Wie viele Gläser werden voll?`, l: R`$6$ Gläser`, w: R`$\frac{3}{4}\cdot 8$`, p: 'B(3,4)/B(1,8)', min: 1.5 },
    ],
  ] },
  { id: 'gemischt', name: 'Gemischte Zahlen, Bruchteile', saetze: [
    [
      { a: R`**Schreibe** $2\frac{1}{3}$ als Bruch.`, l: R`$\frac{7}{3}$`, w: R`$2=\frac{6}{3}$`, p: '2+B(1,3)', min: .5 },
      { a: R`**Berechne** $\frac{3}{4}$ von $20 €$.`, l: R`$15 €$`, w: R`$20 €:4=5 €$, dann mal $3$`, p: '20*3/4', min: 1 },
      { a: R`Wie viele Minuten sind $\frac{1}{4}$ Stunde?`, l: R`$15 min$`, w: R`$60:4$`, p: 'B(1,4)*60', min: .5 },
      { a: R`$\frac{1}{5}$ einer Strecke sind $6 km$. Wie lang ist die ganze Strecke?`, l: R`$30 km$`, w: R`$5\cdot 6$`, p: '6*5', min: 1, afb: 2 },
    ],
    [
      { a: R`**Schreibe** $\frac{11}{4}$ als gemischte Zahl.`, l: R`$2\frac{3}{4}$`, w: R`$11=2\cdot 4+3$`, p: "'2\\\\frac{3}{4}'", min: .5 },
      { a: R`Welche gemischte Zahl liegt bei $A$?`, l: R`$1\frac{2}{3}$`, w: R`$\frac{5}{3}$`, p: "'1\\\\frac{2}{3}'", min: 1, bild: { strahl: { von: 0, bis: 3, schritt: 1, teil: 3, marken: { A: 5 / 3 } } } },
      { a: R`**Berechne** $\frac{2}{5}$ von $35 kg$.`, l: R`$14 kg$`, w: R`$35:5=7$, $7\cdot 2=14$`, p: '35*2/5', min: 1 },
      { a: R`Wie viele Zentimeter sind $\frac{3}{10} m$?`, l: R`$30 cm$`, w: R`$100:10\cdot 3$`, p: 'B(3,10)*100', min: .5 },
    ],
    [
      { a: R`**Berechne** $1\frac{1}{2}+2\frac{1}{4}$.`, l: R`$3\frac{3}{4}$`, w: R`$1+2=3$, $\frac{1}{2}+\frac{1}{4}=\frac{3}{4}$`, p: "'3\\\\frac{3}{4}'", min: 1 },
      { a: R`Welcher Anteil von einer Stunde sind $20$ Minuten? **Kürze** vollständig.`, l: R`$\frac{1}{3}$`, w: R`$\frac{20}{60}$`, p: 'B(20,60)', min: 1 },
      { a: R`Leo berechnet $\frac{2}{3}$ von $18$ so: $18:2=9$, $9\cdot 3=27$. **Korrigiere**.`, l: R`$18:3=6$, $6\cdot 2=12$`, w: 'durch den Nenner, mal den Zähler', p: '18*2/3', min: 1, afb: 2 },
      { a: R`Wie viele Viertel sind $3$ Ganze?`, l: R`$12$ Viertel`, p: '3*4', min: .5 },
    ],
    [
      { a: R`Was bedeutet $3\frac{1}{2}$?`, wahl: [R`$3\cdot\frac{1}{2}$`, R`$3-\frac{1}{2}$`, R`$3+\frac{1}{2}$`], l: R`C: $3+\frac{1}{2}$`, p: "'3+\\\\frac{1}{2}'", min: .5 },
      { a: R`**Berechne** $\frac{5}{8}$ von $40 m$.`, l: R`$25 m$`, w: R`$40:8=5$, $5\cdot 5=25$`, p: '40*5/8', min: 1 },
      { a: R`Wie viele Gramm sind $1\frac{1}{4} kg$?`, l: R`$1250 g$`, w: R`$1000+250$`, p: '(1+B(1,4))*1000', min: 1 },
      { a: R`$\frac{2}{3}$ einer Klasse sind $16$ Kinder. Wie viele Kinder sind in der Klasse?`, l: R`$24$ Kinder`, w: R`$\frac{1}{3}$ sind $8$ Kinder.`, p: '16/2*3', min: 1, afb: 2 },
    ],
  ] },
] });

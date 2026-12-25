/* Mathe 5 – Natürliche Zahlen. Datenformat: README.md */
'use strict';
WARMUP.thema('m5-zahlen', { unterthemen: [
  { id: 'stellenwert', name: 'Stellenwert, große Zahlen', saetze: [
    [
      { a: R`Welche Ziffer steht in $5824$ an der Hunderterstelle?`, l: R`$8$`, p: '5824//100%10', min: .5 },
      { a: R`**Schreibe** als Zahl: vierzigtausenddreihundert.`, l: R`$40300$`, p: '40*1000+3*100', min: .5 },
      { a: R`**Gib** den Vorgänger und den Nachfolger von $7000$ **an**.`, l: R`$6999$ und $7001$`, p: '(7000-1, 7000+1)', min: .5 },
      { a: R`**Bilde** aus den Ziffern $4$, $0$, $9$ und $2$ die größte Zahl.`, l: R`$9420$`, w: 'Die größte Ziffer kommt nach vorn.', p: '9*1000+4*100+2*10+0', min: 1 },
    ],
    [
      { a: R`Wie viele Nullen hat eine Million?`, l: R`$6$ Nullen`, w: R`$1000000$`, min: .5 },
      { a: R`Welche Zahlen gehören zu $A$ und $B$?`, l: R`$A=300$, $B=850$`, p: '(300, 850)', min: 1, bild: { strahl: { von: 0, bis: 1000, schritt: 100, teil: 2, zahlen: [0, 100, 1000], marken: { A: 300, B: 850 } } } },
      { a: R`**Ordne** von klein nach groß: $4099$, $4909$, $4990$, $4090$.`, l: R`$4090<4099<4909<4990$`, p: 'tuple(sorted([4099,4909,4990,4090]))', min: 1 },
      { a: R`Welche Zahl ist um $1$ größer als $99999$?`, l: R`$100000$`, p: '99999+1', min: .5 },
    ],
    [
      { a: R`**Schreibe** als Zahl: $6$ Tausender, $2$ Zehner und $5$ Einer.`, l: R`$6025$`, w: 'An der Hunderterstelle steht eine Null.', p: '6*1000+2*10+5', min: .5 },
      { a: R`**Setze** $<$ oder $>$ **ein**: $30800$ und $30080$.`, l: R`$30800>30080$`, w: 'Die Hunderterstelle entscheidet.', min: .5 },
      { a: R`Wie heißt die Zahl $2000000$ in Worten?`, l: 'zwei Millionen', min: .5 },
      { a: R`Die Ziffer $7$ in $3726$ rückt eine Stelle nach links. Wie ändert sich ihr Wert?`, l: R`Er wird zehnmal so groß: aus $700$ wird $7000$.`, p: '7*100*10', min: 1, afb: 2 },
    ],
  ] },
  { id: 'runden', name: 'Runden und Überschlag', saetze: [
    [
      { a: R`Bei welchen Ziffern rundet man auf?`, l: R`bei $5$, $6$, $7$, $8$ und $9$`, min: .5 },
      { a: R`**Runde** $4382$ auf Hunderter.`, l: R`$4400$`, w: R`Die Zehnerziffer ist $8$, also aufrunden.`, p: 'runde(4382,-2)', min: .5 },
      { a: R`**Überschlage:** $398+205$`, l: R`$\approx 600$`, w: R`$400+200$`, p: 'runde(398,-2)+runde(205,-2)', min: .5 },
      { a: R`Eine Zahl gibt auf Zehner gerundet $80$. **Nenne** die kleinste mögliche Zahl.`, l: R`$75$`, w: R`$74$ wird schon zu $70$.`, p: '80-5', min: 1, afb: 2 },
    ],
    [
      { a: R`**Runde** $26735$ auf Tausender.`, l: R`$27000$`, p: 'runde(26735,-3)', min: .5 },
      { a: R`Welches Ergebnis passt zu $19\cdot 31$? **Überschlage**.`, wahl: [R`$59$`, R`$589$`, R`$5890$`], l: R`B: $589$`, w: R`$20\cdot 30=600$`, p: '19*31', min: 1 },
      { a: R`Welche Angabe sollte man nicht runden: die Einwohnerzahl einer Stadt oder eine Telefonnummer?`, l: 'die Telefonnummer', min: .5 },
      { a: R`Lena rundet $1450$ auf Hunderter und schreibt $1400$. **Korrigiere**.`, l: R`$1500$, bei $5$ rundet man auf.`, p: '1450+50', min: 1, afb: 2 },
    ],
    [
      { a: R`**Runde** $997$ auf Zehner.`, l: R`$1000$`, w: R`$997$ liegt näher an $1000$ als an $990$.`, p: 'runde(997,-1)', min: .5 },
      { a: R`Welches Zeichen schreibt man für „ungefähr gleich“?`, l: R`$\approx$`, min: .5 },
      { a: R`**Überschlage:** $612:29$`, l: R`$\approx 20$`, w: R`$600:30$`, p: 'runde(612,-2)/runde(29,-1)', min: 1 },
      { a: R`Drei Hefte kosten je $1,95 €$. Reichen $6 €$? **Entscheide** mit einem Überschlag.`, l: R`Ja, denn $3\cdot 2 €=6 €$ ist schon etwas zu viel.`, p: '3*1.95<6', min: 1, afb: 2 },
    ],
  ] },
  { id: 'plus', name: 'Addieren und Subtrahieren', saetze: [
    [
      { a: R`Wie heißt das Ergebnis einer Addition? Wie heißt das Ergebnis einer Subtraktion?`, l: 'Summe und Differenz', min: .5 },
      { a: R`**Berechne** $360+470$.`, l: R`$830$`, p: '360+470', min: .5 },
      { a: R`**Berechne** $1000-365$.`, l: R`$635$`, p: '1000-365', min: .5 },
      { a: R`**Ergänze:** $280+\_\_=500$`, l: R`$220$`, w: R`$500-280$`, p: '500-280', min: 1 },
    ],
    [
      { a: R`**Berechne** die Summe von $78$ und $45$.`, l: R`$123$`, p: '78+45', min: .5 },
      { a: R`**Berechne** schriftlich: $2574+1638$`, l: R`$4212$`, p: '2574+1638', min: 1 },
      { a: R`Mit welcher Rechnung prüfst du, ob $92-37=55$ stimmt?`, l: R`mit $55+37=92$`, p: '55+37', min: .5 },
      { a: R`Tarek rechnet $403-198=305$. Stimmt das? **Prüfe**.`, l: R`Nein, richtig ist $205$.`, w: R`$403-200+2=205$`, p: '403-198==305', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Differenz von $150$ und $85$.`, l: R`$65$`, p: '150-85', min: .5 },
      { a: R`**Berechne** schriftlich: $5203-1847$`, l: R`$3356$`, w: R`Probe: $3356+1847=5203$`, p: '5203-1847', min: 1.5 },
      { a: R`**Berechne** geschickt: $67+88+33$`, l: R`$188$`, w: R`$67+33=100$`, p: '67+88+33', min: .5 },
      { a: R`Beide Summanden werden um $10$ größer. Wie ändert sich die Summe?`, l: R`Sie wird um $20$ größer.`, p: '10+10', min: 1, afb: 2 },
    ],
  ] },
  { id: 'mal', name: 'Multiplizieren und Dividieren', saetze: [
    [
      { a: R`Wie heißt das Ergebnis einer Multiplikation? Wie heißt das Ergebnis einer Division?`, l: 'Produkt und Quotient', min: .5 },
      { a: R`**Berechne** $30\cdot 70$.`, l: R`$2100$`, w: R`$3\cdot 7=21$, dazu zwei Nullen`, p: '30*70', min: .5 },
      { a: R`**Berechne** $560:8$.`, l: R`$70$`, w: R`$56:8=7$`, p: '560/8', min: .5 },
      { a: R`**Berechne** $17:5$ mit Rest.`, l: R`$3$ Rest $2$`, w: R`$3\cdot 5+2=17$`, p: '(17//5, 17%5)', min: .5 },
    ],
    [
      { a: R`**Berechne** $14\cdot 6$.`, l: R`$84$`, w: R`$60+24$`, p: '14*6', min: .5 },
      { a: R`**Berechne** schriftlich: $236\cdot 4$`, l: R`$944$`, p: '236*4', min: 1 },
      { a: R`Welche Zahl musst du mit $9$ multiplizieren, um $108$ zu erhalten?`, l: R`$12$`, w: R`$108:9$`, p: '108/9', min: 1 },
      { a: R`Darf man durch $0$ dividieren?`, l: 'Nein, das ist nicht möglich.', w: R`Keine Zahl mal $0$ ergibt z. B. $5$.`, min: .5 },
    ],
    [
      { a: R`**Berechne** $45\cdot 100$ und $3200:10$.`, l: R`$4500$ und $320$`, p: '(45*100, 3200/10)', min: .5 },
      { a: R`**Berechne** schriftlich: $852:6$`, l: R`$142$`, w: R`Probe: $142\cdot 6=852$`, p: '852/6', min: 1.5 },
      { a: R`$8$ Kinder teilen sich $56$ Karten. Wie viele bekommt jedes Kind?`, l: R`$7$ Karten`, p: '56/8', min: .5 },
      { a: R`Ela rechnet $40\cdot 50=200$. **Korrigiere**.`, l: R`$40\cdot 50=2000$`, w: R`$4\cdot 5=20$, dazu zwei Nullen`, p: '40*50', min: 1, afb: 2 },
    ],
    [
      { a: R`Was ergibt eine Zahl mal $0$? Was ergibt eine Zahl mal $1$?`, l: R`mal $0$ ergibt $0$, mal $1$ ergibt die Zahl selbst`, min: .5 },
      { a: R`**Berechne** schriftlich: $43\cdot 12$`, l: R`$516$`, w: R`$430+86$`, p: '43*12', min: 1 },
      { a: R`**Berechne** $4^2$ und $10^3$.`, l: R`$16$ und $1000$`, w: R`$4\cdot 4$ und $10\cdot 10\cdot 10$`, p: '(4**2, 10**3)', min: 1 },
      { a: R`$50$ Kinder fahren mit Autos. In jedes Auto passen $4$ Kinder. Wie viele Autos braucht man?`, l: R`$13$ Autos`, w: R`$50:4$ ergibt $12$ Rest $2$, also ein Auto mehr`, p: '-(-50//4)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'regeln', name: 'Klammern und Rechengesetze', saetze: [
    [
      { a: R`**Ergänze:** Zuerst rechnet man in der …, dann Punkt vor …`, l: 'Klammer, Strich', min: .5 },
      { a: R`**Berechne** $20-3\cdot 4$.`, l: R`$8$`, w: R`$20-12$`, p: '20-3*4', min: .5 },
      { a: R`**Berechne** $(20-3)\cdot 2$.`, l: R`$34$`, w: R`$17\cdot 2$`, p: '(20-3)*2', min: .5 },
      { a: R`Emre rechnet $5+5\cdot 2=20$. **Korrigiere**.`, l: R`$5+5\cdot 2=15$`, w: 'Punkt vor Strich', p: '5+5*2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** geschickt: $25\cdot 17\cdot 4$`, l: R`$1700$`, w: R`$25\cdot 4=100$`, p: '25*17*4', min: .5 },
      { a: R`Welches Gesetz sagt, dass $7\cdot 9=9\cdot 7$ ist?`, l: 'das Kommutativgesetz (Vertauschungsgesetz)', min: .5 },
      { a: R`**Berechne** $48:(12-4)$.`, l: R`$6$`, w: R`$48:8$`, p: '48/(12-4)', min: .5 },
      { a: R`**Setze** Klammern, sodass es stimmt: $3+4\cdot 5=35$`, l: R`$(3+4)\cdot 5=35$`, p: '35', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** geschickt: $6\cdot 98$`, l: R`$588$`, w: R`$6\cdot 100-6\cdot 2$`, p: '6*98', min: 1 },
      { a: R`**Berechne** geschickt: $7\cdot 13+7\cdot 7$`, l: R`$140$`, w: R`$7\cdot (13+7)=7\cdot 20$`, p: '7*13+7*7', min: 1 },
      { a: R`**Berechne** $30-18:6$.`, l: R`$27$`, w: R`$30-3$`, p: '30-18/6', min: .5 },
      { a: R`Gilt das Vertauschungsgesetz auch beim Subtrahieren? **Prüfe** mit $8$ und $3$.`, l: R`Nein, $8-3$ ist $5$, aber $3-8$ ist nicht $5$.`, p: '8-3==3-8', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Rechnung musst du bei $50-(8+2\cdot 6)$ zuerst machen?`, l: R`$2\cdot 6$`, w: 'In der Klammer gilt Punkt vor Strich.', min: .5 },
      { a: R`**Berechne** $50-(8+2\cdot 6)$.`, l: R`$30$`, w: R`$50-20$`, p: '50-(8+2*6)', min: 1 },
      { a: R`**Schreibe** als Rechnung und **berechne**: Multipliziere die Summe von $4$ und $6$ mit $9$.`, l: R`$(4+6)\cdot 9=90$`, p: '(4+6)*9', min: 1 },
      { a: R`Welche Rechnung passt? Ada kauft $3$ Brezeln zu je $2 €$ und einen Saft für $4 €$.`, wahl: [R`$3+2\cdot 4$`, R`$3\cdot (2+4)$`, R`$3\cdot 2+4$`], l: R`C: $3\cdot 2+4$`, w: R`Ada zahlt $10 €$.`, p: '3*2+4', min: 1, afb: 2 },
    ],
  ] },
  { id: 'daten', name: 'Strichlisten und Diagramme', saetze: [
    [
      { a: R`Wie viele Kinder kommen mit dem Bus?`, l: R`$8$ Kinder`, p: '8', min: .5, bild: { saeulen: { werte: { Rad: 12, Bus: 8, Auto: 2, 'zu Fuß': 6 }, schritt: 2, ny: 'Anzahl Kinder' } } },
      { a: R`In einer Strichliste stehen drei Fünferbündel und zwei einzelne Striche. Welche Zahl ist das?`, l: R`$17$`, w: R`$3\cdot 5+2$`, p: '3*5+2', min: .5 },
      { a: R`Warum bündelt man in einer Strichliste immer fünf Striche?`, l: 'Man kann dann schneller zählen.', min: .5 },
      { a: R`In einer Klasse sind $28$ Kinder. $13$ haben ein Haustier. Wie viele haben keins?`, l: R`$15$ Kinder`, p: '28-13', min: .5 },
    ],
    [
      { a: R`Wie viele Kinder wurden insgesamt gefragt?`, l: R`$24$ Kinder`, w: R`$9+5+7+3$`, p: '9+5+7+3', min: 1, bild: { tabelle: [['Sport', 'Fußball', 'Tanzen', 'Schwimmen', 'Judo'], ['Kinder', '9', '5', '7', '3']] } },
      { a: R`In einem Säulendiagramm (Achse beginnt bei $0$) ist eine Säule doppelt so hoch wie eine andere. Was bedeutet das?`, l: 'Die Anzahl ist doppelt so groß.', min: .5 },
      { a: R`In einem Bilddiagramm steht ein Buch-Symbol für $10$ Bücher. Wie viele Symbole braucht man für $60$ Bücher?`, l: R`$6$ Symbole`, p: '60/10', min: 1 },
      { a: R`Wie viele Fünferbündel und einzelne Striche braucht man für die Zahl $23$?`, l: R`$4$ Fünferbündel und $3$ einzelne Striche`, p: '(23//5, 23%5)', min: .5 },
    ],
    [
      { a: R`Wie viele Bücher hat Mina mehr gelesen als Paul?`, l: R`$15$ Bücher`, w: R`$25-10$`, p: '25-10', min: 1, bild: { saeulen: { werte: { Mina: 25, Paul: 10, Juri: 15, Ayla: 20 }, schritt: 5, ny: 'Bücher' } } },
      { a: R`Eine Säule soll $40$ Kinder zeigen. $1 cm$ steht für $10$ Kinder. Wie hoch wird die Säule?`, l: R`$4 cm$`, p: '40/10', min: .5 },
      { a: R`In welchem Diagramm liegen die Streifen waagerecht?`, l: 'im Balkendiagramm', w: 'Beim Säulendiagramm stehen sie senkrecht.', min: .5 },
      { a: R`Zwei Säulen zeigen $100$ und $105$. Die Achse beginnt bei $95$. Warum kann das täuschen?`, l: 'Eine Säule sieht doppelt so hoch aus, der Unterschied ist aber klein.', min: 1, afb: 2 },
    ],
  ] },
] });

/* Mathe 10 – Ähnlichkeit und Strahlensätze. Datenformat: README.md */
'use strict';
(() => {
// Zwei Strahlen aus S mit zwei Parallelen AC und BD; k = Streckfaktor von SA nach SB
const strahl = (k, texte, mehr) => ({
  punkte: { S: [0, 0], A: [6 / k, 0], B: [6, 0], C: [4.2 / k, 3.6 / k], D: [4.2, 3.6], X: [6.9, 0], Y: [4.9, 4.2] },
  linien: ['SX', 'SY', 'AC', 'BD'], ecken: '', texte, ...mehr,
});
const namen = { S: '$S$', A: '$A$', B: '$B$', C: '$C$', D: '$D$' };
// Strahlensatzfigur mit Maßen; unten, oben: [Teilstrecke, ganze Strecke ab S], quer: [kurze, lange Parallele], D: Ende des oberen Strahls
const massbild = (k, { unten, oben, quer }, D) => {
  const u = Math.hypot(...D), d = oben && oben[0].length > 3 ? 2.6 : 1.9, n = [-D[1] / u * d, D[0] / u * d];
  const punkte = { S: [0, 0], A: [6 / k, 0], B: [6, 0], C: D.map((z) => z / k), D, P: [0, -d / 1.8], Q: [6, -d / 1.8] };
  const linien = ['SB', 'SD', 'PQ'], texte = { SA: unten[0], PQ: unten[1] };
  if (oben) { punkte.U = n; punkte.V = D.map((z, i) => z + n[i]); linien.push('UV'); texte.SC = oben[0]; texte.UV = oben[1]; }
  if (quer) { texte['AC<'] = quer[0]; texte.BD = quer[1]; }
  return { punkte, linien, rot: ['AC', 'BD'], texte, hoch: 5.6, breit: 8.5 };
};
const zwei = (a, b, k, t) => ({ // zwei ähnliche Dreiecke nebeneinander, Grundseite a, Höhe b, Faktor k
  punkte: { A: [0, 0], B: [a, 0], C: [a * .3, b], D: [a + 2.6, 0], E: [a + 2.6 + a * k, 0], F: [a + 2.6 + a * .3 * k, b * k] },
  linien: ['AB', 'BC', 'CA', 'DE', 'EF', 'FD'], breit: 9, ...t,
});

WARMUP.thema('m10-aehnlichkeit', { unterthemen: [
  { id: 'massstab', name: 'Maßstab und Streckfaktor', saetze: [
    [
      { a: R`Was bedeutet der Maßstab $1:50$ in einem Bauplan?`, l: R`$1 cm$ im Plan ist $50 cm$ in Wirklichkeit.`, min: .5 },
      { a: R`Im Maßstab $1:200$ ist eine Wand $4 cm$ lang. Wie lang ist sie in Wirklichkeit?`, l: R`$8 m$`, w: R`$4\cdot 200=800$, also $800 cm$`, p: '4*200/100', min: 1 },
      { a: R`Eine $6 cm$ lange Strecke wird mit $k=2,5$ gestreckt. Wie lang ist die Bildstrecke?`, l: R`$15 cm$`, p: '6*2.5', min: .5 },
      { a: R`Eine $8 cm$ lange Strecke hat eine $2 cm$ lange Bildstrecke. **Bestimme** den Streckfaktor $k$.`, l: R`$k=\frac{1}{4}$`, w: 'Bild durch Original', p: '2/8', min: 1 },
    ],
    [
      { a: R`Vergrößert oder verkleinert der Streckfaktor $k=0,4$ eine Figur?`, l: R`Er verkleinert sie, denn $0<k<1$.`, min: .5 },
      { a: R`Eine Strecke von $5 m$ ist in einer Zeichnung $10 cm$ lang. **Bestimme** den Maßstab.`, l: R`$1:50$`, w: R`$500 cm:10 cm=50$`, p: '10/500', min: 1 },
      { a: R`Ein Käfer ist $6 mm$ lang, auf einem Bild $9 cm$. **Bestimme** den Streckfaktor.`, l: R`$k=15$`, w: R`$90 mm:6 mm$`, p: '9*10/6', min: 1, afb: 2 },
      { a: R`Eine Figur wird mit $k=3$ gestreckt. Wie groß ist ein $40°$-Winkel in der Bildfigur?`, l: R`$40°$`, w: 'Winkel bleiben beim Strecken gleich.', p: '40', min: .5 },
    ],
    [
      { a: R`Ein Foto mit den Seiten $10 cm$ und $15 cm$ wird mit $k=2$ vergrößert. **Gib** die neuen Seitenlängen **an**.`, l: R`$20 cm$ und $30 cm$`, p: '10*2,15*2', min: .5 },
      { a: R`Welcher Maßstab stellt einen Gegenstand vergrößert dar?`, wahl: [R`$1:10$`, R`$10:1$`, R`$1:1$`], l: R`B: $10:1$`, w: 'Zuerst steht die Länge im Bild.', p: '10', min: .5 },
      { a: R`Eine Bildstrecke ist $12 cm$ lang, der Streckfaktor ist $k=3$. Wie lang ist die Originalstrecke?`, l: R`$4 cm$`, w: R`$12:3$`, p: '12/3', min: .5 },
      { a: R`Eine Figur wird erst mit $k=2$, dann mit $k=\frac{1}{2}$ gestreckt. Welcher Streckfaktor ergibt sich insgesamt?`, l: R`$k=1$, also die Originalgröße`, w: R`$2\cdot\frac{1}{2}=1$`, p: '2*B(1,2)', min: 1, afb: 2 },
    ],
  ] },
  { id: 'streckung', name: 'Zentrische Streckung', saetze: [
    [
      { a: R`Das kleine Dreieck wird von $Z$ aus auf das rote Dreieck gestreckt. **Bestimme** den Streckfaktor $k$.`, l: R`$k=2$`, w: R`$(3+3):3$`, p: '(3+3)/3', min: 1,
        bild: { punkte: { Z: [0, 0], A: [2, 0], B: [3, 1], C: [1, 1.5], P: [4, 0], Q: [6, 2], R: [2, 3] }, linien: ['ZP', 'ZQ', 'ZR', 'AB', 'BC', 'CA'], rot: ['PQ', 'QR', 'RP'], texte: { ZA: '$3 cm$', AP: '$3 cm$' }, namen: { Z: '$Z$' } } },
      { a: R`Welche zwei Angaben legen eine zentrische Streckung fest?`, l: R`Streckzentrum $Z$ und Streckfaktor $k$`, min: .5 },
      { a: R`Der Punkt $P(3|2)$ wird vom Ursprung aus mit $k=2$ gestreckt. **Gib** die Koordinaten des Bildpunkts **an**.`, l: R`$(6|4)$`, p: 'V(3*2,2*2)', min: .5 },
      { a: R`Liegen Originalpunkt, Bildpunkt und Streckzentrum immer auf einer Geraden?`, l: 'Ja, der Bildpunkt liegt auf der Geraden durch Zentrum und Originalpunkt.', min: .5 },
    ],
    [
      { a: R`Ein Punkt $P$ ist $4 cm$ vom Streckzentrum $Z$ entfernt, $k=1,5$. Wie weit ist $P'$ von $Z$ entfernt?`, l: R`$6 cm$`, w: R`$4\cdot 1,5$`, p: '4*1.5', min: .5 },
      { a: R`Wie liegen eine Strecke und ihre Bildstrecke bei einer zentrischen Streckung zueinander?`, l: 'parallel', min: .5 },
      { a: R`Der Punkt $P(8|-4)$ wird vom Ursprung aus mit $k=\frac{1}{4}$ gestreckt. **Gib** die Koordinaten des Bildpunkts **an**.`, l: R`$(2|-1)$`, p: 'V(8*B(1,4),-4*B(1,4))', min: 1 },
      { a: R`$P$ ist $2 cm$ von $Z$ entfernt, $P'$ liegt auf derselben Seite $3 cm$ hinter $P$. Lina sagt: $k=1,5$. **Korrigiere**.`, l: R`$k=2,5$`, w: R`$\overline{ZP'}=5 cm$, also $5:2$`, p: '(2+3)/2', min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Punkt bleibt bei jeder zentrischen Streckung an seinem Platz?`, l: R`das Streckzentrum $Z$`, min: .5 },
      { a: R`Vom Ursprung aus wird $(2|5)$ auf $(6|15)$ gestreckt. **Bestimme** $k$.`, l: R`$k=3$`, w: R`$6:2=15:5$`, p: '6/2', min: .5 },
      { a: R`Ein Dreieck hat den Umfang $12 cm$. Es wird mit $k=3$ gestreckt. Wie groß ist der Umfang des Bilddreiecks?`, l: R`$36 cm$`, w: 'Jede Seite wird dreimal so lang.', p: '12*3', min: 1, afb: 2 },
      { a: R`Was ändert sich bei einer zentrischen Streckung mit $k=2$ nicht?`, wahl: ['die Seitenlängen', 'der Flächeninhalt', 'die Winkelgrößen'], l: 'C: die Winkelgrößen', min: .5 },
    ],
  ] },
  { id: 'dreiecke', name: 'Ähnliche Dreiecke', saetze: [
    [
      { a: R`**Nenne** die beiden Eigenschaften ähnlicher Figuren (Winkel, Seiten).`, l: 'gleiche Winkel, gleiche Verhältnisse entsprechender Seiten', min: .5 },
      { a: R`Die Dreiecke sind ähnlich. **Berechne** $x$.`, l: R`$x=9 cm$`, w: R`$k=6:4=1,5$`, p: '6*6/4', min: 1, bild: zwei(4, 3, 1.5, { texte: { AB: '$4 cm$', 'BC<': '$6 cm$', DE: '$6 cm$', EF: '$x$' } }) },
      { a: R`Ein Dreieck hat die Winkel $50°$ und $60°$, ein anderes $60°$ und $70°$. Sind sie ähnlich?`, l: R`Ja, beide haben die Winkel $50°$, $60°$ und $70°$.`, p: '180-50-60==70', min: 1, afb: 2 },
      { a: R`Wie viele übereinstimmende Winkel brauchst du mindestens, um zwei Dreiecke als ähnlich zu erkennen?`, l: R`$2$`, w: 'Der dritte folgt aus der Winkelsumme.', min: .5 },
    ],
    [
      { a: R`Sind alle gleichseitigen Dreiecke zueinander ähnlich?`, l: R`Ja, alle Winkel sind $60°$ groß.`, p: '180/3==60', min: .5 },
      { a: R`Ein Dreieck hat die Seiten $3 cm$, $4 cm$, $5 cm$. Ein ähnliches hat als kürzeste Seite $6 cm$. **Nenne** die anderen Seiten.`, l: R`$8 cm$ und $10 cm$`, w: R`$k=6:3=2$`, p: '4*6/3,5*6/3', min: 1 },
      { a: R`Sind alle Rechtecke zueinander ähnlich? **Begründe** kurz.`, l: 'Nein, die Seitenverhältnisse können verschieden sein.', w: 'z. B. Quadrat und langes Rechteck', min: 1, afb: 2 },
      { a: R`Zwei ähnliche Dreiecke haben entsprechende Seiten von $5 cm$ und $20 cm$. **Gib** den Streckfaktor vom kleinen zum großen Dreieck **an**.`, l: R`$k=4$`, p: '20/5', min: .5 },
    ],
    [
      { a: R`Die Dreiecke sind ähnlich. Wie groß ist der Winkel $\varphi$?`, l: R`$\varphi=70°$`, w: 'Entsprechende Winkel sind gleich groß.', p: '70', min: .5,
        bild: { punkte: { A: [0, 0], B: [4, 0], C: [1.15, 3.16], D: [5.4, 0], E: [8.6, 0], F: [6.32, 2.528] }, linien: ['AB', 'BC', 'CA', 'DE', 'EF', 'FD'], breit: 9.5, winkel: { BAC: '$70°$', EDF: '$\\varphi$' } } },
      { a: R`Seiten $2 cm$, $3 cm$, $4 cm$ und $4 cm$, $6 cm$, $9 cm$: Sind die beiden Dreiecke ähnlich?`, l: R`Nein, $4:2=6:3=2$, aber $9:4\neq 2$.`, p: '4/2==9/4', min: 1 },
      { a: R`Sind kongruente Dreiecke auch ähnlich?`, l: R`Ja, mit dem Streckfaktor $k=1$.`, min: 1, afb: 2 },
      { a: R`Ein Dreieck hat eine Seite von $10 cm$ und wird mit $k=0,6$ verkleinert. Wie lang ist die Bildseite?`, l: R`$6 cm$`, p: '10*0.6', min: .5 },
    ],
  ] },
  { id: 'erster', name: '1. Strahlensatz', saetze: [
    [
      { a: R`$AC$ und $BD$ sind parallel. **Ergänze:** $\frac{\overline{SB}}{\overline{SA}}=\ldots$`, l: R`$\frac{\overline{SD}}{\overline{SC}}$`, w: 'ganze Strecke durch Teilstrecke, auf beiden Strahlen', min: 1, bild: strahl(1.8, {}, { namen }) },
      { a: R`Welche Bedingung müssen die beiden Geraden erfüllen, damit die Strahlensätze gelten?`, l: 'Sie müssen parallel sein.', min: .5 },
      { a: R`**Löse** $\frac{x}{4}=\frac{9}{6}$.`, l: R`$x=6$`, w: R`$x=\frac{9\cdot 4}{6}$`, p: '9*4/6', min: 1 },
      { a: R`Welche Strecken vergleicht der 1. Strahlensatz: Abschnitte auf den Strahlen oder auf den Parallelen?`, l: 'nur Abschnitte auf den Strahlen', min: .5 },
    ],
    [
      { a: R`Die roten Strecken sind parallel. **Berechne** $x$.`, l: R`$x=6 cm$`, w: R`$\frac{x}{3}=\frac{8}{4}$`, p: '3*8/4', min: 1.5, bild: massbild(2, { unten: ['$4 cm$', '$8 cm$'], oben: ['$3 cm$', '$x$'] }, [3.4, 2.95]) },
      { a: R`Der Streckfaktor von der kleinen zur großen Strahlensatzfigur ist $k=\frac{5}{2}$. $\overline{SA}=4 cm$ wird zu $\overline{SB}$. **Berechne** $\overline{SB}$.`, l: R`$10 cm$`, w: R`$4\cdot\frac{5}{2}$`, p: '4*B(5,2)', min: 1 },
      { a: R`Ein Strahl wird von zwei Parallelen in $\overline{SA}=6 cm$ und $\overline{AB}=3 cm$ geteilt. Wie lang ist $\overline{SB}$?`, l: R`$9 cm$`, w: 'Teilstrecken addieren', p: '6+3', min: .5 },
    ],
    [
      { a: R`Die roten Strecken sind parallel. **Berechne** $x$.`, l: R`$x=4 cm$`, w: R`$\frac{x}{6}=\frac{6}{9}$`, p: '6*6/9', min: 1.5, bild: massbild(1.5, { unten: ['$6 cm$', '$9 cm$'], oben: ['$x$', '$6 cm$'] }, [3, 2.65]) },
      { a: R`Auf den Strahlen aus $S$ gilt $\overline{SA}=2$, $\overline{SB}=5$, $\overline{SC}=4$, $\overline{SD}=10$. Sind $AC$ und $BD$ parallel?`, l: R`Ja, $\frac{5}{2}=\frac{10}{4}$.`, w: 'Umkehrung des 1. Strahlensatzes', p: '5/2==10/4', min: 1, afb: 2 },
      { a: R`**Löse** $\frac{x}{10}=\frac{3}{5}$.`, l: R`$x=6$`, p: '3*10/5', min: .5 },
    ],
  ] },
  { id: 'zweiter', name: '2. Strahlensatz', saetze: [
    [
      { a: R`$AC$ und $BD$ sind parallel. **Ergänze:** $\frac{\overline{BD}}{\overline{AC}}=\frac{\ldots}{\overline{SA}}$`, l: R`$\overline{SB}$`, w: R`immer von $S$ aus messen`, min: 1, bild: strahl(1.8, {}, { namen }) },
      { a: R`Welche Strecken kommen im 2. Strahlensatz zu den Abschnitten auf einem Strahl hinzu?`, l: 'die Abschnitte auf den Parallelen', min: .5 },
      { a: R`Ein $2 m$ hoher Stab wirft einen $3 m$ langen Schatten, ein Baum zur selben Zeit einen $12 m$ langen. Wie hoch ist der Baum?`, l: R`$8 m$`, w: R`$\frac{h}{2}=\frac{12}{3}=4$`, p: '2*12/3', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Die roten Strecken sind parallel. **Berechne** $x$.`, l: R`$x=10 cm$`, w: R`$\frac{x}{5}=\frac{12}{6}$`, p: '5*12/6', min: 1.5, bild: massbild(2, { unten: ['$6 cm$', '$12 cm$'], quer: ['$5 cm$', '$x$'] }, [3, 4]) },
      { a: R`$\overline{SA}=4 cm$, $\overline{AB}=2 cm$. Emre nutzt den Streckfaktor $\frac{2}{4}$. **Korrigiere**.`, l: R`$k=\frac{6}{4}=1,5$`, w: R`$\overline{SB}=4 cm+2 cm=6 cm$`, p: '(4+2)/4', min: 1, afb: 2 },
      { a: R`**Löse** $\frac{x}{7}=\frac{6}{2}$.`, l: R`$x=21$`, w: R`$x=3\cdot 7$`, p: '7*6/2', min: .5 },
      { a: R`Zwei Geraden schneiden sich in $S$, eine Parallele liegt links, eine rechts von $S$. Gelten die Strahlensätze auch hier?`, l: 'Ja, auch in der X-Figur.', min: .5 },
    ],
    [
      { a: R`Die roten Strecken sind parallel. **Berechne** $x$.`, l: R`$x=4 cm$`, w: R`$\frac{x}{8}=\frac{5}{10}$`, p: '8*5/10', min: 1, bild: massbild(2, { unten: ['$5 cm$', '$10 cm$'], quer: ['$x$', '$8 cm$'] }, [3.16, 3.87]) },
      { a: R`In einer Strahlensatzfigur mit $AC$ parallel zu $BD$ ist $k=3$ der Streckfaktor von $\overline{SA}$ zu $\overline{SB}$. $\overline{AC}=4 cm$. **Berechne** $\overline{BD}$.`, l: R`$12 cm$`, w: R`$3\cdot 4$`, p: '3*4', min: 1 },
      { a: R`Du willst mit $\overline{SA}$, $\overline{SB}$ und $\overline{AC}$ die Parallele $\overline{BD}$ berechnen. Welcher Strahlensatz hilft?`, l: 'der 2. Strahlensatz', w: 'Eine Parallele ist gesucht.', min: .5 },
      { a: R`Die Mittelpunkte zweier Dreiecksseiten werden verbunden. Die dritte Seite ist $14 cm$ lang. Wie lang ist die Verbindungsstrecke?`, l: R`$7 cm$`, w: R`$k=\frac{1}{2}$`, p: '14/2', min: 1, afb: 2 },
    ],
  ] },
  { id: 'flaeche', name: 'Flächen und Volumen', saetze: [
    [
      { a: R`Eine Figur wird mit dem Faktor $k$ gestreckt. Womit wird ihr Flächeninhalt multipliziert?`, l: R`mit $k^2$`, p: 'k*k', min: .5 },
      { a: R`Ein Dreieck hat den Flächeninhalt $5 cm^2$. Es wird mit $k=3$ gestreckt. **Berechne** den neuen Flächeninhalt.`, l: R`$45 cm^2$`, w: R`$5\cdot 3^2$`, p: '5*3**2', min: 1 },
      { a: R`Ein Würfel wird mit $k=2$ gestreckt. Auf das Wievielfache wächst sein Volumen?`, l: R`auf das $8$-Fache`, w: R`$2^3$`, p: '2**3', min: .5 },
      { a: R`Die Fläche eines Bildes soll viermal so groß werden. Nora streckt mit $k=4$. **Korrigiere**.`, l: R`$k=2$`, w: R`$k^2=4$; $k=4$ gäbe die $16$-fache Fläche.`, p: 'sqrt(4)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze** die fehlende Zahl.`, l: R`$125$`, w: R`$5^3$`, p: '5**3', min: .5, bild: { tabelle: [['Streckfaktor', '$2$', '$3$', '$5$'], ['Fläche mal', '$4$', '$9$', '$25$'], ['Volumen mal', '$8$', '$27$', '?']] } },
      { a: R`Ein Quadrat wird mit $k=\frac{1}{2}$ gestreckt. Welcher Anteil der Fläche ergibt sich?`, l: R`$\frac{1}{4}$`, w: R`$\left(\frac{1}{2}\right)^2$`, p: 'B(1,2)**2', min: .5 },
      { a: R`Ein Quader hat das Volumen $10 cm^3$. Alle Kanten werden dreimal so lang. **Berechne** das neue Volumen.`, l: R`$270 cm^3$`, w: R`$10\cdot 3^3$`, p: '10*3**3', min: 1 },
      { a: R`Eine Fläche wächst durch Strecken von $2 cm^2$ auf $50 cm^2$. **Bestimme** den Streckfaktor.`, l: R`$k=5$`, w: R`$k^2=50:2=25$`, p: 'sqrt(50/2)', min: 1, afb: 2 },
    ],
    [
      { a: R`Eine Kugel hat den doppelten Radius einer anderen. Wie oft passt das kleine Volumen in das große?`, l: R`$8$-mal`, w: R`$2^3$`, p: '2**3', min: .5 },
      { a: R`Ein Körper wird mit $k=10$ gestreckt. Mit welchem Faktor wächst seine Oberfläche?`, l: R`mit $100$`, w: R`Oberfläche ist eine Fläche: $k^2$`, p: '10**2', min: .5 },
      { a: R`Eine Pizza hat $20 cm$ Durchmesser, eine andere $40 cm$. Wievielmal so groß ist die Fläche der großen?`, wahl: [R`$4$-mal`, R`$2$-mal`, R`$8$-mal`], l: R`A: $4$-mal`, w: R`$k=2$, $k^2=4$`, p: '(40/20)**2', min: 1 },
      { a: R`Das Volumen eines Würfels wird durch Strecken $27$-mal so groß. **Bestimme** den Streckfaktor.`, l: R`$k=3$`, w: R`$k^3=27$`, p: '27**B(1,3)', min: 1, afb: 2 },
    ],
  ] },
] });
})();

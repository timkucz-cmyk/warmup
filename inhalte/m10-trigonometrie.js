/* Mathe 10 – Trigonometrie. Datenformat: README.md */
'use strict';
(() => {
// Rechtwinkliges Dreieck, rechter Winkel bei C, Winkel bei A (unten links); Katheten b (waagerecht) und a
const drei = (texte, winkel, b = 4, a = 3, mehr) => ({ punkte: { A: [0, 0], C: [b, 0], B: [b, a] }, flaeche: 'ACB', rechts: ['ACB'], texte, winkel, ...mehr });
// Einheitskreis mit Punkt P beim Winkel w
const kreis = (w, texte, winkel) => {
  const x = Math.cos(w * Math.PI / 180), y = Math.sin(w * Math.PI / 180);
  return { punkte: { M: [0, 0], X: [1.3, 0], Y: [0, 1.3], U: [-1.3, 0], V: [0, -1.3], E: [1, 0], P: [x, y], F: [x, 0] }, kreise: [['M', 1]], linien: ['UX', 'VY'], rot: ['MP', 'PF'], dots: 'P', namen: { P: '$P$' }, texte, winkel, hoch: 5.6 };
};
const sinus = (x) => Math.sin(x * Math.PI / 180), kosinus = (x) => Math.cos(x * Math.PI / 180);

WARMUP.thema('m10-trigonometrie', { unterthemen: [
  { id: 'dreieck', name: 'Sinus, Kosinus, Tangens', saetze: [
    [
      { a: R`**Gib** $\sin(\alpha)$ als Bruch der Seiten **an**.`, l: R`$\sin(\alpha)=\frac{r}{t}$`, w: 'Gegenkathete durch Hypotenuse', p: 'r/t', min: .5, bild: drei({ AC: '$s$', CB: '$r$', BA: '$t$' }, { CAB: '$\\alpha$' }) },
      { a: R`**Ergänze:** $\cos(\alpha)$ ist … durch Hypotenuse.`, l: 'Ankathete', min: .5 },
      { a: R`Gegenkathete von $\alpha$: $3 cm$, Ankathete: $4 cm$. **Gib** $\tan(\alpha)$ **an**.`, l: R`$\tan(\alpha)=\frac{3}{4}$`, w: 'Gegenkathete durch Ankathete', p: '3/4', min: .5 },
      { a: R`Kann in einem rechtwinkligen Dreieck $\sin(\alpha)=1,2$ sein? **Begründe** kurz.`, l: 'Nein, die Gegenkathete ist kürzer als die Hypotenuse.', w: R`Es gilt $\sin(\alpha)<1$.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** $\sin(\beta)$, $\cos(\beta)$ und $\tan(\beta)$ als Brüche **an**.`, l: R`$\sin(\beta)=\frac{12}{13}$, $\cos(\beta)=\frac{5}{13}$, $\tan(\beta)=\frac{12}{5}$`, p: '12/13,5/13,12/5', min: 1.5, bild: drei({ AC: '$12 cm$', CB: '$5 cm$', BA: '$13 cm$' }, { ABC: '$\\beta$' }, 6, 2.5) },
      { a: R`Welche Seite liegt dem Winkel $\alpha$ gegenüber: Ankathete, Gegenkathete oder Hypotenuse?`, l: 'die Gegenkathete', min: .5 },
      { a: R`Bekannt sind ein Winkel und seine Ankathete, gesucht ist die Gegenkathete. Sinus, Kosinus oder Tangens?`, l: 'Tangens', min: .5, afb: 2 },
      { a: R`Welches Verhältnis ist $\frac{\text{Ankathete}}{\text{Hypotenuse}}$: Sinus, Kosinus oder Tangens?`, l: 'Kosinus', min: .5 },
    ],
    [
      { a: R`Welche Seite ist die Ankathete von $\beta$?`, l: R`$x$`, w: R`Sie liegt am Winkel $\beta$ und ist nicht die Hypotenuse.`, min: .5, bild: drei({ AC: '$z$', CB: '$x$', BA: '$y$' }, { ABC: '$\\beta$' }) },
      { a: R`In einem rechtwinkligen Dreieck ist $\sin(\alpha)=0,5$, die Hypotenuse ist $12 cm$ lang. **Berechne** die Gegenkathete von $\alpha$.`, l: R`$6 cm$`, w: R`$12\cdot 0,5$`, p: '12*0.5', min: 1 },
      { a: R`Ein Dreieck mit $\alpha=40°$ und rechtem Winkel wird vergrößert. Ändert sich $\sin(\alpha)$?`, l: 'Nein, die Seitenverhältnisse bleiben gleich.', w: 'Die Dreiecke sind ähnlich.', min: 1, afb: 2 },
      { a: R`**Ergänze** im rechtwinkligen Dreieck mit $\alpha+\beta=90°$: $\sin(\alpha)=\cos(\ldots)$`, l: R`$\beta$`, w: R`Die Gegenkathete von $\alpha$ ist die Ankathete von $\beta$.`, min: 1 },
    ],
  ] },
  { id: 'werte', name: 'Besondere Werte', saetze: [
    [
      { a: R`**Nenne** den Wert von $\sin(30°)$.`, l: R`$\frac{1}{2}$`, p: 'sin(grad(30))', min: .5 },
      { a: R`**Nenne** den Wert von $\tan(45°)$.`, l: R`$1$`, w: 'Beide Katheten sind gleich lang.', p: 'tan(grad(45))', min: .5 },
      { a: R`Für welchen spitzen Winkel gilt $\cos(\alpha)=\frac{1}{2}$?`, l: R`$\alpha=60°$`, p: 'acos(B(1,2))*180/pi', min: .5 },
      { a: R`**Berechne** $x$.`, l: R`$x=5 cm$`, w: R`$10\cdot\sin(30°)$`, p: '10*sin(grad(30))', min: 1, bild: drei({ CB: '$x$', BA: '$10 cm$' }, { CAB: '$30°$' }, 5.2, 3) },
    ],
    [
      { a: R`**Ergänze** die fehlenden Werte.`, l: R`$\sin(0°)=0$, $\sin(45°)=\frac{\sqrt{2}}{2}$`, p: 'sin(grad(0)),sin(grad(45))', min: 1, bild: { tabelle: [[R`$\alpha$`, '$0°$', '$30°$', '$45°$', '$60°$', '$90°$'], [R`$\sin(\alpha)$`, '?', R`$\frac{1}{2}$`, '?', R`$\frac{\sqrt{3}}{2}$`, '$1$']] } },
      { a: R`**Nenne** den Wert von $\cos(0°)$.`, l: R`$1$`, p: 'cos(grad(0))', min: .5 },
      { a: R`Welcher Wert ist gleich $\cos(30°)$?`, wahl: [R`$\sin(60°)$`, R`$\sin(30°)$`, R`$\cos(60°)$`], l: R`A: $\sin(60°)$`, w: R`$\cos(\alpha)=\sin(90°-\alpha)$`, p: 'cos(grad(30))', min: 1 },
      { a: R`Finn sagt: $\sin(60°)$ ist doppelt so groß wie $\sin(30°)$. Stimmt das?`, l: R`Nein, $\sin(60°)=\frac{\sqrt{3}}{2}\approx 0,87$, nicht $1$.`, p: 'sin(grad(60))==2*sin(grad(30))', min: 1, afb: 2 },
    ],
    [
      { a: R`Für welchen spitzen Winkel gilt $\tan(\alpha)=1$?`, l: R`$\alpha=45°$`, p: 'atan(1)*180/pi', min: .5 },
      { a: R`Ein gleichseitiges Dreieck wird durch eine Höhe halbiert. Wie groß sind die Winkel eines Teildreiecks?`, l: R`$30°$, $60°$ und $90°$`, p: '60/2,60,90', min: 1 },
      { a: R`Hypotenuse $8 cm$, Winkel $60°$: **Berechne** die Ankathete des Winkels.`, l: R`$4 cm$`, w: R`$8\cdot\cos(60°)$`, p: '8*cos(grad(60))', min: 1 },
      { a: R`Katheten je $1$: **Gib** $\sin(45°)$ mithilfe dieses Dreiecks als Bruch **an**.`, l: R`$\frac{1}{\sqrt{2}}$`, w: R`Hypotenuse $\sqrt{1^2+1^2}=\sqrt{2}$`, p: 'sin(grad(45))', min: 1, afb: 2 },
    ],
  ] },
  { id: 'ansatz', name: 'Ansätze aufstellen', saetze: [
    [
      { a: R`**Gib** einen Term für $x$ **an**.`, l: R`$x=9 cm\cdot\sin(35°)$`, w: R`$\sin(35°)=\frac{x}{9 cm}$`, p: "r'9 cm\\cdot\\sin(35°)'", min: 1, bild: drei({ CB: '$x$', BA: '$9 cm$' }, { CAB: '$35°$' }, 4.5, 3.15) },
      { a: R`Bekannt sind Gegenkathete $4 cm$ und Hypotenuse $7 cm$ zu $\alpha$. **Gib** eine Gleichung für $\alpha$ **an**.`, l: R`$\sin(\alpha)=\frac{4}{7}$`, p: '4/7', min: .5 },
      { a: R`**Löse** nach $c$ **auf**: $\cos(20°)=\frac{5}{c}$`, l: R`$c=\frac{5}{\cos(20°)}$`, p: '5/cos(grad(20))', min: 1 },
      { a: R`Mit welcher Taste berechnest du $\alpha$ aus $\tan(\alpha)=0,8$: $\tan$ oder $\tan^{-1}$?`, l: R`$\tan^{-1}$`, w: 'Gesucht ist der Winkel, nicht das Verhältnis.', min: .5 },
    ],
    [
      { a: R`**Gib** einen Term für $x$ **an**.`, l: R`$x=6 cm\cdot\tan(40°)$`, w: R`$\tan(40°)=\frac{x}{6 cm}$`, p: "r'6 cm\\cdot\\tan(40°)'", min: 1, bild: drei({ CB: '$x$', AC: '$6 cm$' }, { CAB: '$40°$' }, 4, 3.356) },
      { a: R`Eine $5 m$ lange Leiter steht unter $70°$ zum Boden an der Wand. **Gib** einen Term für die erreichte Höhe **an**.`, l: R`$5 m\cdot\sin(70°)$`, w: 'Höhe: Gegenkathete, Leiter: Hypotenuse', p: "r'5 m\\cdot\\sin(70°)'", min: 1.5, afb: 2 },
      { a: R`Ankathete $3 cm$, Hypotenuse $8 cm$ zum Winkel $\beta$. **Gib** eine Gleichung für $\beta$ **an**.`, l: R`$\cos(\beta)=\frac{3}{8}$`, p: '3/8', min: .5 },
      { a: R`In welcher Einstellung (DEG oder RAD) muss der Taschenrechner für Winkel in Grad stehen?`, l: 'DEG', min: .5 },
    ],
    [
      { a: R`Welcher Ansatz passt für $x$?`, wahl: [R`$x=8\cdot\cos(25°)$`, R`$x=8\cdot\sin(25°)$`, R`$x=\frac{8}{\cos(25°)}$`], l: R`C: $x=\frac{8}{\cos(25°)}$`, w: R`$\cos(25°)=\frac{8}{x}$`, p: '8/cos(grad(25))', min: 1.5, afb: 2, bild: drei({ AC: '$8$', BA: '$x$' }, { CAB: '$25°$' }, 5, 2.33) },
      { a: R`Eine Straße steigt auf $100 m$ waagerechter Strecke um $12 m$. **Gib** eine Gleichung für den Steigungswinkel $\alpha$ **an**.`, l: R`$\tan(\alpha)=\frac{12}{100}=0,12$`, p: '12/100', min: 1 },
      { a: R`**Löse** nach $a$ **auf**: $\sin(50°)=\frac{a}{7}$`, l: R`$a=7\cdot\sin(50°)$`, p: '7*sin(grad(50))', min: .5 },
      { a: R`Ein spitzer Winkel im rechtwinkligen Dreieck ist $28°$. **Berechne** den anderen spitzen Winkel.`, l: R`$62°$`, w: R`$90°-28°$`, p: '90-28', min: .5 },
    ],
  ] },
  { id: 'saetze', name: 'Sinussatz und Kosinussatz', saetze: [
    [
      { a: R`**Ergänze** den Sinussatz: $\frac{a}{\sin(\alpha)}=\ldots$`, l: R`$\frac{b}{\sin(\beta)}=\frac{c}{\sin(\gamma)}$`, min: .5 },
      { a: R`Gegeben sind zwei Seiten und der eingeschlossene Winkel. Mit welchem Satz berechnest du die dritte Seite?`, l: 'mit dem Kosinussatz', min: .5 },
      { a: R`**Berechne** $c^2$ für $a=3$, $b=4$, $\gamma=60°$.`, l: R`$c^2=13$`, w: R`$9+16-2\cdot 3\cdot 4\cdot\frac{1}{2}$`, p: '3**2+4**2-2*3*4*cos(grad(60))', min: 1.5 },
      { a: R`Was wird aus dem Kosinussatz $c^2=a^2+b^2-2ab\cdot\cos(\gamma)$ für $\gamma=90°$?`, l: R`$c^2=a^2+b^2$, der Satz des Pythagoras`, w: R`$\cos(90°)=0$`, p: 'a**2+b**2-2*a*b*cos(grad(90))', min: 1, afb: 2 },
    ],
    [
      { a: R`Mit welchem Satz berechnest du $x$ am schnellsten?`, l: 'mit dem Sinussatz', w: R`zwei Winkel und eine Gegenseite bekannt`, min: 1, bild: { punkte: { A: [0, 0], B: [5, 0], C: [3.05, 2.56] }, flaeche: 'ABC', texte: { BC: '$6 cm$', CA: '$x$' }, winkel: { BAC: '$40°$', CBA: '$53°$' } } },
      { a: R`**Ergänze** den Kosinussatz: $a^2=b^2+c^2-\ldots$`, l: R`$2bc\cdot\cos(\alpha)$`, p: '2*b*c*cos(alpha)', min: .5 },
      { a: R`In einem Dreieck ist $a=4$, $\sin(\alpha)=0,5$, $\sin(\beta)=1$. **Berechne** $b$.`, l: R`$b=8$`, w: R`$\frac{b}{1}=\frac{4}{0,5}$`, p: '4/0.5*1', min: 1 },
      { a: R`Von einem Dreieck kennst du nur die drei Seiten. Welcher Satz liefert einen Winkel?`, l: 'der Kosinussatz', w: 'Beim Sinussatz bräuchtest du schon einen Winkel.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Satz gilt nur in rechtwinkligen Dreiecken?`, wahl: ['Sinussatz', 'Kosinussatz', 'Satz des Pythagoras'], l: 'C: Satz des Pythagoras', min: .5 },
      { a: R`Gegeben: $b=5 cm$, $c=7 cm$, $\alpha=50°$. **Gib** einen Term für $a^2$ **an** (ohne Einheiten).`, l: R`$5^2+7^2-2\cdot 5\cdot 7\cdot\cos(50°)$`, p: '5**2+7**2-2*5*7*cos(grad(50))', min: 1 },
      { a: R`**Löse** nach $a$ **auf**: $\frac{a}{\sin(30°)}=12$`, l: R`$a=6$`, w: R`$12\cdot\frac{1}{2}$`, p: '12*sin(grad(30))', min: 1 },
      { a: R`Im Dreieck ist $\alpha=70°$ und $\beta=50°$. Welche der Seiten $a$ und $b$ ist länger?`, l: R`$a$`, w: 'Dem größeren Winkel liegt die längere Seite gegenüber.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'einheitskreis', name: 'Einheitskreis', saetze: [
    [
      { a: R`Der Punkt $P$ liegt beim Winkel $\alpha$ auf dem Einheitskreis. **Gib** seine Koordinaten **an**.`, l: R`$P(\cos(\alpha)|\sin(\alpha))$`, min: .5, bild: kreis(50, {}, { EMP: '$\\alpha$' }) },
      { a: R`Welchen Radius hat der Einheitskreis?`, l: R`$1$`, min: .5 },
      { a: R`**Nenne** den Wert von $\sin(270°)$.`, l: R`$-1$`, w: R`Punkt $(0|-1)$`, p: 'sin(grad(270))', min: .5 },
      { a: R`Welcher zweite Winkel zwischen $0°$ und $360°$ hat denselben Sinus wie $30°$?`, l: R`$150°$`, w: R`$180°-30°$`, p: '180-30', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Vorzeichen haben $\sin(\alpha)$ und $\cos(\alpha)$ für diesen Winkel?`, l: R`$\sin(\alpha)>0$, $\cos(\alpha)<0$`, w: '2. Quadrant: links oben', min: 1, bild: kreis(130, {}, { EMP: '$\\alpha$' }) },
      { a: R`**Nenne** den Wert von $\cos(180°)$.`, l: R`$-1$`, w: R`Punkt $(-1|0)$`, p: 'cos(grad(180))', min: .5 },
      { a: R`**Ergänze:** $\sin^2(\alpha)+\cos^2(\alpha)=\ldots$`, l: R`$1$`, w: 'Pythagoras im Einheitskreis', p: '1', min: .5 },
      { a: R`Welcher zweite Winkel zwischen $0°$ und $360°$ hat denselben Kosinus wie $60°$?`, l: R`$300°$`, w: R`$360°-60°$`, p: '360-60', min: 1, afb: 2 },
    ],
    [
      { a: R`In welchem Quadranten liegt der Punkt zum Winkel $200°$?`, l: 'im 3. Quadranten', w: R`zwischen $180°$ und $270°$`, min: .5 },
      { a: R`**Bestimme** $\sin(150°)$.`, l: R`$\frac{1}{2}$`, w: R`$\sin(150°)=\sin(30°)$`, p: 'sin(grad(150))', min: 1 },
      { a: R`Welcher Winkel zwischen $0°$ und $360°$ gehört zum selben Punkt wie $400°$?`, l: R`$40°$`, w: R`$400°-360°$`, p: '400-360', min: .5 },
      { a: R`Für welche Winkel zwischen $0°$ und $360°$ gilt $\sin(\alpha)=\cos(\alpha)$?`, l: R`$45°$ und $225°$`, w: 'Schnitt mit der 1. Winkelhalbierenden', p: '45,180+45', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'bogenmass', name: 'Bogenmaß', saetze: [
    [
      { a: R`**Gib** $180°$ im Bogenmaß **an**.`, l: R`$\pi$`, p: 'grad(180)', min: .5 },
      { a: R`**Gib** $\frac{\pi}{2}$ in Grad **an**.`, l: R`$90°$`, p: '180/2', min: .5 },
      { a: R`**Gib** $60°$ im Bogenmaß **an**.`, l: R`$\frac{\pi}{3}$`, w: R`$60=180:3$`, p: 'grad(60)', min: 1 },
      { a: R`Was gibt das Bogenmaß eines Winkels an?`, l: 'die Länge des zugehörigen Bogens im Einheitskreis', min: .5 },
    ],
    [
      { a: R`Wie lang ist der Umfang des Einheitskreises?`, l: R`$2\pi$`, w: R`$2\pi r$ mit $r=1$`, p: '2*pi', min: .5 },
      { a: R`**Ergänze** die fehlenden Winkel.`, l: R`$\frac{\pi}{6}$ und $45°$`, p: 'grad(30),180/4', min: 1, bild: { tabelle: [['Grad', '$30°$', '?', '$180°$'], ['Bogenmaß', '?', R`$\frac{\pi}{4}$`, R`$\pi$`]] } },
      { a: R`**Berechne** $\sin(\pi)$.`, l: R`$0$`, w: R`$\pi$ entspricht $180°$.`, p: 'sin(pi)', min: .5 },
      { a: R`Yara tippt $\sin(90)$ ein und erhält etwa $0,89$ statt $1$. **Nenne** die Ursache.`, l: 'Der Taschenrechner steht auf RAD statt DEG.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** $270°$ im Bogenmaß **an**.`, l: R`$\frac{3\pi}{2}$`, w: R`$3\cdot\frac{\pi}{2}$`, p: 'grad(270)', min: 1 },
      { a: R`Welches Bogenmaß gehört zu $120°$?`, wahl: [R`$\frac{3\pi}{4}$`, R`$\frac{2\pi}{3}$`, R`$\frac{\pi}{3}$`], l: R`B: $\frac{2\pi}{3}$`, w: R`$120:180=\frac{2}{3}$`, p: 'grad(120)', min: 1 },
      { a: R`**Berechne** $\cos(2\pi)$.`, l: R`$1$`, w: R`$2\pi$ ist eine volle Drehung.`, p: 'cos(2*pi)', min: .5 },
      { a: R`Ist der Winkel $1$ im Bogenmaß größer oder kleiner als $60°$?`, l: R`kleiner, $1<\frac{\pi}{3}\approx 1,05$`, w: R`$1$ entspricht etwa $57°$.`, p: 'pi/3', min: 1, afb: 2 },
    ],
  ] },
  { id: 'funktion', name: 'Sinus- und Kosinusfunktion', saetze: [
    [
      { a: R`Zeigt der Graph die Sinus- oder die Kosinusfunktion?`, l: R`Kosinusfunktion, denn $\cos(0°)=1$`, p: 'cos(0)', min: .5, bild: { graph: { x: [0, 360], y: [-2, 2], ex: 45, f: [kosinus], nx: '$x$ in °', ny: '$y$' } } },
      { a: R`**Nenne** die Periode der Sinusfunktion im Bogenmaß.`, l: R`$2\pi$`, p: '2*pi', min: .5 },
      { a: R`**Gib** den kleinsten und den größten Wert der Sinusfunktion **an**.`, l: R`$-1$ und $1$`, p: '-1,1', min: .5 },
      { a: R`Welche Verschiebung nach links macht aus dem Graphen von $\sin(x)$ den Graphen von $\cos(x)$?`, l: R`um $\frac{\pi}{2}$, also $90°$`, w: R`$\sin\left(x+\frac{\pi}{2}\right)=\cos(x)$`, p: 'pi/2,90', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Amplitude **ab**.`, l: R`$2$`, w: R`größte Auslenkung von der $x$-Achse`, p: '2', min: .5, bild: { graph: { x: [0, 360], y: [-3, 3], ex: 45, f: [(x) => 2 * sinus(x)], nx: '$x$ in °', ny: '$y$' } } },
      { a: R`**Nenne** die Nullstellen der Sinusfunktion von $0°$ bis $360°$.`, l: R`$0°$, $180°$ und $360°$`, p: '0,180,360', min: .5 },
      { a: R`Zu welcher Achse oder welchem Punkt ist der Graph der Kosinusfunktion symmetrisch?`, wahl: [R`$x$-Achse`, R`$y$-Achse`, 'Ursprung'], l: R`B: $y$-Achse`, w: R`$\cos(-x)=\cos(x)$`, min: 1 },
      { a: R`Hat die Gleichung $\sin(x)=1,5$ eine Lösung?`, l: R`Nein, $\sin(x)$ ist höchstens $1$.`, p: '1.5<=1', min: 1, afb: 2 },
    ],
    [
      { a: R`**Gib** die Amplitude von $f(x)=3\cdot\sin(x)$ **an**.`, l: R`$3$`, p: '3', min: .5 },
      { a: R`**Gib** den größten Funktionswert von $f(x)=\sin(x)+2$ **an**.`, l: R`$3$`, w: R`$1+2$`, p: '1+2', min: .5 },
      { a: R`Bei welchem $x$ zwischen $0°$ und $360°$ hat die Sinusfunktion ihren größten Wert?`, l: R`bei $x=90°$`, p: '180*asin(1)/pi', min: .5 },
      { a: R`Wie entsteht der Graph von $g(x)=-\cos(x)$ aus dem Graphen von $f(x)=\cos(x)$?`, l: R`Spiegelung an der $x$-Achse`, w: R`auch: Verschiebung um $\pi$ in $x$-Richtung`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

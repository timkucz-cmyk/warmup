/* Mathe 7 – Proportionale und antiproportionale Funktionen. Datenformat: README.md */
'use strict';
WARMUP.thema('m7-funktionen', { unterthemen: [
  { id: 'lesen', name: 'Tabellen und Graphen lesen', saetze: [
    [
      { a: R`Wie viel Wasser ist nach $4 min$ in der Wanne?`, l: R`$60 l$`, min: .5,
        bild: { graph: { x: [0, 8], y: [0, 100], ey: 20, nx: '$t$ in min', ny: 'Wasser in l', linien: [[[0, 0], [4, 60], [6, 60], [8, 100]]] } } },
      { a: R`Der Graph einer Funktion geht durch $P(3|7)$. Welcher $y$-Wert gehört zu $x=3$?`, l: R`$y=7$`, min: .5 },
      { a: R`**Ergänze:** Bei einer Funktion gehört zu jedem $x$-Wert …`, l: R`… genau ein $y$-Wert.`, min: .5 },
      { a: R`Ein Graph zeigt die Füllhöhe eines Beckens und verläuft $2 min$ lang waagerecht. Was bedeutet das?`, l: R`Die Füllhöhe ändert sich $2 min$ lang nicht.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Zu welcher Uhrzeit war es am wärmsten, und wie warm war es?`, l: R`um $14$ Uhr, $22 °C$`, min: .5,
        bild: { tabelle: [['Uhrzeit', '$8$', '$11$', '$14$', '$17$'], ['Temperatur', '$12 °C$', '$18 °C$', '$22 °C$', '$19 °C$']] } },
      { a: R`Wie kommst du im Koordinatensystem vom Ursprung zum Punkt $P(2|5)$?`, l: R`$2$ nach rechts, $5$ nach oben`, min: .5 },
      { a: R`Morgens sind es $12 °C$, mittags $21 °C$. Um wie viel Grad ist es wärmer geworden?`, l: R`um $9$ Grad`, p: '21-12', min: .5 },
      { a: R`Ein Bus steht $5 min$ an der Haltestelle. Wie verläuft der Graph „Zeit | zurückgelegter Weg“ in dieser Zeit?`, l: 'waagerecht, denn der Weg wächst nicht', min: 1, afb: 2 },
    ],
    [
      { a: R`Mara fährt Rad. Wie lange macht sie Pause?`, l: R`$2 h$`, w: R`von $2 h$ bis $4 h$ waagerecht`, p: '4-2', min: .5,
        bild: { graph: { x: [0, 7], y: [0, 50], ey: 10, nx: '$t$ in h', ny: 'Weg in km', linien: [[[0, 0], [2, 30], [4, 30], [6, 50]]], punkte: { A: [2, 30], B: [4, 30] } } } },
      { a: R`Welche Größe steht auf der waagerechten Achse, wenn der Weg von der Zeit abhängt?`, l: 'die Zeit', min: .5 },
      { a: R`Ein Graph geht durch $A(0|4)$ und $B(6|1)$. Steigt oder fällt er von $A$ nach $B$?`, l: R`Er fällt, denn der $y$-Wert sinkt von $4$ auf $1$.`, min: 1 },
    ],
  ] },
  { id: 'proportional', name: 'Proportionale Funktionen', saetze: [
    [
      { a: R`Die Funktion ist proportional. **Ergänze** die fehlenden Werte.`, l: R`$12$ und $30$`, w: R`$y$ ist immer $6\cdot x$`, p: '(18/3*2,18/3*5)', min: 1,
        bild: { tabelle: [['$x$', '$2$', '$3$', '$5$'], ['$y$', '?', '$18$', '?']] } },
      { a: R`Eine Funktion ist proportional. Wie ändert sich $y$, wenn $x$ verdoppelt wird?`, l: R`$y$ verdoppelt sich auch.`, min: .5 },
      { a: R`$4$ gleiche Hefte kosten $6 €$. Wie viel kosten $8$ Hefte?`, l: R`$12 €$`, w: 'doppelt so viele, doppelter Preis', p: '6/4*8', min: .5 },
      { a: R`„Je größer $x$, desto größer $y$. Also ist die Funktion proportional.“ Stimmt das?`, l: R`Nein, zum doppelten $x$ muss das doppelte $y$ gehören.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Welcher Graph gehört zu jeder proportionalen Funktion?`, wahl: ['eine Gerade durch den Ursprung', 'eine beliebige steigende Gerade', 'eine Kurve durch den Ursprung'], l: 'A: eine Gerade durch den Ursprung', min: 1 },
      { a: R`Eine proportionale Funktion hat das Wertepaar $(4|20)$. Welcher $y$-Wert gehört zu $x=1$?`, l: R`$5$`, w: R`$20:4$`, p: '20/4', min: .5 },
      { a: R`Eine proportionale Funktion hat das Wertepaar $(3|12)$. **Bestimme** $y$ für $x=9$.`, l: R`$36$`, w: R`$x$ mal $3$, also $y$ mal $3$`, p: '12/3*9', min: .5 },
      { a: R`**Prüfe**, ob die Wertepaare $(2|8)$ und $(5|15)$ zu einer proportionalen Funktion gehören können.`, l: R`Nein: $8:2=4$, aber $15:5=3$`, p: '8/2==15/5', min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** den Preis für $4 kg$ Äpfel **ab**.`, l: R`$10 €$`, p: '2.5*4', min: .5,
        bild: { graph: { x: [0, 6], y: [0, 14], ey: 2, nx: 'Masse in kg', ny: 'Preis in €', geraden: [[2.5, 0]] } } },
      { a: R`$10$ Schrauben wiegen $30 g$. Wie viel wiegen $25$ Schrauben?`, l: R`$75 g$`, w: R`eine Schraube: $3 g$`, p: '30/10*25', min: 1 },
      { a: R`**Ergänze:** Bei einer proportionalen Funktion haben alle Wertepaare denselben …`, l: R`… Quotienten $y:x$.`, min: .5 },
      { a: R`Ein Graph ist eine Gerade durch $A(0|3)$ und $B(2|7)$. Ist die Funktion proportional?`, l: R`Nein, die Gerade geht nicht durch den Ursprung.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'gleichung', name: 'Funktionsgleichung y = q · x', saetze: [
    [
      { a: R`**Gib** die Gleichung der proportionalen Funktion **an**.`, l: R`$y=3\cdot x$`, w: R`$q=6:2$`, p: '6/2*x', min: 1,
        bild: { tabelle: [['$x$', '$2$', '$4$', '$7$'], ['$y$', '$6$', '$12$', '$21$']] } },
      { a: R`**Berechne** $y$ für $x=8$, wenn $y=1,5\cdot x$ gilt.`, l: R`$y=12$`, p: '1.5*8', min: .5 },
      { a: R`Wie heißt $q$ in $y=q\cdot x$?`, l: 'Proportionalitätsfaktor', min: .5 },
      { a: R`Für welches $x$ hat $y=4\cdot x$ den Wert $28$?`, l: R`$x=7$`, w: R`$28:4$`, p: 'loese(4*x-28,x)', min: 1 },
    ],
    [
      { a: R`**Bestimme** die Funktionsgleichung der Geraden.`, l: R`$y=2\cdot x$`, w: R`Punkt $(1|2)$, also $q=2:1$`, p: '2/1*x', min: 1,
        bild: { graph: { x: [0, 5], y: [0, 6], geraden: [[2, 0]], punkte: { ' ': [1, 2] } } } },
      { a: R`Ein Liter Saft kostet $2,50 €$. **Gib** eine Gleichung für den Preis $y$ in € bei $x$ Litern **an**.`, l: R`$y=2,5\cdot x$`, p: '2.5*x', min: .5 },
      { a: R`Liegt der Punkt $P(3|15)$ auf dem Graphen von $y=5\cdot x$?`, l: R`Ja, denn $5\cdot 3=15$.`, p: '5*3==15', min: .5 },
      { a: R`Ein Graph gehört zu $y=2\cdot x$, ein anderer zu $y=0,5\cdot x$. Welcher verläuft steiler? **Begründe** kurz.`, l: R`$y=2\cdot x$, der Faktor $q$ ist größer.`, min: 1, afb: 2 },
    ],
    [
      { a: R`Eine proportionale Funktion hat das Wertepaar $(5|20)$. **Bestimme** den Proportionalitätsfaktor.`, l: R`$q=4$`, w: R`$20:5$`, p: '20/5', min: .5 },
      { a: R`Eine Kerze brennt. Pro Stunde wird sie $2 cm$ kürzer. **Gib** eine Gleichung für die abgebrannte Länge $y$ in cm nach $x$ Stunden **an**.`, l: R`$y=2\cdot x$`, p: '2*x', min: 1 },
      { a: R`Welche Gleichung gehört zu einer proportionalen Funktion?`, wahl: [R`$y=x+3$`, R`$y=3:x$`, R`$y=3\cdot x$`], l: R`C: $y=3\cdot x$`, min: 1 },
      { a: R`Zum Wertepaar $(6|3)$ gibt Ilyas $y=2\cdot x$ an. **Korrigiere**.`, l: R`$y=0,5\cdot x$`, w: R`$q=y:x=3:6$`, p: '3/6*x', min: 1, afb: 2 },
    ],
  ] },
  { id: 'antiproportional', name: 'Antiproportionale Funktionen', saetze: [
    [
      { a: R`Die Funktion ist antiproportional. **Ergänze** die fehlenden Werte.`, l: R`$12$ und $4$`, w: R`$x\cdot y=24$`, p: '(3*8/2,3*8/6)', min: 1,
        bild: { tabelle: [['$x$', '$2$', '$3$', '$6$'], ['$y$', '?', '$8$', '?']] } },
      { a: R`Eine Funktion ist antiproportional. Wie ändert sich $y$, wenn $x$ verdoppelt wird?`, l: R`$y$ halbiert sich.`, min: .5 },
      { a: R`$4$ gleiche Pumpen leeren ein Becken in $6 h$. Wie lange brauchen $8$ Pumpen?`, l: R`$3 h$`, w: 'doppelt so viele, halbe Zeit', p: '4*6/8', min: .5 },
      { a: R`„Je größer $x$, desto kleiner $y$. Also ist die Funktion antiproportional.“ Stimmt das?`, l: R`Nein, das Produkt $x\cdot y$ muss immer gleich sein.`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** $y$ für $x=5$, wenn $y=40:x$ gilt.`, l: R`$y=8$`, p: '40/5', min: .5 },
      { a: R`**Ergänze:** Bei einer antiproportionalen Funktion haben alle Wertepaare dasselbe …`, l: R`… Produkt $x\cdot y$.`, min: .5 },
      { a: R`Eine antiproportionale Funktion hat das Wertepaar $(3|10)$. **Gib** die Funktionsgleichung **an**.`, l: R`$y=30:x$`, w: R`$p=3\cdot 10$`, p: '3*10/x', min: 1 },
      { a: R`Können $(4|9)$ und $(6|6)$ zu derselben antiproportionalen Funktion gehören?`, l: R`Ja: $4\cdot 9=36$ und $6\cdot 6=36$`, p: '4*9==6*6', min: 1, afb: 2 },
    ],
    [
      { a: R`Der Punkt $P(2|6)$ liegt auf dem Graphen der antiproportionalen Funktion. **Gib** die Funktionsgleichung **an**.`, l: R`$y=12:x$`, w: R`$2\cdot 6=12$`, p: '2*6/x', min: 1,
        bild: { graph: { x: [0, 10], y: [0, 7], f: [(x) => 12 / x], punkte: { P: [2, 6] } } } },
      { a: R`Wie heißt der Graph einer antiproportionalen Funktion?`, l: 'Hyperbel', min: .5 },
      { a: R`Ein Rechteck ist $24 cm^2$ groß. **Gib** eine Gleichung für die Breite $y$ in cm bei der Länge $x$ in cm **an**.`, l: R`$y=24:x$`, w: R`$x\cdot y=24$`, p: '24/x', min: 1 },
      { a: R`Schneidet der Graph von $y=12:x$ die $y$-Achse? **Begründe** kurz.`, l: R`Nein, durch $x=0$ kann man nicht teilen.`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'dreisatz', name: 'Dreisatz', saetze: [
    [
      { a: R`$3$ Brötchen kosten $1,20 €$. Wie viel kosten $5$ Brötchen?`, l: R`$2 €$`, w: R`ein Brötchen: $0,40 €$`, p: '1.2/3*5', min: 1 },
      { a: R`Welchen Wert berechnet man beim Dreisatz im mittleren Schritt?`, l: 'den Wert für eine Einheit', min: .5 },
      { a: R`$6$ Personen reicht ein Vorrat $10$ Tage. Wie lange reicht er $5$ Personen?`, l: R`$12$ Tage`, w: R`eine Person: $60$ Tage`, p: '6*10/5', min: 1 },
      { a: R`$2$ Gärtner brauchen $6 h$. Sina rechnet für $4$ Gärtner $12 h$. **Korrigiere**.`, l: R`$3 h$`, w: 'Mehr Personen brauchen weniger Zeit.', p: '2*6/4', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ergänze** den Dreisatz (proportional).`, l: R`$7 €$ und $56 €$`, p: '(35/5,35/5*8)', min: 1,
        bild: { tabelle: [['Karten', '$5$', '$1$', '$8$'], ['Preis', '$35 €$', '?', '?']] } },
      { a: R`Ein Auto braucht $6 l$ Benzin auf $100 km$. Wie viel braucht es auf $250 km$?`, l: R`$15 l$`, w: R`auf $50 km$: $3 l$`, p: '6/100*250', min: 1 },
      { a: R`$8$ Lkw müssen je $3$-mal fahren, um Sand abzutransportieren. Wie oft müssen $6$ Lkw je fahren?`, l: R`$4$-mal`, w: R`insgesamt $24$ Fahrten`, p: '8*3/6', min: 1 },
    ],
    [
      { a: R`Für $4$ Portionen braucht man $600 g$ Kartoffeln. Wie viel braucht man für $6$ Portionen?`, l: R`$900 g$`, w: R`eine Portion: $150 g$`, p: '600/4*6', min: 1 },
      { a: R`$5$ Personen teilen sich die Miete für einen Bus und zahlen je $12 €$. Wie viel zahlt jede Person, wenn $6$ mitfahren?`, l: R`$10 €$`, w: R`Miete: $60 €$`, p: '5*12/6', min: 1 },
      { a: R`Eine Fahrt dauert mit $60 km/h$ genau $2 h$. Wie lange dauert sie mit $40 km/h$?`, l: R`$3 h$`, w: R`Strecke $120 km$`, p: '60*2/40', min: 1 },
      { a: R`$5$ Hefte kosten $4 €$. Wie viele Hefte bekommt man für $12 €$?`, l: R`$15$ Hefte`, w: R`dreifacher Preis, dreifache Anzahl`, p: '5/4*12', min: 1, afb: 2 },
    ],
  ] },
  { id: 'entscheiden', name: 'Proportional oder nicht?', saetze: [
    [
      { a: R`Proportional oder antiproportional? Anzahl gleicher Brote → Gesamtpreis (ohne Rabatt)`, l: 'proportional', min: .5 },
      { a: R`Proportional oder antiproportional? Ein fester Gewinn wird gleichmäßig verteilt: Anzahl der Personen → Anteil jeder Person`, l: 'antiproportional', w: 'doppelt so viele Personen, halber Anteil', min: .5 },
      { a: R`Proportional, antiproportional oder keins von beiden?`, l: R`antiproportional, das Produkt ist immer $36$`, w: R`$2\cdot 18=3\cdot 12=9\cdot 4=36$`, p: "'antiproportional'", min: 1,
        bild: { tabelle: [['$x$', '$2$', '$3$', '$9$'], ['$y$', '$18$', '$12$', '$4$']] } },
      { a: R`Ist die Funktion „Alter eines Menschen → Körpergröße“ proportional? **Begründe** kurz.`, l: 'Nein, mit doppeltem Alter ist man nicht doppelt so groß.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was prüft man bei einer Tabelle auf Proportionalität: den Quotienten $y:x$ oder das Produkt $x\cdot y$?`, l: R`den Quotienten $y:x$`, min: .5 },
      { a: R`Eine Taxifahrt kostet $4 €$ Grundpreis und $2 €$ je Kilometer. Ist der Preis proportional zur Strecke?`, l: R`Nein, wegen des Grundpreises.`, w: R`$1 km$: $6 €$, $2 km$: $8 €$`, p: '2*(4+2*1)==4+2*2', min: 1, afb: 2 },
      { a: R`Welche Gleichung gehört zu einer antiproportionalen Funktion?`, wahl: [R`$y=0,5\cdot x$`, R`$y=20:x$`, R`$y=20-x$`], l: R`B: $y=20:x$`, min: 1 },
      { a: R`Proportional oder antiproportional? Geschwindigkeit → Fahrzeit für dieselbe Strecke`, l: 'antiproportional', min: .5 },
    ],
    [
      { a: R`Welcher Graph gehört zu einer proportionalen Funktion? **Begründe** kurz.`, l: R`$g$, denn $g$ ist eine Gerade durch den Ursprung.`, min: 1,
        bild: { graph: { x: [0, 7], y: [0, 6], linien: [[[0, 0], [5, 5]], [[0, 2], [6, 5]]], punkte: { g: [5, 5], h: [6, 5] } } } },
      { a: R`Proportional, antiproportional oder keins von beiden? Wertepaare: $(1|5)$, $(2|10)$, $(4|20)$`, l: 'proportional', w: R`$y:x$ ist immer $5$.`, min: .5 },
      { a: R`Eine Funktion hat die Wertepaare $(2|10)$ und $(4|8)$. Proportional, antiproportional oder keins von beiden?`, l: R`keins von beiden`, w: R`$10:2\neq 8:4$ und $2\cdot 10\neq 4\cdot 8$`, min: 1, afb: 2 },
      { a: R`Proportional oder antiproportional? Zeit → Weg bei gleichbleibender Geschwindigkeit`, l: 'proportional', min: .5 },
    ],
  ] },
] });

/* Mathe 6 – Daten und Zufall. Datenformat: README.md */
'use strict';
WARMUP.thema('m6-daten', { unterthemen: [
  { id: 'haeufigkeit', name: 'Absolute, relative Häufigkeit', saetze: [
    [
      { a: R`Wie berechnest du die relative Häufigkeit?`, l: 'absolute Häufigkeit durch Gesamtzahl', min: .5 },
      { a: R`$25$ Kinder werden befragt, $10$ haben ein Haustier. **Gib** die absolute Häufigkeit **an**.`, l: R`$10$`, w: 'die gezählte Anzahl', p: '10', min: .5 },
      { a: R`$8$ von $20$ Kindern spielen ein Instrument. **Gib** die relative Häufigkeit in Prozent **an**.`, l: R`$40 %$`, w: R`$\frac{8}{20}=\frac{40}{100}$`, p: 'B(8,20)', min: 1 },
      { a: R`Klasse A: $5$ von $10$ Würfen treffen. Klasse B: $6$ von $20$. Wer hat die größere relative Häufigkeit?`, l: R`Klasse A, $\frac{10}{20}>\frac{6}{20}$`, p: "'KlasseA'", min: 1, afb: 2 },
    ],
    [
      { a: R`Wie groß ist die relative Häufigkeit für „Bus“ als gekürzter Bruch?`, l: R`$\frac{1}{4}$`, w: R`$\frac{5}{20}$, insgesamt $20$ Kinder`, p: 'B(5,12+5+3)', min: 1, bild: { tabelle: [['Verkehrsmittel', 'Rad', 'Bus', 'zu Fuß'], ['Anzahl', '$12$', '$5$', '$3$']] } },
      { a: R`Welchen Wert ergeben alle relativen Häufigkeiten zusammen?`, l: R`$1$, also $100 %$`, p: '1', min: .5 },
      { a: R`Eine Münze zeigt bei $50$ Würfen $27$-mal Kopf. **Gib** die relative Häufigkeit von Kopf in Prozent **an**.`, l: R`$54 %$`, w: R`$\frac{27}{50}=\frac{54}{100}$`, p: 'B(27,50)', min: 1 },
    ],
    [
      { a: R`$30 %$ von $50$ Kindern kommen mit dem Bus. Wie viele Kinder sind das?`, l: R`$15$ Kinder`, w: R`$\frac{30}{100}=\frac{15}{50}$`, p: '50*30/100', min: 1 },
      { a: R`Welche Angabe ist eine **relative** Häufigkeit?`, wahl: [R`$12$ Kinder`, R`$\frac{3}{5}$ der Kinder`, R`$30$ Stimmen`], l: R`B: $\frac{3}{5}$ der Kinder`, w: 'ein Anteil, keine Anzahl', min: .5 },
      { a: R`Blau hat $45 %$ der Stimmen, Rot $35 %$, der Rest wählt Grün. Wie viel Prozent sind das?`, l: R`$20 %$`, w: R`$100-45-35$`, p: '100-45-35', min: 1 },
      { a: R`Kann eine relative Häufigkeit $1,2$ sein?`, l: R`Nein, sie ist höchstens $1$.`, p: '1.2<=1', min: .5, afb: 2 },
    ],
  ] },
  { id: 'diagramme', name: 'Diagramme', saetze: [
    [
      { a: R`Wie viele Kinder mögen Fußball lieber als Tanzen?`, l: R`$6$ Kinder mehr`, w: R`$14-8$`, p: '14-8', min: 1, bild: { saeulen: { werte: { 'Fußball': 14, Tanzen: 8, Turnen: 6 }, schritt: 2, ny: 'Anzahl der Kinder' } } },
      { a: R`Welches Diagramm zeigt Anteile an einem Ganzen besonders gut?`, wahl: ['Liniendiagramm', 'Säulendiagramm', 'Kreisdiagramm'], l: 'C: Kreisdiagramm', min: .5 },
      { a: R`Wie groß ist im Kreisdiagramm der Winkel für $50 %$?`, l: R`$180°$`, w: R`die Hälfte von $360°$`, p: '360*50/100', min: .5 },
      { a: R`Eine Strichliste zeigt vier Fünferbündel und drei einzelne Striche. Welche Anzahl ist das?`, l: R`$23$`, w: R`$4\cdot 5+3$`, p: '4*5+3', min: .5 },
    ],
    [
      { a: R`Wie viel Prozent gehören zum Feld C?`, l: R`$25 %$`, w: R`ein Viertel des Kreises`, p: 'B(90,360)', min: .5, bild: { kreis: [['A', 180], ['B', 90], ['C', 90, 1]] } },
      { a: R`Wie groß ist im Kreisdiagramm der Winkel für $10 %$?`, l: R`$36°$`, w: R`$360°:10$`, p: '360*10/100', min: 1 },
      { a: R`Was gibt im Säulendiagramm die Höhe einer Säule an?`, l: 'die Häufigkeit (Anzahl)', min: .5 },
      { a: R`Ein Säulendiagramm beginnt an der Hochachse erst bei $90$. Warum kann das täuschen?`, l: 'Unterschiede wirken größer, als sie sind.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viele Kinder wurden insgesamt befragt?`, l: R`$25$ Kinder`, w: R`$10+5+10$`, p: '10+5+10', min: 1, bild: { saeulen: { werte: { Apfel: 10, Birne: 5, Banane: 10 }, schritt: 5, ny: 'Anzahl der Kinder' } } },
      { a: R`In einem Bilddiagramm steht ein Zeichen für $20$ Bücher. Wie viele Bücher sind $4$ Zeichen?`, l: R`$80$ Bücher`, w: R`$4\cdot 20$`, p: '4*20', min: .5 },
      { a: R`Ein Feld im Kreisdiagramm hat den Winkel $90°$. Insgesamt wurden $40$ Kinder befragt. Wie viele gehören zum Feld?`, l: R`$10$ Kinder`, w: R`$\frac{90}{360}=\frac{1}{4}$, $40:4=10$`, p: '40*90/360', min: 1, afb: 2 },
      { a: R`Mit welchem Diagramm zeigst du gut, wie sich die Temperatur über einen Tag verändert?`, l: 'Liniendiagramm', min: .5 },
    ],
  ] },
  { id: 'mittel', name: 'Arithmetisches Mittel', saetze: [
    [
      { a: R`Wie berechnest du das arithmetische Mittel (den Durchschnitt)?`, l: 'alle Werte addieren, durch ihre Anzahl teilen', min: .5 },
      { a: R`**Berechne** das arithmetische Mittel von $4$, $6$ und $11$.`, l: R`$7$`, w: R`$21:3$`, p: '(4+6+11)/3', min: 1 },
      { a: R`$5$ Kinder haben zusammen $40$ Punkte. Wie viele Punkte sind das im Durchschnitt?`, l: R`$8$ Punkte`, w: R`$40:5$`, p: '40/5', min: .5 },
      { a: R`Das arithmetische Mittel von $4$ Zahlen ist $9$. Wie groß ist ihre Summe?`, l: R`$36$`, w: R`$4\cdot 9$`, p: '4*9', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie viele Tore wurden im Durchschnitt je Spiel geschossen?`, l: R`$3$ Tore`, w: R`$(2+5+1+4):4=12:4$`, p: '(2+5+1+4)/4', min: 1, bild: { tabelle: [['Spiel', '1', '2', '3', '4'], ['Tore', '$2$', '$5$', '$1$', '$4$']] } },
      { a: R`Bela berechnet das Mittel von $0$, $6$ und $9$ so: $15:2=7,5$. **Korrigiere**.`, l: R`$15:3=5$`, w: R`Die $0$ zählt als Wert mit.`, p: '(0+6+9)/3', min: 1, afb: 2 },
      { a: R`**Berechne** das arithmetische Mittel von $10$ und $15$.`, l: R`$12,5$`, w: R`$25:2$`, p: '(10+15)/2', min: .5 },
      { a: R`Muss das arithmetische Mittel selbst als Wert vorkommen?`, l: R`Nein, z. B. ist es bei $1$ und $2$ gleich $1,5$.`, min: 1 },
    ],
    [
      { a: R`**Berechne** das arithmetische Mittel von $1,2 m$, $1,4 m$ und $1,6 m$.`, l: R`$1,4 m$`, w: R`$4,2:3$`, p: '(1.2+1.4+1.6)/3', min: 1 },
      { a: R`Alle Werte einer Liste sind $8$. Wie groß ist das arithmetische Mittel?`, l: R`$8$`, p: '8', min: .5 },
      { a: R`Zu den Zahlen $5$, $5$ und $5$ kommt die Zahl $9$ dazu. Was passiert mit dem Mittel?`, wahl: ['Es bleibt gleich.', 'Es wird größer.', 'Es wird kleiner.'], l: 'B: Es wird größer.', w: R`$24:4=6$`, min: 1 },
      { a: R`Zwei Zahlen haben das Mittel $5$. Eine Zahl ist $3$. Wie heißt die andere?`, l: R`$7$`, w: R`Summe $10$, $10-3=7$`, p: '2*5-3', min: 1, afb: 2 },
    ],
  ] },
  { id: 'median', name: 'Median und Spannweite', saetze: [
    [
      { a: R`Wie heißt der Wert in der Mitte einer geordneten Liste?`, l: 'Median (Zentralwert)', min: .5 },
      { a: R`**Bestimme** den Median von $2$, $5$, $6$, $9$, $20$.`, l: R`$6$`, w: 'der dritte von fünf Werten', p: 'median(2,5,6,9,20)', min: .5 },
      { a: R`**Berechne** die Spannweite von $7$, $3$, $12$, $5$.`, l: R`$9$`, w: R`$12-3$`, p: 'max(7,3,12,5)-min(7,3,12,5)', min: .5 },
      { a: R`Finja sagt: „Der Median von $8$, $1$, $4$ ist $1$.“ **Korrigiere**.`, l: R`$4$`, w: R`erst ordnen: $1$; $4$; $8$`, p: 'median(8,1,4)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Bestimme** den Median von $3$, $4$, $8$, $11$.`, l: R`$6$`, w: R`$(4+8):2$`, p: 'median(3,4,8,11)', min: 1 },
      { a: R`Wie berechnest du die Spannweite?`, l: 'größter Wert minus kleinster Wert', min: .5 },
      { a: R`Wie groß ist die Spannweite der Temperaturen?`, l: R`$8 °C$`, w: R`$19-11$`, p: '19-11', min: 1, bild: { tabelle: [['Tag', 'Mo', 'Di', 'Mi', 'Do'], ['Temperatur in $°C$', '$14$', '$19$', '$11$', '$16$']] } },
      { a: R`Wie heißt der kleinste Wert einer Datenreihe?`, l: 'Minimum', min: .5 },
    ],
    [
      { a: R`Taschengeld: $5 €$, $6 €$, $7 €$, $8 €$, $50 €$. Welcher Wert beschreibt die Gruppe besser: Median oder Mittel?`, l: R`der Median, $7 €$`, w: R`Der Ausreißer $50 €$ zieht das Mittel hoch.`, p: 'median(5,6,7,8,50)', min: 1.5, afb: 2 },
      { a: R`Der größte Wert ist $30$, die Spannweite $12$. Wie groß ist der kleinste Wert?`, l: R`$18$`, w: R`$30-12$`, p: '30-12', min: 1 },
      { a: R`**Bestimme** den Median von $9$, $2$, $7$.`, l: R`$7$`, w: R`geordnet: $2$; $7$; $9$`, p: 'median(9,2,7)', min: .5 },
      { a: R`An welcher Stelle steht der Median bei $11$ geordneten Werten?`, wahl: [R`an der $6$. Stelle`, R`an der $5$. Stelle`, R`an der $11$. Stelle`], l: R`A: an der $6$. Stelle`, w: R`$5$ Werte davor, $5$ danach`, p: '(11+1)/2', min: 1 },
    ],
  ] },
  { id: 'zufall', name: 'Zufallsexperimente', saetze: [
    [
      { a: R`Wie viele mögliche Ergebnisse hat das Werfen eines normalen Würfels?`, l: R`$6$`, w: R`$1$ bis $6$`, p: '6', min: .5 },
      { a: R`Wie groß ist die Wahrscheinlichkeit, mit einem Würfel eine $5$ zu werfen?`, l: R`$\frac{1}{6}$`, w: R`$1$ von $6$ gleich wahrscheinlichen Ergebnissen`, p: 'B(1,6)', min: .5 },
      { a: R`Wie groß ist die Wahrscheinlichkeit für Kopf beim Münzwurf in Prozent?`, l: R`$50 %$`, w: R`$\frac{1}{2}$`, p: 'B(1,2)', min: .5 },
      { a: R`Fünfmal nacheinander kam keine $6$. Ist eine $6$ beim nächsten Wurf jetzt wahrscheinlicher?`, l: R`Nein, sie bleibt bei $\frac{1}{6}$.`, w: 'Der Würfel hat kein Gedächtnis.', min: 1, afb: 2 },
    ],
    [
      { a: R`Alle Felder sind gleich groß. Wie groß ist die Wahrscheinlichkeit für ein gefärbtes Feld?`, l: R`$\frac{3}{8}$`, w: R`$3$ von $8$ Feldern`, p: 'B(3*45,360)', min: .5,
        bild: { kreis: [['1', 45, 1], ['2', 45], ['3', 45], ['4', 45, 1], ['5', 45], ['6', 45, 1], ['7', 45], ['8', 45]] } },
      { a: R`In einem Beutel sind $4$ rote und $6$ blaue Kugeln. Wie groß ist die Wahrscheinlichkeit für Rot?`, l: R`$\frac{4}{10}=40 %$`, w: R`$4+6=10$ Kugeln`, p: 'B(4,4+6)', min: 1 },
      { a: R`Welche Wahrscheinlichkeit hat ein **unmögliches** Ereignis?`, l: R`$0$`, p: '0', min: .5 },
      { a: R`Wie groß ist die Wahrscheinlichkeit, mit einem Würfel eine gerade Zahl zu werfen?`, l: R`$\frac{1}{2}$`, w: R`$2$; $4$; $6$, also $\frac{3}{6}$`, p: 'B(len([n for n in range(1,6+1) if n%2==0]),6)', min: 1 },
    ],
    [
      { a: R`Welches Experiment ist ein Zufallsexperiment?`, wahl: ['eine Kerze anzünden', 'ein Los ziehen', 'Wasser abmessen'], l: 'B: ein Los ziehen', w: 'Das Ergebnis lässt sich nicht vorhersagen.', min: .5 },
      { a: R`Beutel A: $1$ rote und $3$ blaue Kugeln. Beutel B: $2$ rote und $8$ blaue. Wo ist Rot wahrscheinlicher?`, l: R`bei Beutel A, $\frac{1}{4}>\frac{1}{5}$`, p: "'BeutelA'", min: 1.5, afb: 2 },
      { a: R`Welche Wahrscheinlichkeit hat ein **sicheres** Ereignis in Prozent?`, l: R`$100 %$`, p: '1', min: .5 },
      { a: R`Auf $20$ Losen steht $3$-mal „Gewinn“. Wie groß ist die Wahrscheinlichkeit für ein Los **ohne** Gewinn?`, l: R`$\frac{17}{20}$`, w: R`$20-3=17$`, p: 'B(20-3,20)', min: 1 },
    ],
  ] },
] });

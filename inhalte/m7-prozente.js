/* Mathe 7 – Prozente und Zinsen. Datenformat: README.md */
'use strict';
WARMUP.thema('m7-prozente', { unterthemen: [
  { id: 'umwandeln', name: 'Bruch, Dezimalzahl, Prozent', saetze: [
    [
      { a: R`Wie viel Prozent der Fläche sind gefärbt?`, l: R`$30 %$`, w: R`$\frac{6}{20}=\frac{30}{100}$`, p: 'B(6,20)', min: 1, bild: { bruch: [5, 4, 6] } },
      { a: R`**Schreibe** $\frac{1}{4}$ in Prozent.`, l: R`$25 %$`, p: 'B(1,4)', min: .5 },
      { a: R`**Schreibe** $7 %$ als Dezimalzahl.`, l: R`$0,07$`, p: 'B(7,100)', min: .5 },
      { a: R`Was bedeutet „ein Prozent“ als Bruch?`, l: R`$\frac{1}{100}$`, w: 'ein Hundertstel', p: 'B(1,100)', min: .5 },
    ],
    [
      { a: R`**Schreibe** $0,6$ in Prozent.`, l: R`$60 %$`, p: '0.6', min: .5 },
      { a: R`**Schreibe** $75 %$ als vollständig gekürzten Bruch.`, l: R`$\frac{3}{4}$`, p: "'\\\\frac{3}{4}'", min: .5 },
      { a: R`**Schreibe** $\frac{3}{5}$ in Prozent.`, l: R`$60 %$`, w: R`$\frac{60}{100}$`, p: 'B(3,5)', min: .5 },
      { a: R`Dilara schreibt $0,5=5 %$. **Korrigiere**.`, l: R`$0,5=50 %$`, w: R`$5 %=0,05$`, p: '0.5', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ordne** von klein nach groß: $\frac{1}{5}$; $0,3$; $25 %$`, l: R`$\frac{1}{5}<25 %<0,3$`, w: R`$20 %$, $25 %$, $30 %$`, p: "'\\\\frac{1}{5}<25 %<0,3'", min: 1 },
      { a: R`Wie viel Prozent des Kreises sind gefärbt?`, l: R`$25 %$`, w: R`$90°$ von $360°$`, p: 'B(90,360)', min: .5, bild: { kreis: [['', 90, 1], ['', 270]] } },
      { a: R`**Schreibe** $125 %$ als Dezimalzahl.`, l: R`$1,25$`, p: 'B(125,100)', min: .5 },
      { a: R`Welche Angabe ist gleich $\frac{1}{8}$?`, wahl: [R`$8 %$`, R`$18 %$`, R`$12,5 %$`], l: R`C: $12,5 %$`, w: R`die Hälfte von $25 %$`, p: 'B(1,8)', min: 1 },
    ],
  ] },
  { id: 'prozentwert', name: 'Prozentwert', saetze: [
    [
      { a: R`**Berechne** $10 %$ von $70 €$.`, l: R`$7 €$`, p: '70*10/100', min: .5 },
      { a: R`**Berechne** $30 %$ von $60 kg$.`, l: R`$18 kg$`, w: R`$10 %$ sind $6 kg$.`, p: '60*30/100', min: .5 },
      { a: R`Von $200$ Jugendlichen fahren $45 %$ mit dem Rad. **Nenne** Grundwert und Prozentsatz.`, l: R`Grundwert $200$, Prozentsatz $45 %$`, min: .5 },
      { a: R`**Berechne** $15 %$ von $40 €$.`, l: R`$6 €$`, w: R`$4 €+2 €$`, p: '40*15/100', min: 1 },
    ],
    [
      { a: R`**Berechne** den Preis zu $20 %$.`, l: R`$16 €$`, w: R`$80 €:5$`, p: '80*20/100', min: .5,
        bild: { tabelle: [['Prozent', '$100 %$', '$20 %$'], ['Preis', '$80 €$', '?']] } },
      { a: R`**Berechne** $1 %$ von $350 €$.`, l: R`$3,50 €$`, p: '350/100', min: .5 },
      { a: R`Mit welcher Zahl multipliziert man den Grundwert, um $8 %$ davon zu berechnen?`, l: R`mit $0,08$`, p: 'B(8,100)', min: .5 },
      { a: R`Was ist mehr: $20 %$ von $50 €$ oder $50 %$ von $20 €$? **Begründe** kurz.`, l: R`Beides gleich, jeweils $10 €$`, p: '(50*20/100,20*50/100)', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** $75 %$ von $24 h$.`, l: R`$18 h$`, w: R`$\frac{3}{4}$ von $24 h$`, p: '24*75/100', min: .5 },
      { a: R`**Berechne** $5 %$ von $120 €$.`, l: R`$6 €$`, w: R`die Hälfte von $12 €$`, p: '120*5/100', min: .5 },
      { a: R`**Gib** die Formel für den Prozentwert $W$ mit Grundwert $G$ und Prozentsatz $p$ (z. B. $p=0,2$) **an**.`, l: R`$W=G\cdot p$`, min: .5 },
      { a: R`Ein Käse enthält $30 %$ Fett. Wie viel Fett sind in $250 g$?`, l: R`$75 g$`, w: R`$10 %$ sind $25 g$.`, p: '250*30/100', min: 1 },
    ],
  ] },
  { id: 'prozentsatz', name: 'Prozentsatz', saetze: [
    [
      { a: R`Wie viel Prozent sind $12$ von $50$?`, l: R`$24 %$`, w: R`$\frac{24}{100}$`, p: 'B(12,50)', min: .5 },
      { a: R`Wie viel Prozent sind $9 €$ von $36 €$?`, l: R`$25 %$`, w: R`$\frac{1}{4}$`, p: 'B(9,36)', min: .5 },
      { a: R`**Ergänze:** Den Prozentsatz erhält man, wenn man den Prozentwert durch … teilt.`, l: 'den Grundwert', min: .5 },
      { a: R`In der 7a kommen $15$ von $25$ mit dem Rad, in der 7b $14$ von $20$. In welcher Klasse ist der Anteil größer?`, l: R`in der 7b: $70 %$, in der 7a nur $60 %$`, p: '(B(14,20),B(15,25))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie viel Prozent der Befragten kommen zu Fuß?`, l: R`$20 %$`, w: R`$4$ von $20$`, p: 'B(4,4+10+6)', min: 1,
        bild: { saeulen: { werte: { 'zu Fuß': 4, Rad: 10, Bus: 6 }, schritt: 2, ny: 'Anzahl' } } },
      { a: R`Wie viel Prozent sind $30 cm$ von $2 m$?`, l: R`$15 %$`, w: R`$30 cm$ von $200 cm$`, p: 'B(30,200)', min: 1 },
      { a: R`Wie viel Prozent sind $7$ von $7$?`, l: R`$100 %$`, p: 'B(7,7)', min: .5 },
      { a: R`Von $40$ Losen sind $8$ Gewinne. Finn rechnet $40:8=5$, also $5 %$. **Korrigiere**.`, l: R`$8:40=0,2=20 %$`, p: 'B(8,40)', min: 1, afb: 2 },
    ],
    [
      { a: R`$18$ von $30$ Plätzen sind besetzt. Wie viel Prozent sind das?`, l: R`$60 %$`, w: R`$\frac{18}{30}=\frac{6}{10}$`, p: 'B(18,30)', min: 1 },
      { a: R`Welche Größe ist gesucht? „Von $80$ Bäumen sind $20$ krank. Wie viel Prozent sind das?“`, wahl: ['Grundwert', 'Prozentsatz', 'Prozentwert'], l: 'B: Prozentsatz', min: 1 },
      { a: R`$45$ von $300$ Tickets sind verkauft. Wie viel Prozent sind noch **nicht** verkauft?`, l: R`$85 %$`, w: R`verkauft: $\frac{45}{300}=15 %$`, p: '1-B(45,300)', min: 1.5, afb: 2 },
    ],
  ] },
  { id: 'grundwert', name: 'Grundwert', saetze: [
    [
      { a: R`$10 %$ sind $8 €$. **Berechne** den Grundwert.`, l: R`$80 €$`, p: '8/10*100', min: .5 },
      { a: R`$25 %$ sind $12 kg$. **Berechne** den Grundwert.`, l: R`$48 kg$`, w: R`$4\cdot 12 kg$`, p: '12/25*100', min: .5 },
      { a: R`Wie viel Prozent entspricht der Grundwert?`, l: R`$100 %$`, min: .5 },
      { a: R`$6$ Kinder tragen eine Brille. Das sind $20 %$ der Klasse. Wie viele Kinder sind in der Klasse?`, l: R`$30$ Kinder`, w: R`$5\cdot 6$`, p: '6/20*100', min: 1 },
    ],
    [
      { a: R`**Ergänze** die fehlenden Werte.`, l: R`$7 €$ und $70 €$`, p: '(21/3,21/3*10)', min: 1,
        bild: { tabelle: [['Prozent', '$30 %$', '$10 %$', '$100 %$'], ['Preis', '$21 €$', '?', '?']] } },
      { a: R`$1 %$ sind $4 l$. **Berechne** den Grundwert.`, l: R`$400 l$`, p: '4*100', min: .5 },
      { a: R`Welche Größe ist gesucht? „$15 %$ der Gäste, das sind $9$ Personen, bestellen Tee. Wie viele Gäste sind da?“`, l: 'der Grundwert', min: .5 },
      { a: R`$40 %$ einer Zahl sind $20$. Elif rechnet $0,4\cdot 20=8$. **Korrigiere**.`, l: R`$20:0,4=50$`, w: R`$10 %$ sind $5$.`, p: '20/0.4', min: 1, afb: 2 },
    ],
    [
      { a: R`$50 %$ einer Strecke sind $3,5 km$. Wie lang ist die ganze Strecke?`, l: R`$7 km$`, p: '3.5*2', min: .5 },
      { a: R`$75 %$ sind $60 €$. **Berechne** den Grundwert.`, l: R`$80 €$`, w: R`$25 %$ sind $20 €$.`, p: '60/75*100', min: 1 },
      { a: R`Ein Tank ist zu $5 %$ gefüllt, das sind $3 l$. Wie viel passt hinein?`, l: R`$60 l$`, w: R`$20\cdot 3 l$`, p: '3/5*100', min: 1 },
      { a: R`Ist der Grundwert immer größer als der Prozentwert? **Begründe** kurz.`, l: R`Nein, ab $100 %$ nicht mehr, z. B. sind $120 %$ von $50$ schon $60$.`, w: R`$1,2\cdot 50=60$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'aenderung', name: 'Rabatt und Erhöhung', saetze: [
    [
      { a: R`Eine Jacke kostet $80 €$. Es gibt $25 %$ Rabatt. **Berechne** den neuen Preis.`, l: R`$60 €$`, w: R`$80 €-20 €$`, p: '80*(1-B(25,100))', min: 1 },
      { a: R`Mit welchem Faktor rechnet man bei $20 %$ Rabatt?`, l: R`mit $0,8$`, w: R`$100 %-20 %=80 %$`, p: '1-B(20,100)', min: .5 },
      { a: R`Eine Miete von $600 €$ steigt um $5 %$. **Berechne** die neue Miete.`, l: R`$630 €$`, w: R`$600 €+30 €$`, p: '600*(1+B(5,100))', min: 1 },
      { a: R`Ein Preis steigt um $10 %$ und sinkt danach um $10 %$. Ist er wieder wie am Anfang? **Prüfe** mit $100 €$.`, l: R`Nein: $100 €$, dann $110 €$, dann $99 €$`, p: '100*1.1*0.9==100', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Änderung gehört zum Faktor $1,15$?`, l: R`Erhöhung um $15 %$`, p: '1.15-1', min: .5 },
      { a: R`Ein Preis sinkt von $50 €$ auf $40 €$. Um wie viel Prozent ist er gesunken?`, l: R`um $20 %$`, w: R`$10 €$ von $50 €$`, p: '(50-40)/50', min: 1 },
      { a: R`Ein Rad kostet $300 €$. Der Preis wird um $30 %$ gesenkt. **Berechne** den neuen Preis.`, l: R`$210 €$`, w: R`$0,7\cdot 300 €$`, p: '300*(1-0.3)', min: 1 },
      { a: R`Nach $20 %$ Rabatt kostet ein Spiel $32 €$. **Berechne** den alten Preis.`, l: R`$40 €$`, w: R`$80 %$ sind $32 €$, $10 %$ sind $4 €$.`, p: '32/(1-B(20,100))', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welcher Term gibt den Preis von $70 €$ nach einer Erhöhung um $4 %$ an?`, wahl: [R`$70\cdot 1,4$`, R`$70\cdot 0,04$`, R`$70\cdot 1,04$`], l: R`C: $70\cdot 1,04$`, p: '70*(1+B(4,100))', min: 1 },
      { a: R`Auf $200 €$ kommen $19 %$ Mehrwertsteuer. **Berechne** den Endpreis.`, l: R`$238 €$`, w: R`$200 €+38 €$`, p: '200*(1+B(19,100))', min: 1 },
      { a: R`Ein Verein wächst von $80$ auf $100$ Mitglieder. Um wie viel Prozent ist er gewachsen?`, l: R`um $25 %$`, w: R`$20$ von $80$`, p: '(100-80)/80', min: 1, afb: 2 },
      { a: R`Mit welchem Faktor rechnet man, wenn ein Wert um $3 %$ sinkt?`, l: R`mit $0,97$`, p: '1-B(3,100)', min: .5 },
    ],
  ] },
  { id: 'zinsen', name: 'Zinsen', saetze: [
    [
      { a: R`**Berechne** die Zinsen für ein Jahr: $500 €$ bei $2 %$ Zinssatz`, l: R`$10 €$`, p: '500*2/100', min: .5 },
      { a: R`Welcher Größe der Prozentrechnung entspricht das Kapital?`, l: 'dem Grundwert', min: .5 },
      { a: R`Ein Kapital bringt im Jahr $60 €$ Zinsen. Wie viel Zinsen sind das für $3$ Monate?`, l: R`$15 €$`, w: R`$\frac{3}{12}=\frac{1}{4}$ Jahr`, p: '60*3/12', min: 1 },
      { a: R`Für $400 €$ gibt es nach einem Jahr $12 €$ Zinsen. **Berechne** den Zinssatz.`, l: R`$3 %$`, w: R`$\frac{12}{400}=\frac{3}{100}$`, p: 'B(12,400)', min: 1 },
    ],
    [
      { a: R`**Ergänze** die fehlenden Jahreszinsen.`, l: R`$20 €$ und $36 €$`, p: '(1000*2/100,1200*3/100)', min: 1,
        bild: { tabelle: [['Kapital', '$1000 €$', '$1200 €$'], ['Zinssatz', '$2 %$', '$3 %$'], ['Zinsen', '?', '?']] } },
      { a: R`Mit wie vielen Tagen rechnet man bei Zinsen für einen Monat und für ein Jahr?`, l: R`$30$ Tage und $360$ Tage`, min: .5 },
      { a: R`Bei $4 %$ Zinssatz gibt es im Jahr $20 €$ Zinsen. **Berechne** das Kapital.`, l: R`$500 €$`, w: R`$1 %$ sind $5 €$.`, p: '20/4*100', min: 1 },
      { a: R`$100 €$ werden zwei Jahre mit $10 %$ verzinst, die Zinsen bleiben auf dem Konto. **Berechne** das Guthaben.`, l: R`$121 €$`, w: R`$110 €+11 €$`, p: '100*1.1**2', min: 1, afb: 2 },
    ],
    [
      { a: R`**Berechne** die Zinsen für ein halbes Jahr: $800 €$ bei $3 %$ Zinssatz`, l: R`$12 €$`, w: R`im Jahr: $24 €$`, p: '800*3/100/2', min: 1 },
      { a: R`Was sind Zinseszinsen?`, l: 'Zinsen auf Zinsen, die schon gutgeschrieben wurden', min: .5 },
      { a: R`$2000 €$ werden ein Jahr mit $1,5 %$ verzinst. **Berechne** das Guthaben danach.`, l: R`$2030 €$`, w: R`Zinsen: $30 €$`, p: '2000*(1+1.5/100)', min: 1 },
      { a: R`Mehmet leiht sich $300 €$ für einen Monat, der Zinssatz ist $12 %$ im Jahr. **Berechne** die Zinsen.`, l: R`$3 €$`, w: R`im Jahr $36 €$, geteilt durch $12$`, p: '300*12/100/12', min: 1, afb: 2 },
    ],
  ] },
] });

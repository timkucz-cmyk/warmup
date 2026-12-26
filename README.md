# Warmup-Generator

Warmups auswählen, groß am Beamer zeigen, Lösungen aufdecken. Statische Seite, kein Build, kein Server.

- Start: `index.html` doppelklicken
- Browser: Safari/iPadOS ab 16, aktuelles Chrome, Edge, Firefox
- Im Browser gespeichert (`localStorage`, `lmg-warmup-…`): Zeiten, hell/dunkel, Gong, zuletzt gezeigt. Nichts wird gesendet.
- Direktlink: `index.html#m9-pythagoras/seiten`
- Tasten: → weiter, ← zurück, Leertaste Pause

| Datei | Inhalt |
|---|---|
| `inhalte/katalog.js` | Klassen und Themen |
| `inhalte/<thema>.js` | Aufgaben, eine Datei je Thema (`m7-…` Mathe 7, `p10-…` Physik 10, `me-`, `mq1-`, `pq2-…` Oberstufe) |
| `satz.js` | Formeln und Zeichnungen |
| `app.js` | Auswahl, Beameransicht, Phasen (`MODI`) |
| `werkzeug/pruefe.py` | rechnet alle Lösungen nach (braucht node, sympy); `python werkzeug/pruefe.py m7-prozente` prüft ein Thema |
| `werkzeug/umbruch.js` | misst alle Vorschläge auf Überlauf und Umbruch |
| `werkzeug/formeln.js` | setzt alle Formeln und meldet Fehler: `node werkzeug/formeln.js` |

## Neues Thema
1. `inhalte/m8-terme.js` anlegen
2. im Katalog `datei: 'm8-terme'` eintragen
3. `python werkzeug/pruefe.py m8-terme`

```js
/* Mathe 8 – Terme. Datenformat: README.md */
'use strict';
WARMUP.thema('m8-terme', { unterthemen: [           // Basal: { basal: true, unterthemen: [...] }
  { id: 'klammern', name: 'Klammern auflösen',      // n: 'eN' nur für erhöhtes Niveau (Oberstufe)
    saetze: [
    [                                               // ein Vorschlag: 3–4 Aufgaben, zusammen höchstens 4 min
      { a: R`**Vereinfache** $4(x-3)-2x$.`,         // Aufgabe
        l: R`$2x-12$`,                              // Lösung, eine Zeile
        w: R`$4x-12-2x$`,                           // Weg (optional, kurz)
        p: '4*(x-3)-2*x',                           // Rechenprüfung aus den Angaben, siehe unten
        min: 1,                                     // Zeitbedarf, höchstens 1.5
        afb: 2,                                     // nur bei AFB II, höchstens eine je Vorschlag
        t: 'Terme',                                 // Themenwort, nur bei Basal
        wahl: [R`…`, R`…`, R`…`],                   // Antworten A, B, C (optional); Lösung dann R`B: …`
        bild: { … } },                              // Zeichnung oder Tabelle (optional, höchstens eine je Vorschlag)
    ] ] } ] });
```

- Jede Aufgabe muss allein verständlich sein, weil sie einzeln wählbar ist.
- Schlüssel ist die Position. Neue Vorschläge hinten anhängen, sonst stimmt „gezeigt“ nicht mehr.

- `hinweis: '…'` neben `unterthemen` erscheint in Auswahl und Beameransicht, z. B. „gerundete Beispielwerte“.

- **Handregel**: durchgehend linke Hand mit Elektronenrichtung, für Leiter und Lorentzkraft. Positive Ladung: Daumen entgegen der Bewegung. Technische Stromrichtung nie als Grundlage der Handregel.
- **Winkel mit drei Punkten**: gegen den Uhrzeigersinn lesen. Winkel $ABC$: Scheitel $B$, von $BA$ gegen den Uhrzeigersinn nach $BC$. Ohne Zeichnung den Drehsinn angeben.

**Text:** `$…$` Formel (bricht nicht um, deshalb kurz halten), `**…**` Operator fett. In Formeln:
- Dezimalkomma `2,5`; Einheit nach Leerzeichen: `2,5 cm^2`, `5 m/s^2`, `20 °C`, `4,7 kΩ`, `15 %`, `400 nm`, `3 µC`
- Zusammengesetzte Einheit mit Produkt: `$ {6 kg} m/s$` (Leerzeichen nach dem ersten `$`); Unterthema-Namen ohne `$`
- `35°`, `\frac{}{}`, `\sqrt{}`, `\sqrt[3]{}`, `\cdot`, `a:b`, Vektor `\vek{1;-2;3}`, `\vec{a}`, `\log_2(8)`, `\int_0^2 x^2 dx`
- Auch einzelne Größen und Rechnungen gehören in `$…$`, kein `²` oder `·` im Fließtext

**p** ist ein Python-Ausdruck (sympy) und rechnet nur mit den Angaben der Aufgabe:
- Mathe: Buchstaben sind Variablen. `'80*15/100'`, `'expand((x+5)**2)'`, `'loese(3*x-7-11,x)'` (alle reellen Lösungen), `'B(2,3)+B(1,4)'` (Bruch), `'V(3,4)'` (Punkt, Vektor), `'sqrt(3**2+4**2)'`, `'diff(x**3,x)'`, `'integrate(x**2,(x,0,3))'`, `'sin(grad(30))'`, `'median(3,7,5)'`, `'betrag((1,2,2))'`, `'skal((1,2),(3,4))'`, `'kreuz((1,0,0),(0,1,0))'`
- Physik: Namen sind Einheiten. `'2*kg*3*m/s**2'`, `'120*km/(2*h)'`; Zahl **und** Einheit der Lösung werden geprüft. `g_` ist 10 N/kg, `Ohm` Ω, `u…` µ…, `Prozent`, `Celsius`, `x`/`t` Variablen, `q_e` Elementarladung, `c_`, `h_`
- mehrere Ergebnisse als Tupel, Ja/Nein als Vergleich (`'5**2+12**2==13**2'`), wörtliche Prüfung als Text (`"'x>3'"`, LaTeX darin mit vier Backslashes: `'x\\\\geq7'`)
- Rundung in der Lösung mit `\approx` schreiben, dann gilt die Rundungstoleranz
- Ohne Rechnung kein `p`: Dann ist es eine Sachfrage. Sie wird wie die Textvergleiche blind gegengeprüft: `pruefe.py --sach=ORDNER` schreibt Fragen und Lösungen getrennt, `pruefe.py THEMA --geprueft` trägt sie danach ein

**Bild**, genau eine Art, Größe passt sich an:
- Tabelle: `{ tabelle: [['$x$', '1', '2'], ['$y$', '$2,5$', '5']] }` (erste Spalte ist Kopf)
- Graph: `{ graph: { x: [-3, 4], y: [-1, 4], geraden: [[m, b]], f: [(x) => x * x], linien: [[[0, 0], [4, 8]]], punkte: { P: [1, 2] }, flaeche: [0, 2], ex: 1, ey: 1, nx: '$t$ in s', ny: '$v$ in m/s' } }`; `x`, `y` Bereich in Werten, `ex`, `ey` Wert je Kästchen (Bereich durch `ex` teilbar, höchstens 10 mal 7 Kästchen), `flaeche` schattiert zwischen f[0] und x-Achse bzw. f[1]
- Figur: `{ punkte: { A: [0, 0], … }, flaeche: 'ABC', linien: ['AC'], verdeckt: ['AD'], rot: ['AG'], pfeile: ['AB'], kreise: [['M', 2]], dots: 'M' }`, dazu `rechts: ['BCA']` rechter Winkel bei C, `winkel: { BAC: '$\\alpha$' }` bei A, `ecken: 'ABC'` (Namen außen), `namen: { M: '$M$' }`, `drehen: 20`, `hoch`/`breit` (Höchstmaß, Standard 4.4 und 7.5), `texte: { AB: '$8 cm$' }` außen an der Strecke, `'AB<'` auf der anderen Seite
- Zahlenstrahl: `{ strahl: { von: -2, bis: 3, schritt: 1, teil: 4, zahlen: [0, 1], marken: { A: -.75 } } }`
- Säulen `{ saeulen: { werte: { Rad: 12, Bus: 8 }, schritt: 2, ny: 'Anzahl' } }`, Bruchfeld `{ bruch: [Spalten, Zeilen, gefärbt] }`, Kreis `{ kreis: [['A', 90, 1], ['B', 270]] }` (Name, Winkel, gefärbt)
- Baum `{ baum: [['R', '2/5', [['R', '1/4'], ['B', '3/4']]], ['B', '3/5', […]]] }`
- Schaltung `{ schaltung: { quelle: '12 V', reihe: ['R:20 Ω', 'L:', 'A:', 'S:'] } }` oder `parallel: ['R:$R_1$', 'R:$R_2$']`; R Widerstand, L Lampe, A, V, M (Motor), S offener Schalter, D Draht

## Regeln
- Abruf statt Übung, ohne Taschenrechner, Antwort in einer Zeile (Skill `warmup`)
- 3–4 Aufgaben, höchstens 4 min, höchstens eine AFB II, höchstens eine Zeichnung; Basal: 4 Aufgaben aus 4 Themen
- Bis Klasse 10 „du“, ab E „Sie“ (`**Berechnen Sie** …`)
- „proportionale Funktion“, nicht „Zuordnung“
- Ablauf: DAB 4 | 2 | 3 min, Einzelarbeit 4 | 3, Partnerarbeit 4 | 3; Zeiten in der App änderbar
- Die Phase wechselt nicht von selbst: Gong, dann tippen

## Fremde Bestandteile
- KaTeX (`vendor/katex`): MIT-Lizenz, Copyright (c) 2013-2020 Khan Academy and other contributors, https://github.com/KaTeX/KaTeX
- Source Sans 3 (`fonts`): SIL Open Font License 1.1, Copyright Adobe, https://github.com/adobe-fonts/source-sans

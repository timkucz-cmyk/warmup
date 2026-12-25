/* Mathe 6 – Teilbarkeit. Datenformat: README.md */
'use strict';
WARMUP.thema('m6-teilbarkeit', { unterthemen: [
  { id: 'teiler', name: 'Teiler und Vielfache', saetze: [
    [
      { a: R`**Nenne** alle Teiler von $12$.`, l: R`$1$; $2$; $3$; $4$; $6$; $12$`, w: R`$1\cdot 12$, $2\cdot 6$, $3\cdot 4$`, p: 'tuple(n for n in range(1,12+1) if 12%n==0)', min: 1 },
      { a: R`**Nenne** die ersten fünf Vielfachen von $7$.`, l: R`$7$; $14$; $21$; $28$; $35$`, p: 'tuple(7*n for n in range(1,5+1))', min: .5 },
      { a: R`Ist $8$ ein Teiler von $56$?`, l: R`Ja, denn $56:8=7$.`, p: '56%8==0', min: .5 },
      { a: R`**Ergänze** mit „Teiler“ oder „Vielfaches“: $45$ ist ein … von $9$.`, l: 'Vielfaches', w: R`$45=5\cdot 9$`, p: "'Vielfaches'", min: .5 },
    ],
    [
      { a: R`Die Marken $A$, $B$ und $C$ zeigen die ersten drei Vielfachen einer Zahl. Wie heißt die Zahl?`, l: R`$6$`, w: R`$6$; $12$; $18$`, p: '6', min: 1,
        bild: { strahl: { von: 0, bis: 20, schritt: 5, teil: 5, marken: { A: 6, B: 12, C: 18 } } } },
      { a: R`Welche Zahl ist Teiler von jeder natürlichen Zahl?`, l: R`$1$`, w: R`Jede Zahl ist durch $1$ teilbar.`, min: .5 },
      { a: R`**Nenne** alle Teiler von $20$.`, l: R`$1$; $2$; $4$; $5$; $10$; $20$`, w: R`$1\cdot 20$, $2\cdot 10$, $4\cdot 5$`, p: 'tuple(n for n in range(1,20+1) if 20%n==0)', min: 1 },
      { a: R`Wie heißt das größte Vielfache von $8$, das kleiner als $50$ ist?`, l: R`$48$`, w: R`$6\cdot 8=48$`, p: 'max(n for n in range(1,50) if n%8==0)', min: 1 },
    ],
    [
      { a: R`Jonas nennt als Teiler von $18$: $1$, $2$, $3$, $9$ und $18$. Welcher Teiler fehlt?`, l: R`$6$`, w: R`$3\cdot 6=18$`, p: 'tuple(n for n in range(1,18+1) if 18%n==0 and n not in (1,2,3,9,18))', min: 1, afb: 2 },
      { a: R`Welche Zahl ist **kein** Vielfaches von $6$?`, wahl: [R`$42$`, R`$54$`, R`$56$`], l: R`C: $56$`, w: R`$54$ und $60$ sind Vielfache.`, p: 'tuple(n for n in (42,54,56) if n%6!=0)', min: 1 },
      { a: R`Wie viele Teiler hat die Zahl $9$?`, l: R`$3$ Teiler`, w: R`$1$; $3$; $9$`, p: 'len([n for n in range(1,9+1) if 9%n==0])', min: .5 },
      { a: R`$24$ Stühle sollen in gleich langen Reihen stehen. Geht das mit $5$ Stühlen je Reihe?`, l: R`Nein, $5$ ist kein Teiler von $24$.`, p: '24%5==0', min: 1 },
    ],
  ] },
  { id: 'regeln', name: 'Teilbarkeitsregeln', saetze: [
    [
      { a: R`Woran erkennst du, dass eine Zahl durch $5$ teilbar ist?`, l: R`Die letzte Ziffer ist $0$ oder $5$.`, min: .5 },
      { a: R`**Berechne** die Quersumme von $582$.`, l: R`$15$`, w: R`$5+8+2$`, p: '5+8+2', min: .5 },
      { a: R`Ist $582$ durch $3$ teilbar? **Begründe**.`, l: R`Ja, die Quersumme $15$ ist durch $3$ teilbar.`, p: '582%3==0', min: 1 },
      { a: R`Welche der Zahlen $36$, $45$, $71$, $90$ sind durch $2$ teilbar?`, l: R`$36$ und $90$`, w: 'gerade letzte Ziffer', p: 'tuple(n for n in (36,45,71,90) if n%2==0)', min: .5 },
    ],
    [
      { a: R`Wann ist eine Zahl durch $9$ teilbar?`, l: R`Wenn ihre Quersumme durch $9$ teilbar ist.`, min: .5 },
      { a: R`Ist $4716$ durch $9$ teilbar?`, l: R`Ja, die Quersumme ist $18$.`, p: '4716%9==0', min: 1 },
      { a: R`Ist $734$ durch $4$ teilbar?`, l: R`Nein, $34$ ist nicht durch $4$ teilbar.`, w: 'Die letzten zwei Ziffern entscheiden.', p: '734%4==0', min: 1 },
      { a: R`Mia sagt: „$23$ endet auf $3$, also ist sie durch $3$ teilbar.“ Stimmt das?`, l: R`Nein, die Quersumme $5$ ist nicht durch $3$ teilbar.`, p: '23%3==0', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche der Zahlen $15$, $30$, $52$, $80$ sind durch $10$ teilbar?`, l: R`$30$ und $80$`, w: R`letzte Ziffer $0$`, p: 'tuple(n for n in (15,30,52,80) if n%10==0)', min: .5 },
      { a: R`**Ergänze** in $4\square$ die Einerziffer so, dass die Zahl durch $9$ teilbar ist.`, l: R`$5$, also $45$`, w: R`$4+5=9$`, p: 'tuple(n for n in range(0,10) if (4*10+n)%9==0)', min: 1 },
      { a: R`Welche Regel hilft bei der Frage, ob $1316$ durch $4$ teilbar ist?`, wahl: [R`Quersumme durch $4$ teilbar`, R`letzte zwei Ziffern durch $4$ teilbar`, R`letzte Ziffer durch $4$ teilbar`], l: R`B: letzte zwei Ziffern durch $4$ teilbar`, w: R`$16$ ist durch $4$ teilbar.`, min: 1.5 },
      { a: R`Ist $207$ durch $3$ teilbar?`, l: R`Ja, die Quersumme ist $9$.`, p: '207%3==0', min: .5 },
    ],
    [
      { a: R`Durch welche der Zahlen $2$, $3$ und $5$ ist $60$ teilbar?`, l: R`durch $2$, $3$ und $5$`, p: 'tuple(n for n in (2,3,5) if 60%n==0)', min: 1 },
      { a: R`Wie heißt die kleinste dreistellige Zahl, die durch $5$ teilbar ist?`, l: R`$100$`, p: 'min(n for n in range(100,1000) if n%5==0)', min: .5 },
      { a: R`Ist jede Zahl, die durch $9$ teilbar ist, auch durch $3$ teilbar?`, l: R`Ja, denn $9=3\cdot 3$.`, p: 'all(n%3==0 for n in range(9,1000,9))', min: 1, afb: 2 },
      { a: R`**Berechne** die Quersumme von $3061$.`, l: R`$10$`, w: R`$3+0+6+1$`, p: '3+0+6+1', min: .5 },
    ],
  ] },
  { id: 'primzahlen', name: 'Primzahlen und Primfaktoren', saetze: [
    [
      { a: R`Wie viele Teiler hat eine Primzahl?`, l: R`genau $2$ Teiler: $1$ und sich selbst`, min: .5 },
      { a: R`**Nenne** alle Primzahlen bis $10$.`, l: R`$2$; $3$; $5$; $7$`, p: 'tuple(n for n in range(1,10+1) if isprime(n))', min: 1 },
      { a: R`Ist $27$ eine Primzahl?`, l: R`Nein, denn $27=3\cdot 9$.`, p: 'isprime(27)', min: .5 },
      { a: R`**Zerlege** $30$ in Primfaktoren.`, l: R`$30=2\cdot 3\cdot 5$`, p: "'2\\\\cdot 3\\\\cdot 5'", min: 1 },
    ],
    [
      { a: R`Der Baum zerlegt eine Zahl in Primfaktoren. Wie heißt die Zahl?`, l: R`$42$`, w: R`$6\cdot 7=2\cdot 3\cdot 7$`, p: '2*3*7', min: 1,
        bild: { baum: [['6', '', [['2', ''], ['3', '']]], ['7', '']] } },
      { a: R`Ist $1$ eine Primzahl?`, l: R`Nein, $1$ hat nur einen Teiler.`, p: 'isprime(1)', min: .5 },
      { a: R`**Schreibe** $2\cdot 2\cdot 2\cdot 5$ mit einer Potenz.`, l: R`$2^3\cdot 5$`, w: R`Die Zahl ist $40$.`, p: "'2^3\\\\cdot 5'", min: .5 },
      { a: R`Welche Zahl zwischen $20$ und $28$ ist eine Primzahl?`, l: R`$23$`, w: R`$21=3\cdot 7$, $25=5\cdot 5$, $27=3\cdot 9$`, p: 'tuple(n for n in range(20,28) if isprime(n))', min: 1 },
    ],
    [
      { a: R`Wie heißt die einzige gerade Primzahl?`, l: R`$2$`, w: R`Alle anderen geraden Zahlen haben auch $2$ als Teiler.`, p: 'tuple(n for n in range(2,100,2) if isprime(n))', min: .5 },
      { a: R`**Zerlege** $18$ in Primfaktoren.`, l: R`$18=2\cdot 3\cdot 3$`, w: R`$2\cdot 9$`, p: "'2\\\\cdot 3\\\\cdot 3'", min: 1 },
      { a: R`Emre schreibt als Primfaktorzerlegung: $24=4\cdot 6$. **Korrigiere**.`, l: R`$24=2\cdot 2\cdot 2\cdot 3$`, w: R`$4$ und $6$ sind keine Primzahlen.`, p: "'2\\\\cdot 2\\\\cdot 2\\\\cdot 3'", min: 1, afb: 2 },
      { a: R`Welche Zahl hat die Primfaktorzerlegung $2\cdot 5\cdot 7$?`, l: R`$70$`, w: R`$10\cdot 7$`, p: '2*5*7', min: .5 },
    ],
  ] },
  { id: 'gemeinsam', name: 'ggT und kgV', saetze: [
    [
      { a: R`Wie heißt das kleinste gemeinsame Vielfache von $4$ und $6$?`, l: R`$12$`, w: R`$4$; $8$; $12$ und $6$; $12$`, p: 'lcm(4,6)', min: 1 },
      { a: R`Welche Zahlen sind gemeinsame Teiler von $8$ und $12$?`, l: R`$1$; $2$; $4$`, p: 'tuple(n for n in range(1,8+1) if 8%n==0 and 12%n==0)', min: 1 },
      { a: R`Wofür steht die Abkürzung ggT?`, l: 'größter gemeinsamer Teiler', min: .5 },
      { a: R`**Bestimme** den größten gemeinsamen Teiler von $10$ und $15$.`, l: R`$5$`, p: 'gcd(10,15)', min: .5 },
    ],
    [
      { a: R`Welche Zahl ist der größte gemeinsame Teiler von $18$ und $24$?`, wahl: [R`$6$`, R`$3$`, R`$72$`], l: R`A: $6$`, w: R`$72$ ist das kgV.`, p: 'gcd(18,24)', min: 1 },
      { a: R`**Bestimme** das kleinste gemeinsame Vielfache von $3$ und $5$.`, l: R`$15$`, p: 'lcm(3,5)', min: .5 },
      { a: R`Bus A fährt alle $10 min$, Bus B alle $15 min$. Jetzt starten beide zusammen. Nach wie vielen Minuten wieder?`, l: R`nach $30 min$`, w: R`kgV von $10$ und $15$`, p: 'lcm(10,15)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`**Nenne** die ersten zwei gemeinsamen Vielfachen von $2$ und $5$.`, l: R`$10$ und $20$`, p: 'tuple(n for n in range(1,20+1) if n%2==0 and n%5==0)', min: .5 },
      { a: R`Lina sagt: „Das kgV von $6$ und $12$ ist $72$.“ **Korrigiere**.`, l: R`$12$`, w: R`$12$ ist schon ein Vielfaches von $6$.`, p: 'lcm(6,12)', min: 1, afb: 2 },
      { a: R`**Bestimme** den größten gemeinsamen Teiler von $7$ und $21$.`, l: R`$7$`, p: 'gcd(7,21)', min: .5 },
      { a: R`Zwei Bänder sind $12 cm$ und $20 cm$ lang. Sie werden ohne Rest in gleich lange Stücke geschnitten. Wie lang ist ein Stück höchstens?`, l: R`$4 cm$`, w: R`ggT von $12$ und $20$`, p: 'gcd(12,20)', min: 1.5 },
    ],
  ] },
] });

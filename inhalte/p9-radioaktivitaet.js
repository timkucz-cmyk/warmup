/* Physik 9 – Radioaktivität. Datenformat: README.md */
'use strict';
(() => {
const N = (a, z, x) => `^{${a}}_{${z}}\\mathrm{${x}}`;   // Nuklid
const zerfall = (y, ey, f, ny, T, mehr) => ({ graph: { x: [0, 8], y: [0, y], ey, f: [f], nx: T, ny, ...mehr } });

WARMUP.thema('p9-radioaktivitaet', { unterthemen: [
  { id: 'atombau', name: 'Atombau und Isotope', saetze: [
    [
      { a: R`Aus welchen Teilchen besteht ein Atomkern?`, l: 'aus Protonen und Neutronen', min: .5 },
      { a: `Wie viele Neutronen hat der Kern $${N(14, 6, 'C')}$?`, l: R`$8$ Neutronen`, w: R`$14-6=8$`, p: '14-6', min: .5 },
      { a: R`Was sind Isotope eines Elements?`, l: 'Atome mit gleich vielen Protonen, aber verschieden vielen Neutronen', min: 1 },
      { a: R`Ein neutrales Atom hat $11$ Protonen. Wie viele Elektronen hat es?`, l: R`$11$ Elektronen`, w: 'Neutral: gleich viele positive und negative Ladungen', p: '11', min: .5 },
    ],
    [
      { a: `Was geben die beiden Zahlen bei $${N(238, 92, 'U')}$ an?`, l: 'oben: Massenzahl (Nukleonen); unten: Kernladungszahl (Protonen)', min: 1 },
      { a: R`Welches Teilchen ist negativ geladen?`, wahl: ['Proton', 'Neutron', 'Elektron'], l: 'C: Elektron', min: .5 },
      { a: R`Ein Kern hat $26$ Protonen und $30$ Neutronen. **Gib** die Massenzahl **an**.`, l: R`$A=56$`, w: R`$26+30$`, p: '26+30', min: .5 },
      { a: `Sind $${N(12, 6, 'C')}$ und $${N(14, 7, 'N')}$ Isotope desselben Elements? **Begründe**.`, l: 'Nein, sie haben verschieden viele Protonen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wo befindet sich fast die ganze Masse eines Atoms?`, l: 'im Atomkern', min: .5 },
      { a: R`Rutherford schoss Alpha-Teilchen auf eine Goldfolie. Die meisten flogen geradeaus hindurch. Was folgt daraus?`, l: 'Das Atom ist fast leer, der Kern ist sehr klein.', min: 1, afb: 2 },
      { a: `**Vergleiche** $${N(1, 1, 'H')}$ und $${N(3, 1, 'H')}$. Worin unterscheiden sich die Kerne?`, l: R`$^{3}_{1}\mathrm{H}$ hat zwei Neutronen mehr.`, min: 1 },
      { a: R`Was hält Protonen und Neutronen im Kern zusammen?`, l: 'die Kernkraft (starke Wechselwirkung)', min: .5 },
    ],
  ] },
  { id: 'strahlung', name: 'Strahlungsarten, Abschirmung', saetze: [
    [
      { a: R`**Nenne** die drei Arten radioaktiver Strahlung.`, l: 'Alpha-, Beta- und Gammastrahlung', min: .5 },
      { a: R`Woraus besteht Alphastrahlung?`, l: 'aus Heliumkernen: 2 Protonen und 2 Neutronen', min: .5 },
      { a: R`Welche Strahlungsart wird schon durch ein Blatt Papier abgeschirmt?`, l: 'Alphastrahlung', min: .5 },
      { a: R`Eine Strahlung geht durch Papier, aber nicht durch $5 mm$ Aluminium. Welche Art ist das?`, l: 'Betastrahlung', min: 1, afb: 2 },
    ],
    [
      { a: R`**Ordne** zu, was gerade abschirmt: Alpha, Beta, Gamma; dickes Blei, Papier, einige Millimeter Aluminium.`, l: 'Alpha: Papier; Beta: Aluminium; Gamma: dickes Blei', min: 1 },
      { a: R`Woraus besteht Betastrahlung ($\beta^-$)?`, l: 'aus schnellen Elektronen aus dem Atomkern', min: .5 },
      { a: R`Welche Strahlung wird im Magnetfeld nicht abgelenkt?`, l: 'Gammastrahlung', w: 'Sie trägt keine Ladung.', min: .5 },
      { a: R`Alphastrahlung kommt nicht durch die Haut. Warum ist es trotzdem gefährlich, einen Alphastrahler einzuatmen?`, l: 'Im Körper trifft sie direkt auf Zellen und schädigt sie stark.', min: 1, afb: 2 },
    ],
    [
      { a: R`Warum heißt die Strahlung radioaktiver Stoffe ionisierend?`, l: 'Sie kann Elektronen aus Atomen herausschlagen.', min: 1 },
      { a: R`**Nenne** drei Regeln, um sich vor Strahlung zu schützen.`, l: 'Abstand halten, abschirmen, Aufenthaltszeit kurz halten', min: 1 },
      { a: R`Was ist Gammastrahlung?`, l: 'energiereiche elektromagnetische Strahlung', min: .5 },
      { a: R`Mit Gammastrahlung werden Gewürze bestrahlt. Werden sie dadurch radioaktiv?`, l: 'Nein, die Strahlung tötet Keime, macht aber nicht radioaktiv.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'zerfall', name: 'Zerfallsgleichungen', saetze: [
    [
      { a: R`Wie ändern sich Massenzahl und Kernladungszahl beim Alphazerfall?`, l: R`Massenzahl um $4$ kleiner, Kernladungszahl um $2$ kleiner`, min: .5 },
      { a: `$${N(226, 88, 'Ra')}$ ist ein Alphastrahler. **Gib** Massenzahl und Kernladungszahl des neuen Kerns **an**.`, l: R`Massenzahl $222$, Kernladungszahl $86$`, w: 'Es entsteht Radon (Rn).', p: '(226-4, 88-2)', min: 1 },
      { a: R`Was geschieht im Kern beim Betazerfall ($\beta^-$)?`, l: 'Ein Neutron wird zu einem Proton und einem Elektron.', w: 'dazu ein Antineutrino', min: 1 },
      { a: R`Ändert sich beim Aussenden von Gammastrahlung das Element?`, l: 'Nein, der Kern gibt nur Energie ab.', min: .5 },
    ],
    [
      { a: `$${N(14, 6, 'C')}$ ist ein Betastrahler ($\\beta^-$). **Gib** Massenzahl und Kernladungszahl des neuen Kerns **an**.`, l: R`Massenzahl $14$, Kernladungszahl $7$`, w: 'Es entsteht Stickstoff (N).', p: '(14, 6+1)', min: 1 },
      { a: R`Wie ändert sich die Kernladungszahl beim $\beta^-$-Zerfall?`, l: R`Sie wird um $1$ größer.`, min: .5 },
      { a: `**Ergänze** Massenzahl und Kernladungszahl von X: $${N(210, 84, 'Po')}\\rightarrow \\mathrm{X}+${N(4, 2, 'He')}$`, l: R`Massenzahl $206$, Kernladungszahl $82$`, w: 'X ist Blei (Pb).', p: '(210-4, 84-2)', min: 1 },
      { a: `Aus $${N(60, 27, 'Co')}$ entsteht $${N(60, 28, 'Ni')}$. Welcher Zerfall ist das? **Begründe**.`, l: R`$\beta^-$: Massenzahl gleich, Kernladungszahl um $1$ größer`, min: 1, afb: 2 },
    ],
    [
      { a: `Welche Strahlung ist das? $${N(238, 92, 'U')}\\rightarrow ${N(234, 90, 'Th')}+${N(4, 2, 'He')}$`, l: 'Alphastrahlung', min: .5 },
      { a: R`Welche zwei Zahlen müssen auf beiden Seiten einer Zerfallsgleichung in der Summe gleich sein?`, l: 'Massenzahl und Kernladungszahl', min: .5 },
      { a: R`Ein Kern macht nacheinander einen Alphazerfall und zwei $\beta^-$-Zerfälle. Um wie viel ändert sich die Kernladungszahl insgesamt?`, l: R`um $0$, es ist wieder dasselbe Element`, w: R`$-2+1+1=0$`, p: '-2+2*1', min: 1.5, afb: 2 },
      { a: R`Kann man vorhersagen, wann ein bestimmter Atomkern zerfällt?`, l: 'Nein, der Zerfall eines einzelnen Kerns ist zufällig.', min: 1 },
    ],
  ] },
  { id: 'nachweis', name: 'Zählrohr und Nullrate', saetze: [
    [
      { a: R`Mit welchem Gerät zählt man radioaktive Strahlung?`, l: 'mit dem Geiger-Müller-Zählrohr', min: .5 },
      { a: R`Was ist die Nullrate?`, l: 'die Zählrate ohne Präparat, verursacht durch die Umgebung', min: .5 },
      { a: R`Ein Zählrohr misst mit Präparat $320$ Impulse pro Minute, ohne Präparat $20$. **Gib** die Zählrate des Präparats **an**.`, l: R`$300$ Impulse pro Minute`, w: R`$320-20$`, p: '320-20', min: 1 },
      { a: R`Ohne Präparat knackt das Zählrohr trotzdem. **Nenne** zwei Ursachen.`, l: 'z. B. Gestein, Radon in der Luft, kosmische Strahlung', min: 1 },
    ],
    [
      { a: R`Welche Einheit hat die Aktivität, und was gibt sie an?`, l: 'Becquerel (Bq): Zerfälle pro Sekunde', min: .5 },
      { a: R`In einem Präparat zerfallen in $10 s$ insgesamt $5000$ Kerne. **Berechne** die Aktivität.`, l: R`$500 Bq$`, w: R`$5000:10 s$`, p: '5000/(10*s)', min: 1 },
      { a: R`Ein Zählrohr zählt in $5$ Minuten $100$ Impulse Nullrate. **Gib** die Nullrate pro Minute **an**.`, l: R`$20$ Impulse pro Minute`, p: '100/5', min: .5 },
      { a: R`Zwei Messungen am selben Präparat ergeben $98$ und $105$ Impulse. Ist das Zählrohr defekt?`, l: 'Nein, der Zerfall ist zufällig, die Werte schwanken.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was passiert im Zählrohr, wenn Strahlung eindringt?`, l: 'Sie ionisiert das Gas, es fließt kurz ein Strom.', min: 1 },
      { a: R`**Bestimme** die Zählrate des Präparats bei $2 cm$ Abstand ohne die Nullrate.`, l: R`$180$ Impulse pro Minute`, w: R`$200-20$`, p: '200-20', min: 1,
        bild: { tabelle: [['Messung', 'ohne Präparat', R`$2 cm$`, R`$4 cm$`], ['Impulse pro min', '20', '200', '65']] } },
      { a: R`Wie ändert sich die Zählrate, wenn man das Zählrohr vom Präparat entfernt?`, l: 'Sie nimmt ab.', min: .5 },
      { a: R`Welche Einheit gibt die biologische Wirkung von Strahlung an?`, wahl: ['Sievert', 'Becquerel', 'Volt'], l: 'A: Sievert', min: .5 },
    ],
  ] },
  { id: 'halbwertszeit', name: 'Halbwertszeit', saetze: [
    [
      { a: R`Was gibt die Halbwertszeit an?`, l: 'die Zeit, in der die Hälfte der Kerne zerfällt', min: .5 },
      { a: R`Von $800$ Kernen zerfällt die Hälfte in $5$ Tagen. Wie viele sind nach $10$ Tagen im Mittel noch da?`, l: R`$200$ Kerne`, w: R`$800\rightarrow 400\rightarrow 200$`, p: '800/2**(10/5)', min: 1 },
      { a: R`Welcher Anteil der Kerne ist nach drei Halbwertszeiten noch da?`, l: R`$\frac{1}{8}$`, w: R`$\frac{1}{2}\cdot \frac{1}{2}\cdot \frac{1}{2}$`, p: 'B(1,2)**3', min: 1 },
      { a: R`Ben sagt: „Nach zwei Halbwertszeiten ist alles zerfallen.“ **Korrigiere**.`, l: 'Es ist noch ein Viertel der Kerne da.', w: R`$\frac{1}{2}\cdot \frac{1}{2}=\frac{1}{4}$`, min: 1, afb: 2 },
    ],
    [
      { a: R`**Lies** die Halbwertszeit aus dem Diagramm **ab**.`, l: R`$2$ Tage`, w: R`von $80$ auf $40$ Kerne`, p: '2', min: 1, bild: zerfall(80, 20, (x) => 80 * .5 ** (x / 2), 'Kerne', '$t$ in Tagen') },
      { a: R`Eine Probe hat die Aktivität $400 Bq$. **Gib** die Aktivität nach einer Halbwertszeit **an**.`, l: R`$200 Bq$`, p: '400*Bq/2', min: .5 },
      { a: R`Kann man die Halbwertszeit durch Erhitzen verkürzen?`, l: 'Nein, sie hängt nur vom Nuklid ab.', min: .5 },
      { a: R`Die Aktivität sinkt in $24$ Stunden von $160 Bq$ auf $20 Bq$. **Bestimme** die Halbwertszeit.`, l: R`$8$ Stunden`, w: R`$160\rightarrow 80\rightarrow 40\rightarrow 20$: drei Halbwertszeiten`, p: '24/log(160/20,2)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Von einem Stoff sind noch $25 %$ der Kerne da. Wie viele Halbwertszeiten sind vergangen?`, l: 'zwei', w: R`$100 %\rightarrow 50 %\rightarrow 25 %$`, min: 1 },
      { a: R`C-14 hat die Halbwertszeit von etwa $5700$ Jahren. Wie alt ist ein Knochen mit einem Viertel des ursprünglichen Anteils?`, l: R`etwa $11400$ Jahre`, w: R`$2\cdot 5700$`, p: '2*5700', min: 1, afb: 2 },
      { a: R`Welcher Stoff strahlt bei gleicher Zahl von Kernen stärker: einer mit kurzer oder mit langer Halbwertszeit?`, l: 'der mit kurzer Halbwertszeit', w: 'Es zerfallen mehr Kerne pro Sekunde.', min: 1 },
      { a: R`Warum muss radioaktiver Abfall aus Kernkraftwerken sehr lange sicher lagern?`, l: 'Einige Stoffe darin haben sehr lange Halbwertszeiten.', min: .5 },
    ],
  ] },
] });
})();

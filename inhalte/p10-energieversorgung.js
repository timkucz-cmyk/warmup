/* Physik 10 – Kernphysik und Energieversorgung. Datenformat: README.md */
'use strict';
(() => {
// Kasten mit zugeführter, nutzbarer und nicht nutzbarer Energie
const fluss = (zu, nutz, rest) => ({ punkte: { A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2], X: [-3, 1], Y: [0, 1], U: [3, 1], V: [6, 1], M: [1.5, 0], N: [1.5, -2] },
  linien: ['AB', 'BC', 'CD', 'DA'], pfeile: ['XY', 'UV', 'MN'], breit: 9, texte: { 'XY<': zu, 'UV<': nutz, 'MN<': rest } });

WARMUP.thema('p10-energieversorgung', { hinweis: 'gerundete Beispielwerte', unterthemen: [
  { id: 'spaltung', name: 'Kernspaltung, Kettenreaktion', saetze: [
    [
      { a: R`Was passiert bei der Kernspaltung von Uran-235? **Beschreibe** in einem Satz.`, l: 'Ein Neutron trifft den Kern, er zerfällt in zwei mittelschwere Kerne.', w: 'Dabei werden 2 bis 3 Neutronen und Energie frei.', min: 1 },
      { a: R`Welche Teilchen halten die Kettenreaktion in Gang?`, l: 'die bei der Spaltung freigesetzten Neutronen', min: .5 },
      { a: R`Bei jeder Spaltung lösen $2$ Neutronen je eine neue Spaltung aus. Wie viele Spaltungen gibt es in der 5. Generation, wenn die 1. aus einer besteht?`, l: R`$16$`, w: R`$1, 2, 4, 8, 16$`, p: '2**(5-1)', min: 1 },
      { a: R`Was unterscheidet eine kontrollierte von einer unkontrollierten Kettenreaktion?`, l: 'Kontrolliert löst im Mittel genau ein Neutron je Spaltung eine neue aus.', min: 1, afb: 2 },
    ],
    [
      { a: R`Uran-235 fängt ein Neutron ein und spaltet sich in Barium-144, Krypton-89 und Neutronen. Wie viele Neutronen werden frei?`, l: R`$3$`, w: R`$235+1-144-89$`, p: '235+1-144-89', min: 1.5, afb: 2 },
      { a: R`Wie viele Protonen und Neutronen hat ein Kern von Uran-235 (Ordnungszahl $92$)?`, l: R`$92$ Protonen und $143$ Neutronen`, p: '(92,235-92)', min: 1 },
      { a: R`Welches Uranisotop wird im Kernkraftwerk vor allem gespalten?`, l: 'Uran-235', min: .5 },
      { a: R`In welcher Form tritt die Energie bei der Kernspaltung zunächst vor allem auf?`, l: 'als kinetische Energie der Spaltprodukte', min: .5 },
    ],
    [
      { a: R`Uran (Ordnungszahl $92$) wird in Barium (Ordnungszahl $56$) und einen zweiten Kern gespalten. Welche Ordnungszahl hat dieser?`, l: R`$36$ (Krypton)`, w: R`$92-56$`, p: '92-56', min: 1 },
      { a: R`Warum heißt der Vorgang „Kettenreaktion“?`, l: 'Freie Neutronen lösen immer wieder neue Spaltungen aus.', min: .5 },
      { a: R`Was versteht man unter der kritischen Masse?`, l: 'die kleinste Masse, bei der sich die Kettenreaktion selbst erhält', min: .5 },
      { a: R`Warum kommt in einem sehr kleinen Stück Uran-235 keine Kettenreaktion zustande?`, l: 'Zu viele Neutronen verlassen das Stück, ohne einen Kern zu treffen.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'kkw', name: 'Kernkraftwerk', saetze: [
    [
      { a: R`Welche Aufgabe haben die Steuerstäbe im Reaktor?`, l: 'Sie fangen Neutronen ein und regeln so die Kettenreaktion.', min: .5 },
      { a: R`Welche Aufgabe hat der Moderator?`, l: 'Er bremst schnelle Neutronen ab.', w: 'Langsame Neutronen spalten Uran-235 viel eher.', min: .5 },
      { a: R`**Ergänze** die Energiekette im Kernkraftwerk: Kernenergie → thermische Energie → … → …`, l: '… kinetische Energie → elektrische Energie', min: 1 },
      { a: R`Die Steuerstäbe werden ganz in den Reaktor eingefahren. Was passiert mit der Kettenreaktion?`, l: 'Sie kommt zum Erliegen, der Reaktor schaltet ab.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welchen Vorteil hat ein Druckwasserreaktor mit zwei getrennten Wasserkreisläufen?`, l: 'Das radioaktive Wasser gelangt nicht in die Turbine.', min: 1, afb: 2 },
      { a: R`Welche Teile haben Kern- und Kohlekraftwerk gemeinsam? **Nenne** zwei.`, l: 'z. B. Turbine, Generator, Kondensator, Kühlturm', min: .5 },
      { a: R`Entsteht im Betrieb eines Kernkraftwerks bei der Kernspaltung $\text{CO}_2$?`, l: 'Nein, es wird nichts verbrannt.', min: .5 },
      { a: R`Warum müssen abgebrannte Brennelemente nach dem Abschalten weiter gekühlt werden?`, l: 'Die Spaltprodukte zerfallen weiter und geben dabei Energie ab.', min: 1 },
    ],
    [
      { a: R`Welches Problem bleibt beim Betrieb von Kernkraftwerken über Jahrtausende bestehen?`, l: 'die sichere Endlagerung der radioaktiven Abfälle', min: .5 },
      { a: R`Ein Kernkraftwerk gibt $1,2 GW$ elektrische Leistung ab, der Wirkungsgrad ist $30 %$. **Berechne** die thermische Leistung des Reaktors.`, l: R`$4 GW$`, w: R`$1,2 GW:0,3$`, p: '1.2*GW/(30*Prozent)', min: 1.5, afb: 2 },
      { a: R`**Wandle** $1,2 GW$ in Megawatt **um**.`, l: R`$1200 MW$`, p: '1.2*GW', min: .5 },
      { a: R`**Nenne** einen Vorteil eines Kernkraftwerks gegenüber einem Kohlekraftwerk.`, l: R`z. B. kaum $\text{CO}_2$ im Betrieb, sehr wenig Brennstoff nötig`, min: .5 },
    ],
  ] },
  { id: 'strahlung', name: 'Biologische Strahlenwirkung', saetze: [
    [
      { a: R`Was bedeutet „ionisierende Strahlung“?`, l: 'Strahlung, die Elektronen aus Atomen oder Molekülen lösen kann', min: .5 },
      { a: R`In welcher Einheit wird die Äquivalentdosis angegeben?`, l: 'in Sievert (Sv)', min: .5 },
      { a: R`**Nenne** die drei A-Regeln zum Schutz vor Strahlung.`, l: 'Abstand halten, Abschirmen, Aufenthaltsdauer begrenzen', w: 'oft ergänzt: Aktivität klein halten, Aufnahme vermeiden', min: 1 },
      { a: R`Warum ist Alphastrahlung außerhalb des Körpers wenig gefährlich, im Körper aber sehr?`, l: 'Die Haut hält sie auf, im Körper trifft sie lebende Zellen direkt.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Schäden kann Strahlung in Zellen auslösen? **Nenne** zwei Folgen.`, l: 'z. B. Veränderung der Erbsubstanz (DNA), Zelltod, Krebs', min: .5 },
      { a: R`**Wandle** $0,002 Sv$ in Millisievert **um**.`, l: R`$2 mSv$`, p: '0.002*Sv', min: .5 },
      { a: R`Die natürliche Strahlenbelastung beträgt etwa $2 mSv$ pro Jahr. Welche Dosis sammelt sich in $15$ Jahren an?`, l: R`etwa $30 mSv$`, p: '2*mSv*15', min: .5 },
      { a: R`**Nenne** zwei natürliche Quellen der Strahlenbelastung.`, l: 'z. B. Radon in der Luft, Gestein, kosmische Strahlung', min: 1 },
    ],
    [
      { a: R`Für wen ist die gleiche Strahlendosis besonders riskant, und warum?`, l: 'für Ungeborene und Kinder, weil sich ihre Zellen oft teilen', min: 1 },
      { a: R`An einem Punkt misst man $8 µSv$ pro Stunde. Wie hoch ist die Dosis nach $30 min$?`, l: R`$4 µSv$`, w: 'halbe Zeit, halbe Dosis', p: '8*uSv*30/60', min: .5 },
      { a: R`Der Abstand zu einer kleinen Strahlenquelle wird verdoppelt. Auf welchen Bruchteil sinkt die Dosis pro Zeit?`, l: R`auf $\frac{1}{4}$`, w: 'Die Strahlung verteilt sich auf die vierfache Fläche.', p: '(1/2)**2', min: 1, afb: 2 },
      { a: R`Wozu nutzt man ionisierende Strahlung in der Medizin? **Nenne** ein Beispiel.`, l: 'z. B. Röntgen, CT, Strahlentherapie gegen Krebs', min: .5 },
    ],
  ] },
  { id: 'kraftwerke', name: 'Kraftwerke, Wirkungsgrad', saetze: [
    [
      { a: R`**Bestimme** den Wirkungsgrad des Kraftwerks.`, l: R`$40 %$`, w: R`$\frac{400}{1000}$`, p: '400*MW/(1000*MW)', min: 1, bild: fluss('1000 MW', '400 MW', '600 MW') },
      { a: R`Wozu dient der Generator im Kraftwerk?`, l: 'Er wandelt kinetische in elektrische Energie um.', min: .5 },
      { a: R`**Ergänze** die Energiekette im Kohlekraftwerk: chemische Energie → … → … → elektrische Energie`, l: '… thermische Energie → kinetische Energie …', min: 1 },
      { a: R`Wie kann man die Abwärme eines Kraftwerks nutzen, statt sie an die Umwelt abzugeben?`, l: 'zum Heizen über Fernwärme (Kraft-Wärme-Kopplung)', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Kohlekraftwerk hat den Wirkungsgrad $40 %$ und gibt $800 MW$ elektrisch ab. **Berechne** die zugeführte Leistung.`, l: R`$2000 MW$`, w: R`$800 MW:0,4$`, p: '800*MW/(40*Prozent)', min: 1 },
      { a: R`**Nenne** drei fossile Energieträger.`, l: 'z. B. Steinkohle, Braunkohle, Erdöl, Erdgas', min: .5 },
      { a: R`Wohin geht die nicht nutzbare Energie eines Dampfkraftwerks vor allem?`, l: 'als thermische Energie ins Kühlwasser und in die Luft', min: .5 },
      { a: R`Elif sagt: „Bei $40 %$ Wirkungsgrad gehen $60 %$ der Energie verloren, sie sind dann weg.“ **Korrigiere**.`, l: 'Sie werden in thermische Energie umgewandelt, nicht vernichtet.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Kraftwerk hat den höchsten Wirkungsgrad?`, l: R`das Wasserkraftwerk mit $90 %$`, w: R`Gas: $60 %$, Kohle: $40 %$`, p: 'max(60/100,40/100,90/100)', min: 1, bild: { tabelle: [['Kraftwerk', 'Gas', 'Kohle', 'Wasser'], ['zugeführt in MJ', '100', '100', '100'], ['elektrisch in MJ', '60', '40', '90']] } },
      { a: R`Ein Kraftwerk mit $500 MW$ läuft $10 h$. Wie viel elektrische Energie liefert es?`, l: R`$5000 MWh=5 GWh$`, w: R`$E=P\cdot t$`, p: '500*MW*10*h', min: 1 },
      { a: R`Was treibt in einem Dampfkraftwerk die Turbine an?`, l: 'heißer Wasserdampf unter hohem Druck', min: .5 },
      { a: R`Welche zwei Teile braucht ein Windrad **nicht**: Rotor, Kessel, Generator, Kondensator?`, l: 'Kessel und Kondensator', w: 'Es wird kein Dampf erzeugt.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'zellen', name: 'Solar- und Brennstoffzelle', saetze: [
    [
      { a: R`Welche Energieumwandlung findet in einer Solarzelle statt?`, l: 'Strahlungsenergie → elektrische Energie', min: .5 },
      { a: R`Auf ein Solarmodul treffen $1000 W$, es gibt $200 W$ elektrisch ab. **Berechne** den Wirkungsgrad.`, l: R`$20 %$`, p: '200*W/(1000*W)', min: .5 },
      { a: R`Was ist der Unterschied zwischen einem Solarmodul und einem Sonnenkollektor?`, l: 'Das Modul liefert elektrische Energie, der Kollektor erwärmt Wasser.', min: 1 },
      { a: R`Warum liefert eine Solaranlage im Winter weniger Energie? **Nenne** zwei Gründe.`, l: 'Die Sonne steht flacher und scheint kürzer, oft ist es bewölkt.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Stoffe werden einer Wasserstoff-Brennstoffzelle zugeführt, was entsteht?`, l: 'Wasserstoff und Sauerstoff, es entsteht Wasser', min: .5 },
      { a: R`Welche Energieumwandlung findet in einer Brennstoffzelle statt?`, l: 'chemische Energie → elektrische Energie (und thermische Energie)', min: .5 },
      { a: R`Wie heißt der Vorgang, bei dem man Wasser mit elektrischer Energie in Wasserstoff und Sauerstoff zerlegt?`, l: 'Elektrolyse', min: .5 },
      { a: R`Wann ist der Betrieb einer Brennstoffzelle insgesamt klimaneutral?`, l: 'wenn der Wasserstoff mit erneuerbarer Energie hergestellt wurde', min: 1, afb: 2 },
    ],
    [
      { a: R`Ein Solarmodul mit $400 W$ arbeitet $5 h$ mit voller Leistung. **Berechne** die Energie in Kilowattstunden.`, l: R`$2 kWh$`, w: R`$2000 Wh$`, p: '400*W*5*h', min: 1 },
      { a: R`Mit $100 kWh$ wird Wasserstoff erzeugt (Wirkungsgrad $70 %$), eine Brennstoffzelle nutzt ihn (Wirkungsgrad $50 %$). Wie viel elektrische Energie erhält man?`, l: R`$35 kWh$`, w: R`$100 kWh\cdot 0,7\cdot 0,5$`, p: '100*kWh*70*Prozent*50*Prozent', min: 1.5, afb: 2 },
      { a: R`Aus welchem Halbleiter bestehen die meisten Solarzellen?`, l: 'aus Silicium', min: .5 },
      { a: R`Was ist der Unterschied zwischen Akku und Brennstoffzelle?`, l: 'Der Akku speichert Energie, der Brennstoffzelle führt man Brennstoff zu.', min: 1 },
    ],
  ] },
  { id: 'erneuerbar', name: 'Erneuerbare und Speicher', saetze: [
    [
      { a: R`**Nenne** vier erneuerbare Energiequellen.`, l: 'z. B. Sonne, Wind, Wasser, Biomasse, Erdwärme', min: .5 },
      { a: R`Was bedeutet „erneuerbar“?`, l: 'Die Quelle erneuert sich von selbst oder ist praktisch unerschöpflich.', min: .5 },
      { a: R`Warum braucht ein Stromnetz mit viel Wind- und Solarenergie Speicher?`, l: 'Wind und Sonne schwanken, Angebot und Bedarf passen nicht immer zusammen.', min: 1 },
      { a: R`Ein Windrad mit $3 MW$ liefert in einem Jahr so viel Energie wie in $2000 h$ mit voller Leistung. **Berechne** die Energie.`, l: R`$6000 MWh=6 GWh$`, p: '3*MW*2000*h', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie speichert ein Pumpspeicherkraftwerk Energie?`, l: 'Es pumpt Wasser hoch, gespeichert wird Höhenenergie.', min: .5 },
      { a: R`In ein Pumpspeicherkraftwerk werden $500 MWh$ gesteckt, $400 MWh$ erhält man zurück. **Berechne** den Wirkungsgrad.`, l: R`$80 %$`, w: R`$\frac{400}{500}$`, p: '400/500', min: 1 },
      { a: R`Welche Energieform wird in einem Akku gespeichert?`, l: 'chemische Energie', min: .5 },
      { a: R`Bei doppelter Windgeschwindigkeit steigt die Leistung eines Windrads auf das Achtfache. Auf das Wievielfache steigt sie bei dreifacher Geschwindigkeit?`, l: R`auf das $27$-Fache`, w: R`Leistung proportional zu $v^3$`, p: '3**3', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Quelle liefert am meisten Energie? **Lies** den Wert **ab**.`, l: R`Wind, $140 TWh$`, w: 'gerundetes Beispiel', p: '140*TWh', min: .5, bild: { saeulen: { werte: { Wind: 140, Sonne: 60, Biomasse: 40, Wasser: 20 }, schritt: 20, ny: 'Energie in TWh' } } },
      { a: R`Welcher Speicher braucht einen Höhenunterschied im Gelände, Pumpspeicher oder Akku?`, l: 'der Pumpspeicher', w: 'Er speichert Höhenenergie.', min: .5 },
      { a: R`Welche erneuerbare Quelle liefert auch bei Windstille und in der Nacht zuverlässig Energie?`, wahl: ['Biomasse', 'Fotovoltaik', 'Windkraft'], l: 'A: Biomasse', w: 'Biogas lässt sich lagern.', min: 1 },
      { a: R`Woher stammt die Energie des Windes letztlich?`, l: 'von der Sonne', w: 'Sie erwärmt die Luft ungleichmäßig.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

/* Physik Q1 – Magnetisches Feld (Handregeln: linke Hand, Elektronen). Datenformat: README.md */
'use strict';
(() => {
// Magnetfeld senkrecht zur Zeichenebene: Kreuze (hinein) oder Punkte (heraus), dazu ein Pfeil (v oder Elektronen im Leiter) und ein Teilchenname
const feld = (hinein, von, nach, text, name) => {
  const punkte = { E: von, F: nach }, linien = []; let dots = name ? 'E' : '';
  const z = [...'abcdefghijklmnopqrstuvwxyzGHIJKLMNOPQRSTUVWXYZΓΔΘΛ'], d = .16;
  for (const y of [0, 1.5, 3]) for (const x of [0, 1.5, 3, 4.5]) {
    if (hinein) { const [p, q, r, s] = z.splice(0, 4); Object.assign(punkte, { [p]: [x - d, y - d], [q]: [x + d, y + d], [r]: [x - d, y + d], [s]: [x + d, y - d] }); linien.push(p + q, r + s); }
    else { const p = z.shift(); punkte[p] = [x, y]; dots += p; }
  }
  return { punkte, linien, dots, pfeile: ['EF'], texte: { EF: text }, namen: name ? { E: name } : {} };
};
// Leiterstreifen um den Pfeil (Hall-Effekt)
const streifen = (b) => ({ ...b, punkte: { ...b.punkte, A: [-.6, -.6], B: [5.1, -.6], C: [-.6, 2.2], D: [5.1, 2.2] }, linien: [...b.linien, 'AB', 'CD'] });
const RE = [[.75, .75], [3.75, .75]], HO = [[2.25, .2], [2.25, 1.4]];   // Pfeil nach rechts, nach oben

WARMUP.thema('pq1-magnetfeld', { unterthemen: [
  { id: 'feldlinien', name: 'Feldlinien, Leiter und Spule', saetze: [
    [
      { a: R`Welche Form haben die Magnetfeldlinien um einen langen, geraden, stromdurchflossenen Leiter?`, l: 'konzentrische Kreise um den Leiter', min: .5 },
      { a: R`Was zeigen Daumen und gekrümmte Finger bei der Linke-Faust-Regel für einen geraden Leiter an?`, l: 'Daumen: Bewegung der Elektronen, Finger: Richtung der Feldlinien', min: .5 },
      { a: R`Im Leiter $M$ bewegen sich die Elektronen in die Zeichenebene hinein. In welche Richtung zeigt das Magnetfeld im Punkt $P$?`, l: 'nach oben', w: 'linke Faust, Daumen hinein: Feld gegen den Uhrzeigersinn', min: 1.5, afb: 2,
        bild: { punkte: { M: [0, 0], P: [2, 0] }, kreise: [['M', 1], ['M', 2]], dots: 'MP', namen: { M: '$M$', P: '$P$' } } },
      { a: R`Wie verlaufen die Feldlinien eines Stabmagneten außerhalb und innerhalb des Magneten?`, l: 'außen vom Nord- zum Südpol, innen vom Süd- zum Nordpol', min: 1 },
    ],
    [
      { a: R`Wie ist das Magnetfeld im Inneren einer langen, stromdurchflossenen Spule beschaffen?`, l: 'nahezu homogen, parallel zur Spulenachse', min: .5 },
      { a: R`Können sich magnetische Feldlinien schneiden?`, l: 'Nein, in jedem Punkt hat das Feld nur eine Richtung.', min: 1 },
      { a: R`Woran erkennt man in einem Feldlinienbild, wo das Magnetfeld stark ist?`, l: 'Dort liegen die Feldlinien dicht.', min: .5 },
      { a: R`Die Stromrichtung in einer Spule wird umgekehrt, die Stromstärke bleibt gleich. Was passiert mit dem Magnetfeld?`, l: 'Die Richtung kehrt sich um, die Stärke bleibt gleich.', min: 1 },
    ],
    [
      { a: R`Welche Entdeckung machte Oersted mit einer Kompassnadel neben einem Draht?`, l: 'Elektrischer Strom erzeugt ein Magnetfeld.', min: .5 },
      { a: R`Ein Leiter verläuft senkrecht, die Elektronen bewegen sich darin nach unten. Zeigt das Magnetfeld rechts vom Leiter in die Zeichenebene hinein oder heraus?`, l: 'hinein', w: 'linke Faust, Daumen nach unten', min: 1 },
      { a: R`Wodurch unterscheiden sich magnetische Feldlinien von denen eines elektrostatischen Feldes?`, l: 'Sie sind geschlossen, haben also keinen Anfang und kein Ende.', w: 'Es gibt keine einzelnen magnetischen Pole.', min: 1 },
      { a: R`Zwei parallele Leiter werden in gleicher Richtung vom Strom durchflossen. Ziehen sie sich an oder stoßen sie sich ab?`, l: 'Sie ziehen sich an.', w: 'Leiter 2 liegt im Magnetfeld von Leiter 1.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'flussdichte', name: 'Magnetische Flussdichte', saetze: [
    [
      { a: R`Wie ist die magnetische Flussdichte $B$ über die Kraft auf einen Leiter (senkrecht zum Feld) definiert?`, l: R`$B=\frac{F}{I\cdot l}$`, min: .5 },
      { a: R`Auf ein $5 cm$ langes Leiterstück wirkt bei $2 A$ eine Kraft von $0,01 N$ (Leiter senkrecht zum Feld). **Berechnen Sie** $B$.`, l: R`$B=0,1 T$`, w: R`$\frac{0,01 N}{2 A\cdot 0,05 m}$`, p: '0.01*N/(2*A*5*cm)', min: 1.5 },
      { a: R`**Nennen Sie** die Einheit der magnetischen Flussdichte mit Namen und Zeichen.`, l: 'Tesla, T', min: .5 },
      { a: R`Ein stromdurchflossener Leiter liegt parallel zu den Feldlinien. Wie groß ist die magnetische Kraft auf ihn?`, l: R`$F=0$`, min: .5 },
    ],
    [
      { a: R`**Drücken Sie** $1 T$ durch die Einheiten Newton, Ampere und Meter **aus**.`, l: R`$1 T=\frac{1 N}{1 A\cdot 1 m}$`, p: '1*T', min: .5 },
      { a: R`Ein $0,2 m$ langer Leiter ($I=3 A$) liegt senkrecht zu einem Feld mit $B=0,5 T$. **Berechnen Sie** die Kraft.`, l: R`$F=0,3 N$`, w: R`$F=B\cdot I\cdot l$`, p: '0.5*T*3*A*0.2*m', min: 1 },
      { a: R`Das Magnetfeld zeigt in die Zeichenebene hinein. Die Elektronen im Leiter bewegen sich nach links. In welche Richtung wirkt die Kraft auf den Leiter?`, l: 'nach oben', w: 'linke Hand: Daumen links, Zeigefinger hinein', min: 1.5, afb: 2, bild: feld(true, RE[1], RE[0], 'e⁻') },
      { a: R`Ist die magnetische Flussdichte ein Skalar oder ein Vektor?`, l: 'ein Vektor in Richtung der Feldlinien', min: .5 },
    ],
    [
      { a: R`Ein $0,1 m$ langer Leiter liegt senkrecht zum Magnetfeld. **Bestimmen Sie** $B$ aus dem Diagramm.`, l: R`$B=0,2 T$`, w: R`$\frac{0,08 N}{4 A\cdot 0,1 m}$`, p: '0.08*N/(4*A*0.1*m)', min: 1.5, afb: 2,
        bild: { graph: { x: [0, 5], y: [0, 0.1], ex: 1, ey: .02, nx: '$I$ in A', ny: '$F$ in N', linien: [[[0, 0], [5, .1]]], punkte: { ' ': [4, .08] } } } },
      { a: R`Stromstärke und Leiterlänge im Magnetfeld werden beide verdoppelt. Wie ändert sich die Kraft auf den Leiter?`, l: 'Sie vervierfacht sich.', w: R`$F=B\cdot I\cdot l$`, min: 1 },
      { a: R`Was zeigen die drei Finger der linken Hand bei der Drei-Finger-Regel an?`, l: 'Daumen: Bewegung der Elektronen, Zeigefinger: Magnetfeld, Mittelfinger: Kraft', min: .5 },
      { a: R`Wie groß ist die Flussdichte des Erdmagnetfelds in Deutschland etwa?`, wahl: [R`$50 µT$`, R`$50 mT$`, R`$5 T$`], l: R`A: $50 µT$`, min: .5 },
    ],
    [
      { a: R`Bei welcher Lage des Leiters zum Magnetfeld ist die Kraft auf ihn am größten?`, l: 'wenn er senkrecht zu den Feldlinien liegt', min: .5 },
      { a: R`Auf einen $0,5 m$ langen Leiter wirken bei $B=0,2 T$ (senkrecht zum Leiter) $0,4 N$. **Berechnen Sie** die Stromstärke.`, l: R`$I=4 A$`, w: R`$I=\frac{F}{B\cdot l}$`, p: '0.4*N/(0.2*T*0.5*m)', min: 1.5 },
      { a: R`Emre sagt: „Halbiere ich die Stromstärke im Leiter, halbiert sich $B$, denn $B=\frac{F}{I\cdot l}$.“ **Korrigieren Sie**.`, l: R`$F$ halbiert sich auch, $B$ bleibt gleich.`, w: R`$B$ beschreibt das äußere Feld.`, min: 1.5, afb: 2 },
      { a: R`Stromrichtung und Magnetfeld werden beide umgekehrt. Wie ändert sich die Richtung der Kraft auf den Leiter?`, l: 'gar nicht', min: .5 },
    ],
  ] },
  { id: 'lorentz', name: 'Lorentzkraft', saetze: [
    [
      { a: R`**Geben Sie** den Betrag der Lorentzkraft auf eine Ladung $q$ **an**, die sich mit $v$ senkrecht zu einem Magnetfeld bewegt.`, l: R`$F_L=q\cdot v\cdot B$`, min: .5 },
      { a: R`Ein Elektron ($e=1,6\cdot 10^{-19} C$) fliegt mit $10^7 m/s$ senkrecht zu einem Feld mit $0,1 T$. **Berechnen Sie** die Lorentzkraft.`, l: R`$F_L=1,6\cdot 10^{-13} N$`, p: '1.6*10**-19*C*10**7*m/s*0.1*T', min: 1 },
      { a: R`Das Magnetfeld zeigt in die Zeichenebene hinein. In welche Richtung wirkt die Kraft auf das Proton?`, l: 'nach oben', w: R`linke Hand: Daumen links (entgegen $\vec{v}$, Ladung positiv), Zeigefinger hinein`, min: 1.5, afb: 2, bild: feld(true, ...RE, '$v$', 'p⁺') },
      { a: R`Wie groß ist die Lorentzkraft auf ein ruhendes Elektron im Magnetfeld?`, l: R`$F_L=0$`, min: .5 },
    ],
    [
      { a: R`In welche Richtung wirkt die Lorentzkraft im Vergleich zu $\vec{v}$ und $\vec{B}$?`, l: 'senkrecht zu beiden', min: .5 },
      { a: R`Das Magnetfeld zeigt aus der Zeichenebene heraus. In welche Richtung wirkt die Kraft auf das Elektron?`, l: 'nach links', w: 'linke Hand: Daumen nach oben, Zeigefinger zu Ihnen', min: 1.5, afb: 2, bild: feld(false, ...HO, '$v$', 'e⁻') },
      { a: R`Ein Neutron fliegt quer durch ein Magnetfeld. Wirkt eine Lorentzkraft?`, l: 'Nein, es ist elektrisch neutral.', min: .5 },
      { a: R`Auf ein Ion ($q=3,2\cdot 10^{-19} C$) wirkt bei $v=10^5 m/s$ und $B=1 T$ (senkrecht) die Lorentzkraft. **Berechnen Sie** sie.`, l: R`$3,2\cdot 10^{-14} N$`, p: '3.2*10**-19*C*10**5*m/s*1*T', min: 1 },
    ],
    [
      { a: R`Verrichtet die Lorentzkraft Arbeit an einem fliegenden Elektron?`, l: 'Nein, sie wirkt immer senkrecht zur Bewegung.', min: 1, afb: 2 },
      { a: R`Ein Elektron fliegt parallel zu den Feldlinien in ein homogenes Magnetfeld. **Beschreiben Sie** seine Bahn.`, l: 'geradlinig mit konstanter Geschwindigkeit', w: 'Es wirkt keine Lorentzkraft.', min: 1 },
      { a: R`Geschwindigkeit und Flussdichte werden jeweils verdreifacht. Wie ändert sich die Lorentzkraft?`, l: 'Sie wird neunmal so groß.', p: "'neun'", min: .5 },
      { a: R`Auf eine Ladung $q=2\cdot 10^{-6} C$ mit $v=500 m/s$ wirkt $F_L=10^{-3} N$ ($\vec{v}$ senkrecht zu $\vec{B}$). **Berechnen Sie** $B$.`, l: R`$B=1 T$`, w: R`$B=\frac{F_L}{q\cdot v}$`, p: '10**-3*N/(2*10**-6*C*500*m/s)', min: 1.5 },
    ],
    [
      { a: R`Ein Proton fliegt nach rechts, das Magnetfeld zeigt nach oben (beides in der Zeichenebene). Wohin wirkt die Lorentzkraft?`, wahl: ['nach unten', 'aus der Zeichenebene heraus', 'in die Zeichenebene hinein'], l: 'B: aus der Zeichenebene heraus', w: 'linke Hand: Daumen links (Ladung positiv), Zeigefinger oben', min: 1.5, afb: 2 },
      { a: R`Wie hängen die Lorentzkraft und die Kraft auf einen stromdurchflossenen Leiter zusammen?`, l: 'Die Kraft auf den Leiter ist die Summe der Lorentzkräfte auf die Ladungen.', min: 1 },
      { a: R`Ein Elektron und ein Proton fliegen gleich schnell senkrecht zum selben Magnetfeld. **Vergleichen Sie** die Lorentzkräfte.`, l: 'gleicher Betrag, entgegengesetzte Richtung', min: 1 },
      { a: R`Ein positives Ion fliegt durch ein Magnetfeld. Wohin zeigt der Daumen bei der Drei-Finger-Regel mit der linken Hand?`, l: 'entgegen der Flugrichtung', w: 'Die Regel gilt für Elektronen.', min: .5 },
    ],
  ] },
  { id: 'spule', name: 'Feld einer langen Spule', saetze: [
    [
      { a: R`**Geben Sie** die Flussdichte im Inneren einer langen Spule ohne Kern mit $N$, $I$ und $l$ **an**.`, l: R`$B=\mu_0\cdot\frac{N\cdot I}{l}$`, min: .5 },
      { a: R`Eine Spule hat $N=400$, $l=0,5 m$ und $I=2 A$. **Berechnen Sie** $B$ mit $\mu_0\approx 1,25\cdot 10^{-6} \frac{\text{Vs}}{\text{Am}}$.`, l: R`$B\approx 2 mT$`, w: R`$\frac{N\cdot I}{l}=1600 \frac{\text{A}}{\text{m}}$`, p: '1.25*10**-6*Vs/(A*m)*400*2*A/(0.5*m)', min: 1.5 },
      { a: R`Eine lange Spule wird bei gleicher Windungszahl und Stromstärke auf die doppelte Länge gezogen. Wie ändert sich $B$?`, l: R`$B$ halbiert sich.`, min: 1 },
      { a: R`Was bewirkt ein Eisenkern in einer stromdurchflossenen Spule?`, l: 'Er verstärkt das Magnetfeld stark.', min: .5 },
    ],
    [
      { a: R`Von welcher Größe hängt das Feld im Inneren einer langen Spule **nicht** ab?`, wahl: ['Stromstärke', 'Querschnittsfläche', 'Windungen je Länge'], l: 'B: Querschnittsfläche', min: .5 },
      { a: R`**Berechnen Sie** die Windungsdichte $\frac{N}{l}$ einer Spule mit $600$ Windungen auf $30 cm$.`, l: R`$2000 m^{-1}$`, w: R`$\frac{600}{0,3 m}$`, p: '600/(30*cm)', min: 1 },
      { a: R`Bei $0,5 A$ misst man in einer langen Spule $3 mT$. Welche Flussdichte ergibt sich bei $2 A$?`, l: R`$12 mT$`, w: R`$B\sim I$, Faktor $4$`, p: '3*mT*2/0.5', min: 1 },
      { a: R`Zwei gleiche lange Spulen (gleicher Wicklungssinn, gleicher Strom) werden zu einer doppelt so langen verbunden. Wie ändert sich $B$ innen?`, l: 'gar nicht', w: R`$N$ und $l$ verdoppeln sich.`, min: 1.5, afb: 2 },
    ],
    [
      { a: R`Wie heißt die Konstante $\mu_0$?`, l: 'magnetische Feldkonstante', min: .5 },
      { a: R`Das Diagramm gehört zu einer langen Spule. Wie groß ist die Stromstärke bei $B=15 mT$?`, l: R`$I=5 A$`, w: R`$3 mT$ je Ampere`, p: '15*mT*2*A/(6*mT)', min: 1,
        bild: { graph: { x: [0, 4], y: [0, 12], ex: 1, ey: 2, nx: '$I$ in A', ny: '$B$ in mT', linien: [[[0, 0], [4, 12]]], punkte: { ' ': [2, 6] } } } },
      { a: R`Bei einer Spule werden Windungszahl und Stromstärke verdoppelt, die Länge bleibt gleich. Wie ändert sich $B$ im Inneren?`, l: R`$B$ vervierfacht sich.`, min: 1 },
      { a: R`Wie kann man den Nordpol einer stromdurchflossenen Spule mit der linken Hand finden?`, l: 'Finger in Bewegungsrichtung der Elektronen, der Daumen zeigt zum Nordpol.', min: 1 },
    ],
  ] },
  { id: 'kreisbahn', name: 'Kreisbahn im Magnetfeld', saetze: [
    [
      { a: R`Warum durchläuft ein Elektron, das senkrecht zu den Feldlinien in ein homogenes Magnetfeld eintritt, eine Kreisbahn?`, l: R`Die Lorentzkraft wirkt immer senkrecht zu $\vec{v}$ und ist die Zentripetalkraft.`, min: 1 },
      { a: R`**Geben Sie** den Kraftansatz für die Kreisbahn einer Ladung im Magnetfeld **an**.`, l: R`$q\cdot v\cdot B=\frac{m\cdot v^2}{r}$`, min: .5 },
      { a: R`**Lösen Sie** $q\cdot v\cdot B=\frac{m\cdot v^2}{r}$ nach $r$ **auf**.`, l: R`$r=\frac{m\cdot v}{q\cdot B}$`, min: 1 },
      { a: R`Ein Elektron läuft im Magnetfeld auf einer Kreisbahn. Seine Geschwindigkeit wird verdoppelt. Wie ändert sich der Radius?`, l: 'Er verdoppelt sich.', min: .5 },
    ],
    [
      { a: R`Ein Proton ($\frac{q}{m}\approx 10^8 C/kg$) fliegt mit $2\cdot 10^6 m/s$ senkrecht zu einem Feld mit $0,1 T$. **Berechnen Sie** den Bahnradius.`, l: R`$r\approx 0,2 m$`, w: R`$r=\frac{v}{\frac{q}{m}\cdot B}$`, p: '2*10**6*m/s/(10**8*C/kg*0.1*T)', min: 1.5, afb: 2 },
      { a: R`Das Magnetfeld, in dem ein Teilchen kreist, wird verdreifacht, $v$ bleibt gleich. Wie ändert sich der Bahnradius?`, l: 'Er sinkt auf ein Drittel.', min: .5 },
      { a: R`Welche Größe bestimmt man mit dem Fadenstrahlrohr?`, l: R`die spezifische Ladung $\frac{e}{m}$ des Elektrons`, min: .5 },
      { a: R`Ändert sich die kinetische Energie eines Teilchens auf der Kreisbahn im Magnetfeld?`, l: 'Nein, der Betrag der Geschwindigkeit bleibt gleich.', min: 1 },
    ],
    [
      { a: R`Das Magnetfeld zeigt in die Zeichenebene hinein. Läuft das Proton im oder gegen den Uhrzeigersinn?`, l: 'gegen den Uhrzeigersinn', w: 'Die Kraft wirkt nach oben, dort liegt der Mittelpunkt.', min: 1.5, afb: 2, bild: feld(true, ...RE, '$v$', 'p⁺') },
      { a: R`Welche Bahn entsteht, wenn ein Elektron schräg zu den Feldlinien in ein homogenes Magnetfeld eintritt?`, l: 'eine Schraubenbahn (Schraubenlinie)', min: .5 },
      { a: R`Ein Proton und ein Elektron fliegen gleich schnell in dasselbe Magnetfeld. Welches hat den größeren Bahnradius?`, l: 'das Proton, weil es die größere Masse hat', w: R`$r\sim m$`, min: 1 },
      { a: R`Welche Kraft übernimmt bei der Kreisbahn einer Ladung im Magnetfeld die Rolle der Zentripetalkraft?`, l: 'die Lorentzkraft', min: .5 },
    ],
    [
      { a: R`Die Umlaufdauer im Magnetfeld ist $T=\frac{2\pi\cdot m}{q\cdot B}$. Was passiert mit $T$, wenn sich die Geschwindigkeit verdoppelt?`, l: R`Nichts, $T$ hängt nicht von $v$ ab.`, w: 'Radius und Weg verdoppeln sich mit.', min: 1, afb: 2 },
      { a: R`Elektronen ($\frac{e}{m}\approx 1,8\cdot 10^{11} C/kg$) kreisen bei $1 mT$ mit $r=0,1 m$. **Berechnen Sie** ihre Geschwindigkeit.`, l: R`$v\approx 1,8\cdot 10^7 m/s$`, w: R`$v=\frac{e}{m}\cdot B\cdot r$`, p: '1.8*10**11*C/kg*1*mT*0.1*m', min: 1.5 },
      { a: R`Elektronen durchlaufen aus der Ruhe die Spannung $U$. **Geben Sie** den Energieansatz für ihre Geschwindigkeit **an**.`, l: R`$e\cdot U=\frac{1}{2}\cdot m\cdot v^2$`, min: .5 },
      { a: R`Der Strahl im Fadenstrahlrohr soll einen kleineren Kreis bilden. Wie ändert man das Magnetfeld?`, l: R`$B$ vergrößern (mehr Spulenstrom)`, min: .5 },
    ],
  ] },
  { id: 'hall', name: 'Hall-Effekt', saetze: [
    [
      { a: R`Wodurch entsteht die Hall-Spannung in einem stromdurchflossenen Leiter im Magnetfeld?`, l: 'Die Lorentzkraft verschiebt die Ladungsträger quer zum Strom.', min: 1 },
      { a: R`Die Elektronen driften im Leiter nach rechts, das Magnetfeld zeigt in die Zeichenebene hinein. Welcher Rand des Leiters wird negativ?`, l: 'der untere Rand', w: 'linke Hand: Daumen rechts, Zeigefinger hinein', min: 1.5, afb: 2, bild: streifen(feld(true, ...RE, '$v$', 'e⁻')) },
      { a: R`Was misst man mit einer Hall-Sonde?`, l: R`die magnetische Flussdichte $B$`, min: .5 },
      { a: R`Eine Hall-Sonde zeigt bei $20 mT$ eine Spannung von $5 mV$. Welche Spannung zeigt sie bei $80 mT$ (gleicher Strom)?`, l: R`$20 mV$`, w: R`$U_H\sim B$`, p: '5*mV*80/20', min: 1 },
    ],
    [
      { a: R`Welche zwei Kräfte auf ein Elektron sind gleich groß, wenn die Hall-Spannung konstant ist?`, l: 'Lorentzkraft und elektrische Feldkraft', min: .5 },
      { a: R`**Geben Sie** die Hall-Spannung mit $B$, der Driftgeschwindigkeit $v$ und der Breite $b$ des Leiters **an**.`, l: R`$U_H=B\cdot v\cdot b$`, w: R`$e\cdot\frac{U_H}{b}=e\cdot v\cdot B$`, min: 1 },
      { a: R`Ein $2 cm$ breiter Leiter liegt senkrecht zu einem Feld mit $0,5 T$. Die Elektronen driften mit $1 mm/s$. **Berechnen Sie** $U_H$.`, l: R`$U_H=10 µV$`, w: R`$0,5 T\cdot 10^{-3} m/s\cdot 0,02 m$`, p: '0.5*T*1*mm/s*2*cm', min: 1.5, afb: 2 },
      { a: R`Das Magnetfeld wird umgepolt. Was passiert mit der Hall-Spannung?`, l: 'Sie wechselt das Vorzeichen.', min: .5 },
    ],
    [
      { a: R`Warum verwendet man für Hall-Sonden Halbleiter statt Metalle?`, l: 'Weniger Ladungsträger driften schneller, die Hall-Spannung ist größer.', w: 'bei gleicher Stromstärke', min: 1, afb: 2 },
      { a: R`Eine Hall-Sonde wird im homogenen Magnetfeld gedreht. In welcher Lage ist die Hall-Spannung am größten?`, l: 'wenn die Feldlinien senkrecht auf der Sondenfläche stehen', min: 1 },
      { a: R`Was verrät das Vorzeichen der Hall-Spannung bei bekannter Strom- und Feldrichtung?`, l: 'das Vorzeichen der Ladungsträger', min: .5 },
      { a: R`Eine Sonde liefert $50 mV$ je Tesla. Man misst $10 mV$. **Berechnen Sie** $B$.`, l: R`$B=0,2 T$`, w: R`$\frac{10}{50} T$`, p: '10*mV/(50*mV/T)', min: 1 },
    ],
  ] },
  { id: 'anwendungen', name: 'Massenspektrometer, Zyklotron', saetze: [
    [
      { a: R`Welche Teilchen fliegen in einem Geschwindigkeitsfilter ($\vec{E}$ senkrecht zu $\vec{B}$) geradeaus?`, l: 'die, bei denen elektrische Kraft und Lorentzkraft gleich groß sind', min: 1 },
      { a: R`**Leiten Sie** aus $q\cdot E=q\cdot v\cdot B$ die Geschwindigkeit **her**.`, l: R`$v=\frac{E}{B}$`, min: .5 },
      { a: R`Ein Geschwindigkeitsfilter hat $E=2\cdot 10^4 V/m$ und $B=0,1 T$. Welche Geschwindigkeit wird durchgelassen?`, l: R`$2\cdot 10^5 m/s$`, w: R`$v=\frac{E}{B}$`, p: '2*10**4*V/m/(0.1*T)', min: 1 },
      { a: R`Gilt $v=\frac{E}{B}$ im Geschwindigkeitsfilter auch für doppelt geladene Ionen?`, l: 'Ja, die Ladung kürzt sich heraus.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was trennt ein Massenspektrometer?`, l: 'Ionen nach ihrer Masse (genauer: nach Masse je Ladung)', min: .5 },
      { a: R`Zwei gleich geladene Ionen treten gleich schnell in das Magnetfeld ein. Ihre Massen verhalten sich wie $2:3$. Wie verhalten sich die Radien?`, l: R`$2:3$`, w: R`$r=\frac{m\cdot v}{q\cdot B}$, also $r\sim m$`, min: 1 },
      { a: R`In einem Massenspektrometer hat die Bahn eines Ions den Radius $12 cm$. Wie weit vom Eintritt trifft es nach einem Halbkreis auf?`, l: R`$24 cm$`, w: 'Durchmesser', p: '2*12*cm', min: .5 },
      { a: R`Das Magnetfeld zeigt in die Zeichenebene hinein. Wohin muss das elektrische Feld zeigen, damit das Proton geradeaus fliegt?`, l: 'nach unten', w: 'Die Lorentzkraft wirkt nach oben.', min: 1.5, afb: 2, bild: feld(true, ...RE, '$v$', 'p⁺') },
    ],
    [
      { a: R`Welches Feld beschleunigt die Teilchen im Zyklotron, welches hält sie auf der Bahn?`, l: 'elektrisches Feld beschleunigt, magnetisches Feld lenkt ab', min: 1 },
      { a: R`Ein Proton durchläuft im Zyklotron $50$-mal eine Spannung von $20 kV$. **Berechnen Sie** seine Energiezunahme in $\text{MeV}$.`, l: R`$1 MeV$`, w: R`$50\cdot 20 keV$`, p: '50*20*keV', min: 1 },
      { a: R`Warum laufen die Teilchen im Zyklotron auf einer immer weiteren Bahn?`, l: R`$v$ nimmt zu, und $r$ ist proportional zu $v$.`, min: 1 },
      { a: R`Warum kann ein Magnetfeld allein geladene Teilchen nicht schneller machen?`, l: 'Die Lorentzkraft wirkt senkrecht zur Bewegung und verrichtet keine Arbeit.', min: 1, afb: 2 },
    ],
  ] },
] });
})();

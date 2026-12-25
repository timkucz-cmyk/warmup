/* Physik 7 – Stromkreis. Datenformat: README.md */
'use strict';
(() => {
const reihe = (quelle, ...reihe) => ({ schaltung: { quelle, reihe } });
const parallel = (quelle, ...parallel) => ({ schaltung: { quelle, parallel } });

WARMUP.thema('p7-stromkreis', { unterthemen: [
  { id: 'kreis', name: 'Stromkreis und Schaltzeichen', saetze: [
    [
      { a: R`Wann leuchtet eine Lampe, die an eine Batterie angeschlossen ist?`, l: 'wenn der Stromkreis geschlossen ist', min: .5 },
      { a: R`**Nenne** alle Bauteile in diesem Schaltplan.`, l: 'Batterie, Lampe, offener Schalter, Leitungen', min: .5, bild: reihe('', 'L:', 'S:') },
      { a: R`Wie viele Anschlüsse einer Lampe müssen mit der Batterie verbunden sein, damit sie leuchtet?`, l: R`beide, also $2$`, min: .5 },
      { a: R`Noah verbindet eine Lampe nur mit dem Pluspol einer Batterie. Leuchtet sie? **Begründe**.`, l: 'Nein, der Stromkreis ist nicht geschlossen.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Bauteil hat als Schaltzeichen einen Kreis mit einem Kreuz darin?`, l: 'die Lampe', min: .5 },
      { a: R`Welche Aufgabe hat ein Schalter im Stromkreis?`, l: 'Er schließt oder unterbricht den Stromkreis.', min: .5 },
      { a: R`Leuchtet eine der beiden Lampen? **Begründe**.`, l: 'Nein, der offene Schalter unterbricht den ganzen Stromkreis.', min: 1, afb: 2, bild: reihe('', 'L:', 'S:', 'L:') },
      { a: R`Wie heißen die beiden Pole einer Batterie?`, l: 'Pluspol und Minuspol', min: .5 },
    ],
    [
      { a: R`**Nenne** die drei Teile, die ein einfacher Stromkreis mindestens braucht.`, l: 'Quelle (Batterie), Leitungen, Gerät (z. B. Lampe)', min: .5 },
      { a: R`Wozu zeichnet man Schaltpläne mit Schaltzeichen statt Bilder der echten Bauteile?`, l: 'Sie sind übersichtlich und überall gleich verständlich.', min: 1 },
      { a: R`Eine Lampe leuchtet nicht. Was kann die Ursache **nicht** sein?`, wahl: ['Der Glühdraht ist durchgebrannt.', 'Der Schalter ist geschlossen.', 'Die Batterie ist leer.'], l: 'B: Der Schalter ist geschlossen.', min: 1 },
      { a: R`Für welchen Pol steht der lange Strich im Schaltzeichen der Batterie?`, l: 'für den Pluspol', w: 'kurzer, dicker Strich: Minuspol', min: .5 },
    ],
  ] },
  { id: 'leiter', name: 'Leiter und Nichtleiter', saetze: [
    [
      { a: R`Was ist ein elektrischer Leiter?`, l: 'ein Stoff, durch den elektrischer Strom gut fließen kann', min: .5 },
      { a: R`Leiter oder Nichtleiter? **Ordne** zu: Kupfer, Glas, Eisen, Gummi.`, l: 'Leiter: Kupfer, Eisen; Nichtleiter: Glas, Gummi', min: 1 },
      { a: R`Warum ist ein Kabel aus Kupfer mit Kunststoff umhüllt?`, l: 'Kunststoff leitet nicht, er schützt vor Stromschlag und Kurzschluss.', min: 1 },
      { a: R`Wie kannst du mit Batterie, Lampe und Kabeln prüfen, ob ein Löffel leitet?`, l: 'Löffel in den Stromkreis einbauen: Leuchtet die Lampe, leitet er.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wie nennt man Stoffe, die den elektrischen Strom nicht leiten?`, l: 'Nichtleiter oder Isolatoren', min: .5 },
      { a: R`Welcher Stoff leitet den Strom, obwohl er kein Metall ist?`, wahl: ['Holz', 'Porzellan', 'Graphit'], l: 'C: Graphit', w: 'z. B. in Bleistiftminen', min: .5 },
      { a: R`Welche der geprüften Stoffe sind Leiter?`, l: 'Alufolie und Salzwasser', min: .5, bild: { tabelle: [['Stoff', 'Alufolie', 'Plastik', 'Salzwasser', 'Papier'], ['Lampe', 'an', 'aus', 'an', 'aus']] } },
      { a: R`Warum darfst du elektrische Geräte mit Netzanschluss nicht mit nassen Händen anfassen?`, l: 'Leitungswasser leitet, der Strom könnte durch den Körper fließen.', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nenne** drei Metalle, die den elektrischen Strom leiten.`, l: 'z. B. Kupfer, Aluminium, Silber', w: 'Alle Metalle leiten.', min: .5 },
      { a: R`Warum sind die Griffe von Schraubendrehern für Elektriker:innen aus Kunststoff?`, l: 'Kunststoff ist ein Nichtleiter und schützt vor Stromschlag.', min: .5 },
      { a: R`Leitet der menschliche Körper den elektrischen Strom?`, l: 'Ja, weil er viel salzhaltiges Wasser enthält.', min: .5 },
      { a: R`Elif sagt: „Alles, was fest ist, leitet Strom.“ **Widerlege** das mit einem Gegenbeispiel.`, l: 'z. B. Holz oder Glas: fest, aber Nichtleiter', min: 1, afb: 2 },
    ],
  ] },
  { id: 'schaltungen', name: 'Reihe, parallel, logisch', saetze: [
    [
      { a: R`Sind die beiden Lampen in Reihe oder parallel geschaltet?`, l: 'parallel', w: 'Jede Lampe hat ihren eigenen Stromkreis.', min: .5, bild: parallel('', 'L:', 'L:') },
      { a: R`Zwei Lampen sind in Reihe geschaltet. Eine wird herausgedreht. Was macht die andere?`, l: 'Sie geht aus.', w: 'Der einzige Stromkreis ist unterbrochen.', min: .5 },
      { a: R`Zwei Lampen sind parallel geschaltet. Eine geht kaputt. Was macht die andere?`, l: 'Sie leuchtet weiter.', min: .5 },
      { a: R`Sind die Lampen in einer Wohnung in Reihe oder parallel geschaltet? **Begründe**.`, l: 'Parallel, jede lässt sich einzeln ein- und ausschalten.', min: 1, afb: 2 },
    ],
    [
      { a: R`Wann leuchtet die Lampe?`, l: 'nur wenn beide Schalter geschlossen sind', w: 'UND-Schaltung', min: .5, bild: reihe('', 'S:', 'S:', 'L:') },
      { a: R`Zwei Schalter sind parallel, dahinter liegt eine Lampe. Wie viele Schalter muss man mindestens schließen, damit sie leuchtet?`, l: 'einen', w: 'ODER-Schaltung', min: 1 },
      { a: R`Eine Klingel soll an Haustür und Gartentor funktionieren. UND- oder ODER-Schaltung?`, l: 'ODER-Schaltung', min: .5 },
      { a: R`Eine Papierpresse läuft nur, wenn man zwei Taster zugleich drückt. Welche Schaltung ist das und wozu dient sie?`, l: 'UND-Schaltung, so sind beide Hände außer Gefahr', min: 1, afb: 2 },
    ],
    [
      { a: R`Zwei gleiche Lampen liegen in Reihe an einer Batterie. Leuchten sie heller oder schwächer als eine Lampe allein?`, l: 'schwächer', min: .5 },
      { a: R`Zwei gleiche Lampen liegen parallel an einer Batterie. Wie hell leuchten sie im Vergleich zu einer Lampe allein?`, l: 'etwa gleich hell', min: .5 },
      { a: R`Beide Lampen leuchten. Was geschieht, wenn man eine herausdreht?`, l: 'Die andere geht aus.', w: 'Es ist eine Reihenschaltung.', min: .5, bild: reihe('', 'L:', 'L:') },
      { a: R`Bei einer alten Lichterkette geht eine Lampe kaputt und alle gehen aus. Wie sind die Lampen geschaltet?`, l: 'in Reihe', w: 'Der ganze Stromkreis ist unterbrochen.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'sicherheit', name: 'Kurzschluss und Sicherheit', saetze: [
    [
      { a: R`Was ist ein Kurzschluss?`, l: 'Die Pole der Quelle sind direkt verbunden, ohne Gerät dazwischen.', min: .5 },
      { a: R`Warum ist ein Kurzschluss gefährlich?`, l: 'Es fließt sehr viel Strom, Leitungen werden heiß, es kann brennen.', min: 1 },
      { a: R`Was macht eine Sicherung bei zu großem Strom?`, l: 'Sie unterbricht den Stromkreis.', min: .5 },
      { a: R`Ein Draht verbindet die beiden Anschlüsse einer leuchtenden Lampe. Was macht die Lampe? **Begründe**.`, l: 'Sie geht aus, der Strom fließt fast nur durch den Draht.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Warum darfst du nie an der Steckdose experimentieren?`, l: R`Ihre Spannung von $230 V$ ist lebensgefährlich.`, min: .5 },
      { a: R`Welche Quelle ist für Schülerversuche geeignet?`, wahl: ['Batterie mit $4,5 V$', 'Steckdose mit $230 V$', 'Oberleitung der Bahn'], l: R`A: Batterie mit $4,5 V$`, min: .5 },
      { a: R`Ein Kabel hat eine beschädigte Isolierung. Was tust du?`, l: 'nicht benutzen, nicht anfassen, Erwachsenen Bescheid sagen', min: .5 },
      { a: R`An einer Steckdosenleiste laufen Heizlüfter, Wasserkocher und Toaster. Die Sicherung löst aus. **Begründe**.`, l: 'Zusammen fließt zu viel Strom durch die Leitung.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was sollst du als Erstes tun, wenn jemand einen Stromschlag bekommt und noch am Gerät hängt?`, l: 'Strom abschalten (Sicherung, Stecker), dann Hilfe holen', w: 'Die Person vorher nicht berühren.', min: 1 },
      { a: R`Wahr oder falsch? „Eine Sicherung macht Geräte sparsamer.“`, l: 'Falsch, sie schützt vor zu großem Strom.', min: .5 },
      { a: R`Warum darf man eine Sicherung nicht durch einen dicken Draht ersetzen?`, l: 'Der Draht unterbricht bei zu großem Strom nicht, Brandgefahr.', min: 1, afb: 2 },
      { a: R`Warum soll man Batterien nicht lose mit Schlüsseln in die Tasche stecken?`, l: 'Die Schlüssel können die Pole verbinden: Kurzschluss.', min: 1 },
    ],
  ] },
  { id: 'wirkungen', name: 'Wirkungen, Elektronen', saetze: [
    [
      { a: R`**Nenne** drei Wirkungen des elektrischen Stroms.`, l: 'z. B. Wärmewirkung, Lichtwirkung, magnetische Wirkung', min: .5 },
      { a: R`Welche Wirkung des Stroms nutzt ein Toaster?`, l: 'die Wärmewirkung', min: .5 },
      { a: R`Welche Teilchen bewegen sich in einem Metalldraht, wenn Strom fließt?`, l: 'Elektronen', min: .5 },
      { a: R`Amir sagt: „In der Lampe wird Strom verbraucht.“ **Korrigiere**.`, l: 'Es fließen gleich viele Elektronen hinein wie heraus, Energie wird abgegeben.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Ladung haben Elektronen?`, l: 'negativ', min: .5 },
      { a: R`In welche Richtung bewegen sich die Elektronen in den Leitungen außerhalb der Batterie?`, l: 'vom Minuspol zum Pluspol', min: .5 },
      { a: R`Welche Wirkung des Stroms nutzt ein Elektromagnet auf dem Schrottplatz?`, l: 'die magnetische Wirkung', min: .5 },
      { a: R`Woher kommen die Elektronen, die durch eine Lampe fließen, wenn man den Schalter schließt?`, wahl: ['Sie sind schon überall in den Leitungen.', 'Der Schalter erzeugt sie.', 'Sie kommen alle neu aus der Batterie.'], l: 'A: Sie sind schon überall in den Leitungen.', min: 1.5, afb: 2 },
    ],
    [
      { a: R`Welche Wirkung des Stroms ist bei einer LED erwünscht?`, l: 'die Lichtwirkung', min: .5 },
      { a: R`Ein Kabel liegt über einem Kompass. Beim Einschalten dreht sich die Nadel. Was zeigt das?`, l: 'Strom hat eine magnetische Wirkung.', min: 1 },
      { a: R`Eine Glühlampe leuchtet und wird heiß. Welche dieser Wirkungen ist unerwünscht?`, l: 'die Wärmewirkung', min: .5 },
      { a: R`Die Batterie wird oft mit einer Pumpe im Wasserkreislauf verglichen. Wofür steht dann das Wasser?`, l: 'für die Elektronen', w: 'Rohre stehen für die Leitungen.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'groessen', name: 'Stromstärke und Spannung', saetze: [
    [
      { a: R`**Nenne** Formelzeichen und Einheit der Stromstärke.`, l: R`$I$, Ampere (A)`, min: .5 },
      { a: R`**Nenne** Formelzeichen und Einheit der Spannung.`, l: R`$U$, Volt (V)`, min: .5 },
      { a: R`**Wandle** $0,3 A$ in Milliampere **um**.`, l: R`$300 mA$`, p: '0.3*A', min: .5 },
      { a: R`Welches Messgerät misst hier die Stromstärke, und wie ist es geschaltet?`, l: 'das Amperemeter (A), in Reihe zur Lampe', min: 1, afb: 2, bild: reihe('6 V', 'L:', 'A:') },
    ],
    [
      { a: R`Welches Messgerät misst hier die Spannung, und wie ist es geschaltet?`, l: 'das Voltmeter (V), parallel zur Lampe', min: .5, bild: parallel('6 V', 'L:', 'V:') },
      { a: R`**Ergänze** mit „fließt“ oder „liegt an“: Die Spannung …, der Strom …`, l: 'Die Spannung liegt an, der Strom fließt.', min: .5 },
      { a: R`**Wandle** $250 mA$ in Ampere **um**.`, l: R`$0,25 A$`, p: '250*mA', min: .5 },
      { a: R`Drei Batterien mit je $1,5 V$ liegen in Reihe, immer Plus an Minus. Wie groß ist die Gesamtspannung?`, l: R`$4,5 V$`, w: R`$3\cdot 1,5=4,5$`, p: '3*1.5*V', min: 1, afb: 2 },
    ],
    [
      { a: R`Welche Spannung hat eine Haushaltssteckdose?`, wahl: ['$12 V$', '$230 V$', '$1000 V$'], l: R`B: $230 V$`, min: .5 },
      { a: R`Was gibt die Stromstärke an?`, l: 'wie viele Elektronen je Sekunde durch den Leiter fließen', min: 1 },
      { a: R`Vor einer Lampe misst man $0,2 A$. Wie groß ist die Stromstärke hinter der Lampe?`, l: R`auch $0,2 A$`, w: 'Strom wird nicht verbraucht.', p: '0.2*A', min: 1, afb: 2 },
      { a: R`Eine Fahrradlampe ist für $6 V$ gebaut. Was geschieht an einer $1,5 V$-Batterie?`, l: 'Sie leuchtet nur schwach oder gar nicht.', min: .5 },
    ],
  ] },
] });
})();

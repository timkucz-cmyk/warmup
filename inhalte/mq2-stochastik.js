/* Mathe Q2 – Normalverteilung und Testen. Datenformat: README.md */
'use strict';
(() => {
const glocke = (m, s) => (x) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

WARMUP.thema('mq2-stochastik', { unterthemen: [
  { id: 'normalverteilung', name: 'Normalverteilung, Sigma-Regeln', saetze: [
    [
      { a: R`Bei welchem Wert hat die Dichte einer Normalverteilung ihr Maximum?`, l: R`beim Erwartungswert $\mu$`, min: .5 },
      { a: R`$X$ ist normalverteilt. Wie groß ist etwa $P(\mu-\sigma\leq X\leq\mu+\sigma)$?`, l: R`etwa $68 %$`, w: R`$1\sigma$-Regel`, p: "'68 %'", min: .5 },
      { a: R`$X$ ist normalverteilt mit $\mu=50$ und $\sigma=5$. **Geben Sie** $P(X\leq50)$ **an**.`, l: R`$0,5$`, w: R`Symmetrie zu $\mu$`, p: '1/2', min: .5 },
      { a: R`$X$ ist normalverteilt mit $\mu=100$ und $\sigma=10$. Wie groß ist etwa $P(80\leq X\leq120)$?`, l: R`etwa $95 %$`, w: R`$100\pm2\cdot10$, also $2\sigma$-Regel`, p: "'95 %'", min: 1 },
    ],
    [
      { a: R`Gezeigt ist die Dichte einer Normalverteilung mit Wendestellen bei $25$ und $35$. **Geben Sie** $\mu$ und $\sigma$ **an**.`, l: R`$\mu=30$, $\sigma=5$`, w: R`Wendestellen: $\mu\pm\sigma$`, p: '((25+35)/2,(35-25)/2)', min: 1, afb: 2,
        bild: { graph: { x: [10, 50], y: [0, .1], ex: 5, ey: .02, f: [glocke(30, 5)], nx: '$x$', ny: '$f(x)$' } } },
      { a: R`Wie groß ist die gesamte Fläche unter der Dichte einer Normalverteilung?`, l: R`$1$`, p: '1', min: .5 },
      { a: R`$\sigma$ wird größer, $\mu$ bleibt gleich. Wie ändert sich die Glockenkurve?`, l: 'Sie wird breiter und flacher.', min: .5 },
      { a: R`Wie groß ist etwa $P(\mu-3\sigma\leq X\leq\mu+3\sigma)$ bei einer Normalverteilung?`, l: R`etwa $99,7 %$`, p: "'99,7 %'", min: .5 },
    ],
    [
      { a: R`$X$ ist normalverteilt. **Geben Sie** $P(X=3)$ **an**.`, l: R`$0$`, w: 'Ein einzelner Wert hat keine Fläche.', p: '0', min: .5 },
      { a: R`$X$ ist normalverteilt mit $\mu=20$ und $\sigma=2$. In welchem Intervall um $\mu$ liegen etwa $95 %$ der Werte?`, l: R`$[16;24]$`, w: R`$20\pm2\cdot2$`, p: 'V(20-2*2,20+2*2)', min: 1 },
      { a: R`Bei einer Normalverteilung liegen etwa $68 %$ zwischen $\mu-\sigma$ und $\mu+\sigma$. Wie groß ist $P(X>\mu+\sigma)$?`, l: R`etwa $16 %$`, w: R`$\frac{100-68}{2}=16$`, p: '(100-68)/2', min: 1, afb: 2 },
      { a: R`Welche Faustregel erlaubt es, eine Binomialverteilung durch eine Normalverteilung anzunähern?`, l: R`Laplace-Bedingung $\sigma>3$`, min: .5 },
    ],
  ] },
  { id: 'standardisieren', name: 'Standardisieren', saetze: [
    [
      { a: R`$X$ ist normalverteilt mit $\mu$ und $\sigma$. **Geben Sie** die standardisierte Zufallsgröße $Z$ **an**.`, l: R`$Z=\frac{X-\mu}{\sigma}$`, p: '(X-mu)/sigma', min: .5 },
      { a: R`Es ist $\mu=100$ und $\sigma=15$. **Berechnen Sie** den $z$-Wert zu $x=130$.`, l: R`$z=2$`, w: R`$\frac{130-100}{15}$`, p: '(130-100)/15', min: .5 },
      { a: R`$\Phi$ ist die Verteilungsfunktion der Standardnormalverteilung. **Geben Sie** $\Phi(0)$ **an**.`, l: R`$0,5$`, p: '1/2', min: .5 },
      { a: R`Für die Standardnormalverteilung ist $\Phi(1)\approx0,84$. **Bestimmen Sie** $\Phi(-1)$.`, l: R`$\approx0,16$`, w: R`$1-0,84$`, p: '1-0.84', min: 1, afb: 2 },
    ],
    [
      { a: R`**Nennen Sie** $\mu$ und $\sigma$ der Standardnormalverteilung.`, l: R`$\mu=0$, $\sigma=1$`, p: '(0,1)', min: .5 },
      { a: R`Es ist $\mu=40$ und $\sigma=4$. Welcher Wert $x$ hat den $z$-Wert $-1,5$?`, l: R`$x=34$`, w: R`$40-1,5\cdot4$`, p: '40-1.5*4', min: 1 },
      { a: R`$Z$ ist standardnormalverteilt, $\Phi(2)\approx0,977$. **Berechnen Sie** $P(Z>2)$.`, l: R`$\approx0,023$`, w: R`$1-0,977$`, p: '1-0.977', min: .5 },
      { a: R`Test A: $\mu=10$, $\sigma=2$. Test B: $\mu=50$, $\sigma=10$. Lina hat in A $12$ und in B $56$ Punkte. Wo ist sie im Vergleich besser?`, l: R`in Test A, denn $z_A=1$ und $z_B=0,6$`, p: '((12-10)/2,(56-50)/10)', min: 1.5, afb: 2 },
    ],
    [
      { a: R`$X$ ist normalverteilt mit $\mu=60$ und $\sigma=8$. Für welches $z$ ist $P(X\leq68)=\Phi(z)$?`, l: R`$z=1$`, w: R`$\frac{68-60}{8}$`, p: '(68-60)/8', min: .5 },
      { a: R`Gezeigt ist die Dichte der Standardnormalverteilung, $\Phi(1)\approx0,84$. **Berechnen Sie** die gefärbte Fläche.`, l: R`$\approx0,68$`, w: R`$0,84-0,16$`, p: '0.84-(1-0.84)', min: 1,
        bild: { graph: { x: [-4, 4], y: [0, .5], ey: .1, f: [glocke(0, 1)], flaeche: [-1, 1], nx: '$z$', ny: '$f(z)$' } } },
      { a: R`$Z$ ist standardnormalverteilt. **Schreiben Sie** $P(a\leq Z\leq b)$ mit $\Phi$.`, l: R`$\Phi(b)-\Phi(a)$`, min: .5 },
      { a: R`Kemal rechnet: $P(Z\leq-2)=-\Phi(2)$. **Korrigieren Sie**.`, l: R`$P(Z\leq-2)=1-\Phi(2)$`, w: 'Wahrscheinlichkeiten sind nie negativ.', min: 1, afb: 2 },
    ],
  ] },
  { id: 'prognose', name: 'Prognoseintervall', saetze: [
    [
      { a: R`Was ist beim Prognoseintervall bekannt, was wird vorhergesagt?`, l: R`bekannt: $p$, vorhergesagt: Ergebnis der Stichprobe`, min: 1 },
      { a: R`**Geben Sie** das $95 %$-Prognoseintervall für die Trefferzahl mit $\mu$ und $\sigma$ **an** (Faktor auf Ganze gerundet).`, l: R`$[\mu-2\sigma;\mu+2\sigma]$`, w: R`$2\sigma$-Regel`, min: .5 },
      { a: R`$X$ ist binomialverteilt mit $n=100$, $p=0,5$. **Bestimmen Sie** das $95 %$-Prognoseintervall.`, l: R`$[40;60]$`, w: R`$\mu=50$, $\sigma=5$`, p: 'V(100*0.5-2*sqrt(100*0.5*0.5),100*0.5+2*sqrt(100*0.5*0.5))', min: 1.5 },
      { a: R`Das $95 %$-Prognoseintervall ist $[70;90]$, beobachtet werden $93$ Treffer. Ist die Abweichung signifikant?`, l: R`Ja, denn $93$ liegt außerhalb des Intervalls.`, p: '93>90 or 93<70', min: .5 },
    ],
    [
      { a: R`**Berechnen Sie** $\sigma$ für $n=400$ und $p=0,5$ (binomialverteilt).`, l: R`$\sigma=10$`, w: R`$\sqrt{400\cdot0,25}$`, p: 'sqrt(400*0.5*0.5)', min: .5 },
      { a: R`$X$ ist binomialverteilt mit $n=100$, $p=0,2$. **Bestimmen Sie** das Intervall $[\mu-2\sigma;\mu+2\sigma]$.`, l: R`$[12;28]$`, w: R`$\mu=20$, $\sigma=\sqrt{16}=4$`, p: 'V(100*0.2-2*sqrt(100*0.2*0.8),100*0.2+2*sqrt(100*0.2*0.8))', min: 1.5 },
      { a: R`Beobachtet werden $47$ Treffer, das $95 %$-Prognoseintervall ist $[40;60]$. Beweist das den vermuteten Wert von $p$?`, l: R`Nein, das Ergebnis ist nur mit $p$ verträglich.`, min: 1 },
      { a: R`$n$ wird vervierfacht. Wie ändert sich die Breite des Prognoseintervalls für die **relative** Häufigkeit?`, l: 'Sie halbiert sich.', w: R`$\sqrt{\frac{p(1-p)}{n}}$ wird halb so groß`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'konfidenz', name: 'Konfidenzintervall', saetze: [
    [
      { a: R`Welche unbekannte Größe schätzt man mit einem Konfidenzintervall bei einer Umfrage?`, l: R`den Anteil $p$ in der Grundgesamtheit`, min: .5 },
      { a: R`Ein symmetrisches Konfidenzintervall ist $[0,31;0,39]$. **Bestimmen Sie** die relative Häufigkeit in der Stichprobe.`, l: R`$h=0,35$`, w: 'Mitte des Intervalls', p: '(0.31+0.39)/2', min: 1 },
      { a: R`**Berechnen Sie** $\sqrt{\frac{h\cdot(1-h)}{n}}$ für $h=0,5$ und $n=100$.`, l: R`$0,05$`, w: R`$\sqrt{0,0025}=0,05$`, p: 'sqrt(0.5*0.5/100)', min: 1 },
      { a: R`Das Sicherheitsniveau steigt von $95 %$ auf $99 %$, die Stichprobe bleibt gleich. Wie ändert sich das Konfidenzintervall?`, l: 'Es wird breiter.', min: 1, afb: 2 },
    ],
    [
      { a: R`Was bedeutet das Sicherheitsniveau $95 %$?`, wahl: [R`$95 %$ der Befragten liegen im Intervall.`, R`Etwa $95 %$ solcher Intervalle enthalten $p$.`, R`$p$ ist mindestens $0,95$.`], l: R`B: Etwa $95 %$ solcher Intervalle enthalten $p$.`, min: 1 },
      { a: R`Ein Konfidenzintervall soll halb so breit werden. Mit welchem Faktor muss man den Stichprobenumfang vergrößern?`, l: R`$4$`, w: R`Breite proportional zu $\frac{1}{\sqrt{n}}$`, p: '2**2', min: 1 },
      { a: R`Das $95 %$-Konfidenzintervall für einen Stimmenanteil ist $[0,043;0,061]$. Kann man auf mehr als $5 %$ schließen?`, l: R`Nein, auch Anteile unter $0,05$ liegen im Intervall.`, p: '0.043>5/100', min: 1, afb: 2 },
      { a: R`**Geben Sie** die Breite des Konfidenzintervalls $[0,35;0,45]$ **an**.`, l: R`$0,1$`, p: '0.45-0.35', min: .5 },
    ],
    [
      { a: R`Es ist $p=0,5$. Welche der Konfidenzintervalle enthalten $p$?`, l: 'A und C', p: "'A und C'", min: .5,
        bild: { tabelle: [['Stichprobe', 'A', 'B', 'C'], ['Intervall', '$[0,42;0,52]$', '$[0,51;0,61]$', '$[0,45;0,55]$']] } },
      { a: R`Bekannt ist die relative Häufigkeit $h$, gesucht der Anteil $p$. Welches Intervall braucht man?`, wahl: ['Konfidenzintervall', 'Prognoseintervall', 'Ablehnungsbereich'], l: 'A: Konfidenzintervall', w: 'Schluss von der Stichprobe auf die Gesamtheit', min: .5 },
      { a: R`In einer Umfrage ist $h=0,5$ und $n=100$. **Berechnen Sie** das Intervall $h\pm2\cdot\sqrt{\frac{h(1-h)}{n}}$.`, l: R`$[0,4;0,6]$`, w: R`$0,5\pm2\cdot0,05$`, p: 'V(0.5-2*sqrt(0.5*0.5/100),0.5+2*sqrt(0.5*0.5/100))', min: 1.5 },
      { a: R`Zoe befragt $1000$ statt $250$ Personen. Wird ihr Konfidenzintervall bei gleichem $h$ breiter oder schmaler?`, l: 'schmaler, es ist nur noch halb so breit', w: R`$\sqrt{4}=2$`, min: 1, afb: 2 },
    ],
  ] },
  { id: 'hypothesentest', name: 'Hypothesentest: Begriffe', saetze: [
    [
      { a: R`Was tut man, wenn das Ergebnis im Ablehnungsbereich liegt?`, l: R`Man verwirft die Nullhypothese $H_0$.`, min: .5 },
      { a: R`$H_0: p\leq0,3$. **Geben Sie** die Gegenhypothese $H_1$ **an**.`, l: R`$H_1: p>0,3$`, p: "'p>0,3'", min: .5 },
      { a: R`$H_0: p\leq0,3$ wird getestet. Sprechen besonders große oder besonders kleine Trefferzahlen gegen $H_0$?`, l: 'besonders große (rechtsseitiger Test)', min: 1 },
      { a: R`Der Ablehnungsbereich ist $\{32;33;…;50\}$, beobachtet werden $30$ Treffer. Wie lautet die Entscheidung?`, l: R`$H_0$ wird nicht verworfen.`, min: .5 },
    ],
    [
      { a: R`Was legt das Signifikanzniveau $\alpha$ fest?`, l: 'höchstens zugelassene Wahrscheinlichkeit für den Fehler 1. Art', min: .5 },
      { a: R`Eine Münze wird darauf getestet, ob sie fair ist. **Geben Sie** $H_0$ und $H_1$ für $p=P(\text{Kopf})$ **an**.`, l: R`$H_0: p=0,5$, $H_1: p\neq0,5$`, w: 'zweiseitiger Test', p: "('p=0,5','p\\\\neq0,5')", min: 1 },
      { a: R`Vermutet wird, dass ein Würfel zu selten Sechs zeigt. **Geben Sie** $H_1$ **an**.`, l: R`$H_1: p<\frac{1}{6}$`, w: 'linksseitiger Test', p: "'p<\\\\frac{1}{6}'", min: 1 },
      { a: R`$H_0$ wird nicht verworfen. Ist $H_0$ damit bewiesen?`, l: R`Nein, die Daten sprechen nur nicht deutlich genug dagegen.`, min: 1, afb: 2 },
    ],
    [
      { a: R`$H_0: p\leq0,5$ wird mit $n=20$ und $\alpha=5 %$ getestet. Die Tabelle gilt für $p=0,5$. Ab welchem $k$ wird $H_0$ verworfen?`, l: R`ab $k=15$`, w: R`$0,021\leq0,05$, aber $0,058>0,05$`, p: 'min(j for j in range(21) if sum(binomial(20,i) for i in range(j,21))/2**20<=5/100)', min: 1.5, afb: 2,
        bild: { tabelle: [['$k$', '$13$', '$14$', '$15$', '$16$'], [R`$P(X\geq k)$`, '$0,132$', '$0,058$', '$0,021$', '$0,006$']] } },
      { a: R`Wann muss das Signifikanzniveau festgelegt werden, vor oder nach der Datenerhebung?`, l: 'vorher', w: 'sonst könnte man es dem Ergebnis anpassen', min: .5 },
      { a: R`$H_0: p=0,5$, $n=100$, also $\mu=50$ und $\sigma=5$. Bei welchen Trefferzahlen weicht $X$ um mehr als $2\sigma$ von $\mu$ ab?`, l: R`$X<40$ oder $X>60$`, w: R`$50\pm10$`, p: '(50-2*5,50+2*5)', min: 1 },
      { a: R`Mit welcher Verteilung beschreibt man die Trefferzahl beim Test eines Anteils $p$?`, l: R`Binomialverteilung mit $n$ und $p$ aus $H_0$`, min: .5 },
    ],
  ] },
  { id: 'fehler', name: 'Fehler 1. und 2. Art', saetze: [
    [
      { a: R`Was ist ein Fehler 1. Art?`, l: R`$H_0$ wird verworfen, obwohl $H_0$ wahr ist.`, min: .5 },
      { a: R`Was ist ein Fehler 2. Art?`, l: R`$H_0$ wird nicht verworfen, obwohl $H_0$ falsch ist.`, min: .5 },
      { a: R`Man verkleinert $\alpha$ bei gleichem Stichprobenumfang. Wie ändert sich die Wahrscheinlichkeit für einen Fehler 2. Art?`, l: 'Sie wird größer.', w: 'Der Ablehnungsbereich wird kleiner.', min: 1 },
      { a: R`$H_0$: „Das Medikament wirkt nicht.“ **Beschreiben Sie** den Fehler 1. Art in diesem Zusammenhang.`, l: 'Man hält es für wirksam, obwohl es nicht wirkt.', min: 1, afb: 2 },
    ],
    [
      { a: R`Welches Feld (A bis D) der Tabelle beschreibt den Fehler 2. Art?`, l: 'Feld D', w: 'A ist der Fehler 1. Art.', p: "'Feld D'", min: 1,
        bild: { tabelle: [['', R`$H_0$ wahr`, R`$H_0$ falsch`], [R`$H_0$ verworfen`, 'A', 'B'], [R`$H_0$ nicht verworfen`, 'C', 'D']] } },
      { a: R`Rauchmelder mit $H_0$: „Es brennt nicht.“ Welche Art von Fehler ist ein Fehlalarm?`, l: 'Fehler 1. Art', w: R`$H_0$ ist wahr und wird verworfen.`, min: 1 },
      { a: R`Verworfen wird ab $15$ Treffern. Unter $H_0$ ist $P(X\geq15)=0,021$. **Geben Sie** die Wahrscheinlichkeit für einen Fehler 1. Art **an**.`, l: R`$0,021$`, p: '0.021', min: .5 },
      { a: R`Wie kann man die Wahrscheinlichkeiten für beide Fehlerarten zugleich verkleinern?`, l: 'mit einem größeren Stichprobenumfang', min: 1, afb: 2 },
    ],
    [
      { a: R`$H_0$ ist wahr und wird nicht verworfen. Welche Art von Fehler liegt vor?`, l: 'keiner, die Entscheidung ist richtig', min: .5 },
      { a: R`$H_0$ wird ab $15$ Treffern verworfen. Für das tatsächliche $p$ ist $P(X\leq14)=0,196$. Wie wahrscheinlich ist ein Fehler 2. Art?`, l: R`$0,196$`, w: R`$H_0$ wird bei höchstens $14$ nicht verworfen.`, p: '0.196', min: 1 },
      { a: R`Ein Test hat verworfen. Welche Fehlerart kann dabei nur passiert sein?`, l: 'Fehler 1. Art', w: R`Fehler 2. Art nur, wenn $H_0$ nicht verworfen wird`, min: .5 },
      { a: R`Jan sagt: „$\alpha=5 %$ heißt, $H_0$ ist mit $5 %$ Wahrscheinlichkeit wahr.“ **Korrigieren Sie**.`, l: R`Ist $H_0$ wahr, wird sie mit höchstens $5 %$ verworfen.`, min: 1, afb: 2 },
    ],
  ] },
] });
})();

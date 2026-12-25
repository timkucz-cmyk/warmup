/* Klassen und Themen. Klasse 5–10 nach Fachcurriculum, Oberstufe nach den
   Fachanforderungen Mathematik 2024 und Physik 2022 (Schleswig-Holstein).
   datei: Name der Datei in inhalte/ (ohne .js), basal: Datei mit den basalen Aufgaben der Stufe. */
'use strict';
const WARMUP = { themen: {}, thema(id, daten) { this.themen[id] = daten; } };
const R = String.raw;

WARMUP.katalog = [
  { id: 'mathe', name: 'Mathe', stufen: [
    { id: '5', basal: 'm5-basal', themen: [
      { name: 'Natürliche Zahlen', datei: 'm5-zahlen' },
      { name: 'Ebene Figuren', datei: 'm5-figuren' },
      { name: 'Flächen und Größen', datei: 'm5-flaechen' },
      { name: 'Symmetrie', datei: 'm5-symmetrie' },
      { name: 'Körper', datei: 'm5-koerper' },
    ] },
    { id: '6', basal: 'm6-basal', themen: [
      { name: 'Teilbarkeit', datei: 'm6-teilbarkeit' },
      { name: 'Brüche', datei: 'm6-brueche' },
      { name: 'Dezimalzahlen', datei: 'm6-dezimalzahlen' },
      { name: 'Winkel, Kreis, Konstruktionen', datei: 'm6-konstruktionen' },
      { name: 'Daten und Zufall', datei: 'm6-daten' },
    ] },
    { id: '7', basal: 'm7-basal', themen: [
      { name: 'Rationale Zahlen', datei: 'm7-rationale' },
      { name: 'Proportional und antiproportional', datei: 'm7-funktionen' },
      { name: 'Prozente und Zinsen', datei: 'm7-prozente' },
      { name: 'Winkelbeziehungen', datei: 'm7-winkel' },
      { name: 'Dreiecke und Kongruenz', datei: 'm7-dreiecke' },
    ] },
    { id: '8', basal: 'm8-basal', themen: [
      { name: 'Terme', datei: 'm8-terme' },
      { name: 'Flächeninhalte', datei: 'm8-flaechen' },
      { name: 'Gleichungen', datei: 'm8-gleichungen' },
      { name: 'Lineare Funktionen', datei: 'm8-linear' },
      { name: 'Lineare Gleichungssysteme', datei: 'm8-lgs' },
    ] },
    { id: '9', basal: 'm9-basal', themen: [
      { name: 'Wahrscheinlichkeit', datei: 'm9-wahrscheinlichkeit' },
      { name: 'Reelle Zahlen', datei: 'm9-reell' },
      { name: 'Kreis', datei: 'm9-kreis' },
      { name: 'Quadratische Funktionen', datei: 'm9-quadratisch' },
      { name: 'Satzgruppe des Pythagoras', datei: 'm9-pythagoras' },
      { name: 'Prismen und Zylinder', datei: 'm9-prismen' },
    ] },
    { id: '10', basal: 'm10-basal', themen: [
      { name: 'Potenzen', datei: 'm10-potenzen' },
      { name: 'Exponentialfunktionen', datei: 'm10-exponential' },
      { name: 'Ähnlichkeit und Strahlensätze', datei: 'm10-aehnlichkeit' },
      { name: 'Trigonometrie', datei: 'm10-trigonometrie' },
      { name: 'Körper', datei: 'm10-koerper' },
      { name: 'Gleichungen und Funktionen', datei: 'm10-gleichungen' },
    ] },
    { id: 'E', basal: 'me-basal', themen: [
      { name: 'Ableitung', datei: 'me-ableitung' },
      { name: 'Funktionsuntersuchung', datei: 'me-untersuchung' },
      { name: 'Vektoren und Geraden', datei: 'me-vektoren' },
      { name: 'Stochastik', datei: 'me-stochastik' },
    ] },
    { id: 'Q1', basal: 'mq1-basal', themen: [
      { name: 'Integralrechnung', datei: 'mq1-integral' },
      { name: 'Skalarprodukt und Ebenen', datei: 'mq1-geometrie' },
      { name: 'e-Funktion und Ableitungsregeln', datei: 'mq1-analysis' },
      { name: 'Binomialverteilung', datei: 'mq1-stochastik' },
    ] },
    { id: 'Q2', basal: 'mq2-basal', themen: [
      { name: 'Vertiefte Analysis', datei: 'mq2-analysis' },
      { name: 'Abstände und Scharen', datei: 'mq2-geometrie' },
      { name: 'Normalverteilung und Testen', datei: 'mq2-stochastik' },
    ] },
  ] },
  { id: 'physik', name: 'Physik', stufen: [
    { id: '7', basal: 'p7-basal', themen: [
      { name: 'Stromkreis', datei: 'p7-stromkreis' },
      { name: 'Optik', datei: 'p7-optik' },
      { name: 'Wärmelehre', datei: 'p7-waerme' },
      { name: 'Magnetismus', datei: 'p7-magnetismus' },
    ] },
    { id: '9', basal: 'p9-basal', themen: [
      { name: 'Kräfte', datei: 'p9-kraefte' },
      { name: 'Druck, Dichte, Auftrieb', datei: 'p9-druck' },
      { name: 'Elektromagnetismus', datei: 'p9-elektromagnetismus' },
      { name: 'Optik', datei: 'p9-optik' },
      { name: 'Radioaktivität', datei: 'p9-radioaktivitaet' },
    ] },
    { id: '10', basal: 'p10-basal', themen: [
      { name: 'Strom und Spannung', datei: 'p10-elektrizitaet' },
      { name: 'Bewegungen', datei: 'p10-bewegungen' },
      { name: 'Energie und Arbeit', datei: 'p10-energie' },
      { name: 'Induktion und Energietransport', datei: 'p10-induktion' },
      { name: 'Kernphysik und Energieversorgung', datei: 'p10-energieversorgung' },
      { name: 'Klima', datei: 'p10-klima' },
    ] },
    { id: 'E', basal: 'pe-basal', themen: [
      { name: 'Kinematik', datei: 'pe-kinematik' },
      { name: 'Dynamik', datei: 'pe-dynamik' },
      { name: 'Kreisbewegung', datei: 'pe-kreisbewegung' },
      { name: 'Gravitationsfeld', datei: 'pe-gravitation' },
      { name: 'Elektrisches Feld', datei: 'pe-elektrisch' },
    ] },
    { id: 'Q1', basal: 'pq1-basal', themen: [
      { name: 'Magnetisches Feld', datei: 'pq1-magnetfeld' },
      { name: 'Induktion', datei: 'pq1-induktion' },
      { name: 'Schwingungen', datei: 'pq1-schwingungen' },
      { name: 'Wellen', datei: 'pq1-wellen' },
      { name: 'EM-Wellen und Licht', datei: 'pq1-licht' },
    ] },
    { id: 'Q2', basal: 'pq2-basal', themen: [
      { name: 'Quantenphysik', datei: 'pq2-quanten' },
      { name: 'Röntgenstrahlung', datei: 'pq2-roentgen' },
      { name: 'Atommodell und Periodensystem', datei: 'pq2-atom' },
    ] },
  ] },
];

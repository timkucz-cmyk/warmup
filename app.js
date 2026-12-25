/* Warmup-Generator: Auswahl und Beameransicht. Datenformat: README.md */
'use strict';
const $ = (s, w = document) => w.querySelector(s);
const lies = (k, v) => { try { return JSON.parse(localStorage.getItem('lmg-warmup-' + k)) ?? v; } catch { return v; } };
const schreib = (k, v) => { try { localStorage.setItem('lmg-warmup-' + k, JSON.stringify(v)); } catch { /* ohne Speicher weiter */ } };
const zahl = (z) => String(z).replace('.', ',');

/* Phase: [Icon, Name, Minuten] */
const MODI = {
  dab: { name: 'DAB', titel: 'Denken, Austauschen, Besprechen', icon: 'wechseln', phasen: [['denken', 'Denken', 4], ['zweit', 'Austauschen', 2], ['plenum', 'Besprechen', 3]] },
  einzel: { name: 'Einzelarbeit', titel: 'nur Einzelarbeit', icon: 'allein', phasen: [['allein', 'Einzelarbeit', 4], ['plenum', 'Besprechen', 3]] },
  partner: { name: 'Partnerarbeit', titel: 'nur Partnerarbeit', icon: 'zweit', phasen: [['zweit', 'Partnerarbeit', 4], ['plenum', 'Besprechen', 3]] },
};
const Z = { fach: 'mathe', stufe: '9', datei: null, unter: null, wahl: [], modus: 'dab', zeiten: lies('zeiten', {}), loesungen: false, gezeigt: lies('gezeigt', {}), ton: lies('ton', true) };
const minuten = (i) => Z.zeiten[Z.modus]?.[i] ?? MODI[Z.modus].phasen[i][2];
const stufe = () => { const f = WARMUP.katalog.find((x) => x.id === Z.fach); return f.stufen.find((s) => s.id === Z.stufe); };

/* ---------- Inhalte ---------- */
const laedt = {};
function laden(datei) {
  return laedt[datei] ??= new Promise((ok, fehler) => {
    const s = document.createElement('script');
    s.src = `inhalte/${datei}.js`;
    s.onload = () => WARMUP.themen[datei] ? ok() : fehler();
    s.onerror = fehler;
    document.head.append(s);
  });
}
const unterthema = (d, u) => WARMUP.themen[d].unterthemen.find((x) => x.id === u);
const aufgabe = (k) => { const [d, u, s, a] = k.split('/'); return unterthema(d, u).saetze[s][a]; };
const summe = (ks) => ks.reduce((s, k) => s + aufgabe(k).min, 0);

async function oeffnen(datei, unter) {
  try { await laden(datei); } catch { delete laedt[datei]; $('#saetze').innerHTML = '<p class="leer">Thema lädt nicht.</p>'; return; }
  Z.datei = datei; Z.unter = unterthema(datei, unter) ? unter : WARMUP.themen[datei].unterthemen[0].id;
  history.replaceState(null, '', `#${datei}/${Z.unter}`);
  zeigeThemen(); zeigeSaetze(); $('#saetze').scrollTop = 0;
}

/* ---------- Auswahl ---------- */
function zeigeKopf() {
  document.documentElement.dataset.fach = Z.fach;
  $('#faecher').innerHTML = WARMUP.katalog.map((f) => `<button type="button" data-fach="${f.id}" aria-pressed="${f.id === Z.fach}">${f.name}</button>`).join('');
  const f = WARMUP.katalog.find((x) => x.id === Z.fach);
  $('#stufen').innerHTML = f.stufen.map((s) => `<button type="button" data-stufe="${s.id}" class="${s.basal || s.themen.some((t) => t.datei) ? '' : 'ohne'}" aria-pressed="${s.id === Z.stufe}">${s.id}</button>`).join('');
}
function zeigeThemen() {
  const s = stufe();
  $('#themen').innerHTML = `<button type="button" class="basal" ${s.basal ? `data-oeffne="${s.basal}"` : 'disabled'} aria-current="${!!s.basal && s.basal === Z.datei}">${icon('mischen')}<b>Basal</b></button>`
    + s.themen.map((t) => {
      if (!t.datei) return `<p class="folgt">${esc(t.name)}</p>`;
      const offen = t.datei === Z.datei, d = WARMUP.themen[t.datei];
      return `<button type="button" class="thema" data-oeffne="${t.datei}" aria-expanded="${offen}">${esc(t.name)}</button>`
        + (offen ? `<div class="unter">${d.unterthemen.map((u) => `<button type="button" data-oeffne="${t.datei}/${u.id}" aria-current="${u.id === Z.unter}">${esc(u.name)}${u.n ? `<span class="niveau">${u.n}</span>` : ''}</button>`).join('')}</div>` : '');
    }).join('');
}
function zeigeSaetze() {
  const ziel = $('#saetze');
  if (!Z.datei) { ziel.innerHTML = '<p class="leer">Thema der letzten Stunde oder Basal wählen.</p>'; return; }
  const u = unterthema(Z.datei, Z.unter);
  ziel.innerHTML = `<div class="saetze-kopf"><h2>${esc(u.name)}${u.n ? `<span class="niveau">${u.n}</span>` : ''}</h2>${WARMUP.themen[Z.datei].hinweis ? `<span class="leise">${WARMUP.themen[Z.datei].hinweis}</span>` : ''}<button type="button" id="loes" class="schalter" aria-pressed="${Z.loesungen}">${icon('auge')}Lösungen</button></div>`
    + u.saetze.map((satzA, s) => {
      const ks = satzA.map((_, a) => `${Z.datei}/${Z.unter}/${s}/${a}`), alle = ks.every((k) => Z.wahl.includes(k));
      const zuletzt = ks.map((k) => Z.gezeigt[k]).filter(Boolean).sort().at(-1);
      return `<div class="satz"><button type="button" class="satz-kopf" data-satz="${s}" aria-pressed="${alle}"><span class="kasten">${icon('haken')}</span><b>Vorschlag ${s + 1}</b>
        <span class="leise">${zahl(summe(ks))} min${zuletzt ? ` | gezeigt ${zuletzt.slice(8, 10)}.${zuletzt.slice(5, 7)}.` : ''}</span></button>
        ${satzA.map((x, a) => `<button type="button" class="aufgabe" data-key="${ks[a]}" aria-pressed="${Z.wahl.includes(ks[a])}"><span class="kasten">${icon('haken')}</span>
          <span class="inhalt">${x.t ? `<span class="tag">${esc(x.t)}</span>` : ''}<span>${satz(x.a)}</span>${wahlHtml(x)}${Z.loesungen ? `<span class="loesung">${loesungHtml(x)}</span>` : ''}</span>${x.bild ? zeichnung(x.bild) : ''}</button>`).join('')}</div>`;
    }).join('');
}
const wahlHtml = (x) => x.wahl ? `<span class="optionen">${x.wahl.map((o, i) => `<span class="fest"><b>${'ABCD'[i]}</b> ${satz(o)}</span>`).join('')}</span>` : '';
const loesungHtml = (x) => `<b>${satz(x.l)}</b>${x.w ? ` <span class="weg">${satz(x.w)}</span>` : ''}`;

function zeigeLeiste() {
  const n = Z.wahl.length, dauer = summe(Z.wahl), zuLang = dauer > minuten(0);
  $('#leiste').innerHTML = `<div class="stand"><button type="button" id="leeren" class="rund" ${n ? '' : 'disabled'} aria-label="Auswahl leeren" title="Auswahl leeren">${icon('zu')}</button>
      <span><b>${n} ${n === 1 ? 'Aufgabe' : 'Aufgaben'}</b><span class="${zuLang ? 'lang' : 'leise'}">${zahl(dauer)} min Bedarf</span></span></div>
    <div class="segment modi" role="group" aria-label="Ablauf">${Object.entries(MODI).map(([k, m]) => `<button type="button" data-modus="${k}" aria-pressed="${k === Z.modus}" title="${m.titel}">${icon(m.icon)}${m.name}</button>`).join('')}</div>
    <div class="zeiten">${MODI[Z.modus].phasen.map(([ic, name], i) => `<span class="zeit" title="${name}">${icon(ic)}<button type="button" data-zeit="${i}" data-um="-1" aria-label="${name}: 1 Minute weniger">${icon('minus')}</button><b>${minuten(i)}</b><button type="button" data-zeit="${i}" data-um="1" aria-label="${name}: 1 Minute mehr">${icon('plus')}</button></span>`).join('')}</div>
    <button type="button" id="start" ${n ? '' : 'disabled'}>${icon('start')}Start</button>`;
}
function zeigeWahl() { zeigeKopf(); zeigeThemen(); zeigeSaetze(); zeigeLeiste(); }
function auswahlAnzeigen() {
  document.querySelectorAll('[data-key]').forEach((e) => e.setAttribute('aria-pressed', Z.wahl.includes(e.dataset.key)));
  document.querySelectorAll('[data-satz]').forEach((e) => e.setAttribute('aria-pressed', satzKeys(e.dataset.satz).every((k) => Z.wahl.includes(k))));
  zeigeLeiste();
}
const satzKeys = (s) => unterthema(Z.datei, Z.unter).saetze[s].map((_, a) => `${Z.datei}/${Z.unter}/${s}/${a}`);

$('#wahl').addEventListener('click', (ev) => {
  const e = ev.target.closest('button');
  if (!e) return;
  const d = e.dataset;
  if (d.fach || d.stufe) {
    if (d.fach) { Z.fach = d.fach; if (!stufe()) Z.stufe = '9'; } else Z.stufe = d.stufe;
    Z.datei = null; zeigeWahl();
  } else if (d.oeffne) oeffnen(...d.oeffne.split('/'));
  else if (d.key) { Z.wahl = Z.wahl.includes(d.key) ? Z.wahl.filter((k) => k !== d.key) : [...Z.wahl, d.key]; auswahlAnzeigen(); }
  else if (d.satz) {
    const ks = satzKeys(d.satz), alle = ks.every((k) => Z.wahl.includes(k));
    Z.wahl = Z.wahl.filter((k) => !ks.includes(k)).concat(alle ? [] : ks); auswahlAnzeigen();
  } else if (d.modus) { Z.modus = d.modus; zeigeLeiste(); }
  else if (d.zeit) {
    const z = MODI[Z.modus].phasen.map((_, i) => minuten(i));
    z[d.zeit] = Math.min(30, Math.max(1, z[d.zeit] + +d.um)); Z.zeiten[Z.modus] = z; schreib('zeiten', Z.zeiten); zeigeLeiste();
    $(`[data-zeit="${d.zeit}"][data-um="${d.um}"]`).focus();
  } else if (e.id === 'leeren') { Z.wahl = []; auswahlAnzeigen(); }
  else if (e.id === 'loes') { Z.loesungen = !Z.loesungen; const y = $('#saetze').scrollTop; zeigeSaetze(); $('#saetze').scrollTop = y; }
  else if (e.id === 'hell') themaWechseln();
  else if (e.id === 'start') schauStarten();
});

function themaSetzen(t) { if (t) document.documentElement.dataset.thema = t; }
function themaWechseln() {
  const dunkel = getComputedStyle(document.documentElement).getPropertyValue('--dunkel').trim() === '1';
  themaSetzen(dunkel ? 'hell' : 'dunkel'); schreib('thema', dunkel ? 'hell' : 'dunkel');
}

/* ---------- Beamer ---------- */
let S = null, takt = 0, sperre = null, audio = null;
const rest = () => S.laeuft ? Math.max(0, S.ende - Date.now()) : S.rest;
const phasen = () => MODI[Z.modus].phasen;
const besprechen = () => S.phase === phasen().length - 1;

function schauStarten() {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* nur Safari */ }
  audio.resume().catch(() => {});
  S = { offen: new Set() };
  $('#wahl').hidden = true; $('#schau').hidden = false;
  phaseSetzen(0);
  clearInterval(takt); takt = setInterval(uhrZeigen, 200);
  wach();
}
function schauEnde() {
  clearInterval(takt);
  if (besprechen()) Z.wahl = [];
  S = null; sperre?.release().catch(() => {}); sperre = null;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  $('#schau').hidden = true; $('#schau').innerHTML = ''; $('#wahl').hidden = false; zeigeWahl();
}
function phaseSetzen(p) {
  S.phase = p; S.rest = minuten(p) * 60000; S.ende = Date.now() + S.rest; S.laeuft = true; S.dauer = S.rest; S.gong = false;
  if (besprechen()) {
    const heute = new Date(), tag = `${heute.getFullYear()}-${String(heute.getMonth() + 1).padStart(2, '0')}-${String(heute.getDate()).padStart(2, '0')}`;
    Z.wahl.forEach((k) => { Z.gezeigt[k] = tag; }); schreib('gezeigt', Z.gezeigt);
  }
  $('#ansage').textContent = phasen()[p][1];
  schauBauen();
}
function schauBauen() {
  const b = besprechen(), knopf = (id, ic, t) => `<button type="button" class="rund" id="${id}" aria-label="${t}" title="${t}">${icon(ic)}</button>`;
  const naechste = phasen()[S.phase + 1], alle = S.offen.size === Z.wahl.length;
  $('#schau').innerHTML = `<header><ol class="phasen">${phasen().map(([ic, name], i) => `<li class="${i === S.phase ? 'jetzt' : i < S.phase ? 'vorbei' : ''}" ${i === S.phase ? 'aria-current="step"' : ''}>${icon(ic)}<span>${name}</span></li>`).join('')}</ol>
      <div id="uhr" role="timer"></div></header><div id="balken"><i></i></div>
    <ol id="tafel" class="${b ? 'loest' : ''}">${Z.wahl.map((k, i) => {
      const x = aufgabe(k), auf = S.offen.has(k);
      return `<li${x.bild?.tabelle && x.bild.tabelle.reduce((m, z) => Math.max(m, z.join('  ').length), 0) > 34 ? ' class="breit"' : ''}><span class="nr">${'abcdefghijklmnopqrstuvwxyz'[i] ?? i + 1})</span><div class="inhalt"><div>${satz(x.a)}</div>${wahlHtml(x)}
        ${b ? `<button type="button" class="loesung ${auf ? 'auf' : ''}" data-zeig="${k}" aria-label="${auf ? '' : 'Lösung zeigen'}" ${auf ? 'disabled' : ''}><span ${auf ? '' : 'aria-hidden="true"'}>${loesungHtml(x)}</span></button>` : ''}</div>${x.bild ? zeichnung(x.bild) : ''}</li>`;
    }).join('')}</ol>
    <footer>${knopf('ende', 'zu', 'Zurück zur Auswahl')}<button type="button" class="rund" id="zurueck" aria-label="Phase zurück" title="Phase zurück" ${S.phase ? '' : 'disabled'}>${icon('rueck')}</button><span class="fueller leise">${esc([...new Set(Z.wahl.map((k) => WARMUP.themen[k.split('/')[0]].hinweis).filter(Boolean))].join(', '))}</span>
      ${knopf('minus', 'minus', '1 Minute weniger')}${knopf('pause', 'halt', 'Pause')}${knopf('mehr', 'plus', '1 Minute mehr')}<span class="fueller"></span>
      ${knopf('ton', Z.ton ? 'laut' : 'stumm', 'Gong an | aus')}${document.fullscreenEnabled ? knopf('voll', 'vollbild', 'Vollbild') : ''}
      ${naechste ? `<button type="button" id="weiter">${naechste[1]}${icon('vor')}</button>` : alle ? `<button type="button" id="weiter">Fertig${icon('haken')}</button>` : `<button type="button" id="weiter">${icon('auge')}Alle Lösungen</button>`}</footer>`;
  uhrZeigen(); einpassen();
}
function uhrZeigen() {
  if (!S) return;
  const r = rest(), s = Math.ceil(r / 1000);
  $('#uhr').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  $('#uhr').classList.toggle('um', r <= 0);
  $('#balken i').style.transform = `scaleX(${Math.min(1, r / S.dauer)})`;
  const p = $('#pause'), art = S.laeuft ? 'halt' : 'start';
  if (p.dataset.art !== art) { p.dataset.art = art; p.innerHTML = icon(art); p.title = S.laeuft ? 'Pause' : 'Weiter'; p.setAttribute('aria-label', p.title); }
  if (r <= 0 && !S.gong) { S.gong = true; gong(); }
}
/* Größte Schrift, bei der alles auf die Tafel passt */
function einpassen() {
  const t = $('#tafel');
  if (!t) return;
  let lo = Math.min(innerHeight, innerWidth) * .03, hi = Math.min(innerHeight * .075, innerWidth * .06);
  const spalten = [...t.querySelectorAll('.inhalt')];
  const passt = (g) => { t.style.fontSize = g + 'px'; return t.scrollHeight <= t.clientHeight + 1 && t.scrollWidth <= t.clientWidth + 1 && spalten.every((e) => e.scrollWidth <= e.clientWidth + 2); };
  t.style.overflow = 'hidden'; // sonst ändert die Bildlaufleiste beim Messen die Breite
  if (passt(hi)) return;
  while (hi - lo > .5) { const m = (lo + hi) / 2; passt(m) ? lo = m : hi = m; }
  if (!passt(lo)) t.style.overflow = '';
}
function gong() {
  if (!Z.ton || !audio) return;
  audio.resume().catch(() => {});
  const t = audio.currentTime + .03;
  for (const [f, laut, dauer] of [[262, .5, 2.4], [524, .3, 1.8], [786, .16, 1.2], [1088, .1, .7]]) {
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = f;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dauer);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dauer);
  }
}
async function wach() {
  if (!S || !navigator.wakeLock || document.visibilityState !== 'visible') return;
  try { const s = await navigator.wakeLock.request('screen'); if (S) sperre = s; else s.release(); } catch { /* ohne weiter */ }
}
const pausieren = () => { if (S.laeuft) { S.rest = rest(); S.laeuft = false; } else if (S.rest > 0) { S.ende = Date.now() + S.rest; S.laeuft = true; } uhrZeigen(); };
const zeitUm = (min) => {
  const r = Math.max(0, rest() + min * 60000);
  if (r > 0 && rest() <= 0) S.laeuft = true;
  S.rest = r; S.ende = Date.now() + r; S.dauer = Math.max(S.dauer, r); if (r > 0) S.gong = false; uhrZeigen();
};
function weiter() {
  if (!besprechen()) phaseSetzen(S.phase + 1);
  else if (S.offen.size < Z.wahl.length) { S.offen = new Set(Z.wahl); schauBauen(); } else schauEnde();
}
$('#schau').addEventListener('click', (ev) => {
  const e = ev.target.closest('button');
  if (!e) return;
  if (e.dataset.zeig) { S.offen.add(e.dataset.zeig); schauBauen(); return; }
  ({ ende: schauEnde, zurueck: () => phaseSetzen(S.phase - 1), weiter, pause: pausieren, mehr: () => zeitUm(1), minus: () => zeitUm(-1),
    ton: () => { Z.ton = !Z.ton; schreib('ton', Z.ton); e.innerHTML = icon(Z.ton ? 'laut' : 'stumm'); if (Z.ton) gong(); },
    voll: () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}) })[e.id]?.();
});
addEventListener('keydown', (ev) => {
  if (!S || ev.repeat) return;
  if (ev.key === 'ArrowRight' || ev.key === 'PageDown') { ev.preventDefault(); if (!(besprechen() && S.offen.size === Z.wahl.length)) weiter(); }
  else if ((ev.key === 'ArrowLeft' || ev.key === 'PageUp') && S.phase) { ev.preventDefault(); phaseSetzen(S.phase - 1); }
  else if (ev.key === ' ' && !ev.target.closest('button')) { ev.preventDefault(); pausieren(); }
});
addEventListener('resize', () => S && einpassen());
document.addEventListener('visibilitychange', wach);
document.fonts?.ready.then(() => S && einpassen());

/* ---------- Start ---------- */
$('#hell').innerHTML = icon('hell');
themaSetzen(lies('thema', null));
{
  const [datei, unter] = decodeURIComponent(location.hash.slice(1)).split('/');
  for (const f of WARMUP.katalog) for (const s of f.stufen) if (datei && (s.basal === datei || s.themen.some((t) => t.datei === datei))) { Z.fach = f.id; Z.stufe = s.id; oeffnen(datei, unter); }
}
zeigeWahl();

/* Misst alle Vorschläge in der aktuellen Fenstergröße. In der Konsole der laufenden Seite (über http):
   s = document.createElement('script'); s.src = 'werkzeug/umbruch.js'; document.head.append(s)
   dann: await messen()  oder  await messen(['m7-prozente'])
   Meldet Überlauf, kleine Schrift (Anteil der kürzeren Bildseite in %), Formelfehler, zu breite Formeln und überlappende Beschriftungen. */
'use strict';
// teil: [1, 3] misst nur das erste Drittel der Themen
async function messen(dateien, grenze = 3.6, teil = [1, 1]) {
  const alle = WARMUP.katalog.flatMap((f) => f.stufen.flatMap((s) => [...s.themen.map((t) => t.datei), s.basal]));
  const funde = [], statistik = { vorschlaege: 0, min: 99, mittel: 0, fehlt: [] }, ton = Z.ton, merk = Z.gezeigt; let summeG = 0, n = 0;
  Z.gezeigt = {}; Z.ton = false; const speicher = schreibAus();
  for (const d of (dateien || alle).filter((_, i) => i % teil[1] === teil[0] - 1)) {
    try { await laden(d); } catch { statistik.fehlt.push(d); continue; }
    for (const u of WARMUP.themen[d].unterthemen) for (let s = 0; s < u.saetze.length; s++) {
      const ort = `${d}/${u.id}/${s}`; statistik.vorschlaege++;
      Z.wahl = u.saetze[s].map((_, a) => `${ort}/${a}`); Z.modus = 'einzel';
      document.querySelector('#wahl').hidden = true; document.querySelector('#schau').hidden = false;
      for (const p of [0, 1]) {
        S = { offen: new Set(p ? Z.wahl : []), phase: p, rest: 6e4, ende: Date.now() + 6e4, dauer: 6e4, laeuft: false, gong: true };
        schauBauen();
        const t = document.querySelector('#tafel'), g = parseFloat(t.style.fontSize) / Math.min(innerHeight, innerWidth) * 100, art = p ? 'Lösung' : 'Frage';
        summeG += g; n++; statistik.min = Math.min(statistik.min, g);
        if (t.scrollHeight > t.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1) funde.push(`${ort} ${art}: Überlauf`);
        else if (g < grenze) funde.push(`${ort} ${art}: Schrift ${g.toFixed(1)} %`);
        if (t.querySelector('.katex-error')) funde.push(`${ort} ${art}: Formelfehler`);
        for (const e of t.querySelectorAll('.katex-html [style*="color"]')) if (/cc0000/.test(e.getAttribute('style'))) { funde.push(`${ort}: unbekannter Befehl`); break; }
        for (const e of t.querySelectorAll('.inhalt')) if (e.scrollWidth > e.clientWidth + 2) funde.push(`${ort} ${art}: Formel zu breit`);
        if (!p) for (const b of t.querySelectorAll('svg.bild')) {
          const k = [...b.querySelectorAll('text')].map((x) => [x.textContent, x.getBBox()]);
          for (let i = 0; i < k.length; i++) for (let j = 0; j < i; j++) {
            const [q, r] = [k[i][1], k[j][1]], x = Math.min(q.x + q.width, r.x + r.width) - Math.max(q.x, r.x), y = Math.min(q.y + q.height, r.y + r.height) - Math.max(q.y, r.y);
            if (x > .12 && y > .5) funde.push(`${ort}: Beschriftung „${k[i][0]}“ auf „${k[j][0]}“`);
          }
        }
      }
    }
  }
  speicher(); Z.gezeigt = merk; Z.ton = ton; Z.wahl = []; S = null;
  document.querySelector('#schau').hidden = true; document.querySelector('#wahl').hidden = false; zeigeWahl();
  statistik.mittel = +(summeG / n).toFixed(2); statistik.min = +statistik.min.toFixed(2);
  return { fenster: `${innerWidth}x${innerHeight}`, ...statistik, funde };
}
/* Während der Messung nichts im Browser speichern */
function schreibAus() { const alt = Storage.prototype.setItem; Storage.prototype.setItem = () => {}; return () => { Storage.prototype.setItem = alt; }; }
/* Alle Zeichnungen der Themen auf einen Blick, zum Ansehen: await bilder(['m7-winkel']) */
async function bilder(dateien, von = 0, bis = 999) {
  let h = [];
  for (const d of dateien) { await laden(d); for (const u of WARMUP.themen[d].unterthemen) u.saetze.forEach((s, i) => s.forEach((x, a) => { if (x.bild) h.push(`<div style="max-width:300px"><small>${d.split('-')[1]}/${u.id}/${i}/${a}</small><div style="font-size:16px;margin:6px 0 10px">${zeichnung(x.bild)}</div><div style="font-size:13px;line-height:1.3">${satz(x.a)} <b>${satz(x.l)}</b></div></div>`); })); }
  document.body.innerHTML = `<div style="background:var(--flaeche);display:flex;flex-wrap:wrap;gap:18px 30px;padding:14px;align-items:flex-start">${h.slice(von, bis).join('')}</div>`;
  document.documentElement.style.overflow = document.body.style.overflow = 'auto'; return h.length;
}

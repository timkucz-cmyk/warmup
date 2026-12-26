/* Formeln und Zeichnungen. Alle Maße der Zeichnungen in em, sie wachsen mit der Schrift. */
'use strict';
const esc = (s) => String(s).replace(/[&<>"]/g, (z) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));

/* Einheiten: Zahl, Leerzeichen, Einheit. „5 m/s^2“ wird als Bruch gesetzt. */
const EINH = '(?:°C|[munpkhMGT]?(?:eV|Hz|Pa|Bq|Sv|Wh|Vs|Ws|Js|As|[NJWVAΩCFTH])|µ[mgslCAFTHVN]|µSv|[cdmnkp]?m|[mnp]s|min|k?g|mg|m?l|[a-z]?bar|Nm|dB|rad|mol|ha|ct|LE|FE|VE|[tahsKu€%])';
const EINHEIT = new RegExp(`([\\d})]|\\\\pi|\\\\text\\{Mio\\.\\}) (${EINH}(?:\\^(?:\\d|\\{-?\\d+\\}))?)(?:/(${EINH}(?:\\^\\d)?))?(?![a-zA-Zµ])`, 'g');
const einh = (e) => e.replace(/^[^\^]+/, (t) => t === '°C' ? '{}^\\circ\\text{C}' : t.replace(/^(.*?)(Ω)?$/, (_, v, o) => (v ? `\\text{${v.replace('%', '\\%')}}` : '') + (o ? '\\Omega' : ''))).replace(/\\text\{µ(.*?)\}/, '\\text{μ$1}');
/* Einheit ohne Zahl, z. B. $m/s$ oder $cm^2$ */
const NUR_EINHEIT = /^(?:[cdkmn]m(?:\^\d)?|m\^[23]|kg|k?m\/[sh](?:\^2)?|m\^3\/[sh]|l\/min|N\/(?:kg|C|m|cm\^2|m\^2)|V\/m|k?g\/(?:cm|dm|m)\^3|Vs|Js|As|Ws|Nm|k?Wh|[kMG]?eV|[kMGmhn](?:N|J|W|V|A|Pa|Hz|T|C|F)|Hz|Pa|°C|µ[mCF]|k?Ω)$/;
function tex(s) {
  if (NUR_EINHEIT.test(s)) return tex('0 ' + s).slice(3);
  return s
    .replace(EINHEIT, (_, z, e, n) => `${z}\\,${n ? `\\frac{${einh(e)}}{${einh(n)}}` : einh(e)}`)
    .replace(/\\vek\{([^{}]*(?:\{[^{}]*\}[^{}]*)*)\}/g, (_, v) => `{\\def\\arraystretch{.82}\\begin{pmatrix}${v.replace(/;/g, '\\\\')}\\end{pmatrix}}`)
    .replace(/(\d),(\d)/g, '$1{,}$2').replace(/°/g, '^\\circ').replace(/\\frac/g, '\\dfrac')
    .replace(/(?<![\d.}])\d{5,}/g, (z) => z.replace(/\B(?=(\d{3})+$)/g, '\\,')); // 12 500 mit schmalem Abstand
}
/* $…$ ist Formel, **…** fett. Satzzeichen bleiben an der Formel, Formeln brechen nicht um. */
function satz(s) {
  return String(s).split(/([(„]?\$[^$]+\$[.,;:?!“)]*)/g).map((t, i) => {
    if (i % 2) {
      const [, vor, f, nach] = t.match(/^([(„]?)\$([^$]+)\$(.*)$/);
      return `<span class="fest">${vor}${katex.renderToString(tex(f), { throwOnError: false, strict: 'ignore' })}${nach}</span>`;
    }
    return esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  }).join('');
}

/* Beschriftung in Zeichnungen: $\alpha$, $F_1$ */
const ZEICHEN = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', varphi: 'φ', phi: 'φ', lambda: 'λ', omega: 'ω', pi: 'π', Delta: 'Δ', Phi: 'Φ', psi: 'ψ', Omega: 'Ω', cdot: '·' };
const glatt = (s) => String(s).replace(/\$/g, '').replace(/\\([a-zA-Z]+) ?/g, (_, z) => ZEICHEN[z] || z).replace(/_\{?(\d+)\}?/g, (_, z) => [...z].map((c) => '₀₁₂₃₄₅₆₇₈₉'[c]).join('')).replace(/\^2/g, '²').replace(/\^3/g, '³').replace(/-/g, '−');

function zeichnung(b) {
  if (b.tabelle) return `<table class="bild tabelle">${b.tabelle.map((z) => `<tr>${z.map((c, i) => `<${i ? 'td' : 'th'}>${satz(c)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table>`;
  const teile = [];
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const n = (z) => +z.toFixed(3);
  const rand = (x, y, r = 0) => { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); };
  const linie = (p, q, k) => { rand(...p, .08); rand(...q, .08); teile.push(`<line class="${k}" x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(q[0])}" y2="${n(q[1])}"/>`); };
  const text = (x, y, s, k = '') => {
    const t = glatt(s);
    const br = (t.replace(/_\{?|\}/g, '').length * .5 + .1) * (k === 'zahl' ? .7 : 1);
    if (!b.flaeche) k += ' halo'; // Linien hinter der Schrift aussparen
    rand(x, y, .45); rand(x - br / 2, y); rand(x + br / 2, y);
    teile.push(`<text class="${/^[a-zA-Zα-ω]([₀-₉]*|_.+)$/.test(t) && !/gerade/.test(k) ? 'var' : ''} ${k}" x="${n(x)}" y="${n(y)}" dy=".34em">${(/gerade|zahl/.test(k) || / /.test(t) || !/[a-zα-ω]/.test(t) || /_/.test(t) || t.length < 2 || /[A-Za-zÄÖÜäöüß]{3}/.test(t) ? esc(t).replace(/ /g, /gerade/.test(k) ? '\u00a0' : '\u202f') : esc(t).replace(/[a-zα-ω]/g, '<tspan class="var">$&</tspan>')).replace(/_\{?([A-Za-z,]+)\}?/, '<tspan dy=".25em" font-size=".7em">$1</tspan>')}</text>`);
  };
  const spitze = (x, y, w, k = '') => teile.push(`<path class="spitze ${k}" transform="translate(${n(x)} ${n(y)}) rotate(${n(w)})" d="M.3 0L-.12 .16L-.12 -.16z"/>`);
  const punkt = (p, k = '') => { rand(...p, .15); teile.push(`<circle class="spitze ${k}" cx="${n(p[0])}" cy="${n(p[1])}" r=".13"/>`); };
  const kette = (ps, k) => { ps.forEach((p) => rand(...p, .08)); teile.push(`<polyline class="${k}" points="${ps.map((p) => p.map(n).join(',')).join(' ')}"/>`); };
  const dez = (z) => String(+z.toFixed(6)).replace('.', ',');
  if (b.graph) {
    /* x, y: Bereich in Werten; ex, ey: Wert je Kästchen; nx, ny: Achsennamen */
    const { x: [ax, bx], y: [ay, by], ex = 1, ey = 1, nx, ny, geraden = [], f = [], linien = [], punkte = {}, flaeche } = b.graph;
    const cx = (bx - ax) / ex, cy = (by - ay) / ey, e = Math.min(1.05, 8.6 / cx, 5.6 / cy);
    const P = (x, y) => [x / ex * e, -y / ey * e], ox = Math.max(ax, 0), oy = Math.max(ay, 0);
    if (flaeche) { // Fläche zwischen f[0] und f[1] bzw. x-Achse
      const [von, bis] = flaeche, unten = f[1] || (() => 0), xs = Array.from({ length: 41 }, (_, i) => von + (bis - von) * i / 40);
      teile.push(`<polygon points="${[...xs.map((x) => P(x, f[0](x))), ...xs.reverse().map((x) => P(x, unten(x)))].map((p) => p.map(n).join(',')).join(' ')}"/>`);
    }
    for (let i = 0; i <= cx + 1e-9; i++) linie(P(ax + i * ex, ay), P(ax + i * ex, by), 'gitter');
    for (let i = 0; i <= cy + 1e-9; i++) linie(P(ax, ay + i * ey), P(bx, ay + i * ey), 'gitter');
    const E = P(bx, oy), O = P(ox, by);
    linie(P(ax, oy), [E[0] + .42, E[1]], 'achse'); linie(P(ox, ay), [O[0], O[1] - .42], 'achse');
    spitze(E[0] + .42, E[1], 0); spitze(O[0], O[1] - .42, -90);
    if (nx) text(E[0] + .7 + glatt(nx).length * .2, E[1], nx, 'zahl gerade'); else text(E[0] + .47, E[1] + .58, 'x');
    if (ny) text(O[0] + .35 + glatt(ny).length * .2, O[1] - .55, ny, 'zahl gerade'); else text(O[0] - .52, O[1] - .16, 'y');
    const kurven = [];
    for (const g of f) {
      let teil = [];
      const raus = () => { if (teil.length > 1) kurven.push(teil); teil = []; };
      for (let i = 0; i <= 240; i++) { const x = ax + (bx - ax) * i / 240, y = g(x); if (Number.isFinite(y) && y >= ay - 1e-9 && y <= by + 1e-9) teil.push(P(x, y)); else raus(); }
      raus();
    }
    for (const [m, c] of geraden) {
      const xs = [ax, bx, ...(m ? [(ay - c) / m, (by - c) / m] : [])].filter((x) => x >= ax && x <= bx && m * x + c >= ay - 1e-9 && m * x + c <= by + 1e-9).sort((p, q) => p - q);
      kurven.push([P(xs[0], m * xs[0] + c), P(xs.at(-1), m * xs.at(-1) + c)]);
    }
    for (const l of linien) kurven.push(l.map((p) => P(...p)));
    /* Achsenzahlen: auf die andere Seite der Achse, wenn dort eine Kurve läuft */
    const frei = (x, y, w) => !kurven.some((k) => k.some((p, i) => i && Array.from({ length: 13 }, (_, j) => j / 12).some((t) => Math.abs(k[i - 1][0] + (p[0] - k[i - 1][0]) * t - x) < w && Math.abs(k[i - 1][1] + (p[1] - k[i - 1][1]) * t - y) < .3)));
    const breite = (z) => (dez(z).length * .5 + .1) * .72;
    const zahl = (z, orte) => { const o = orte.find(([x, y]) => frei(x, y, breite(z) / 2)) || orte[0]; text(...o, dez(z), 'zahl'); };
    const sx = Math.max(1, Math.ceil(Math.max(...Array.from({ length: Math.round(cx) + 1 }, (_, i) => breite(ax + i * ex) + .13)) / e)), sy = Math.max(1, Math.ceil(.62 / e));
    for (let i = 0; i <= cx + 1e-9; i++) { const x = ax + i * ex, r = Math.round(x / ex), [u, v] = P(x, oy); if (Math.abs(x) > 1e-9 && r % sx === 0 && (nx ? true : i && i < cx)) zahl(x, [[u, v + .44], [u, v - .44]]); }
    for (let i = 0; i <= cy + 1e-9; i++) { const y = ay + i * ey, r = Math.round(y / ey), [u, v] = P(ox, y), w = .27 + dez(y).length * .17; if (Math.abs(y) > 1e-9 && r % sy === 0 && (ny ? true : i && i < cy)) zahl(y, [[u - w, v], [u + w, v]]); }
    for (const k of kurven) kette(k, 'graph');
    for (const [k, p] of Object.entries(punkte)) {
      const [u, v] = P(...p), w = glatt(k).length * .25 + .25; punkt([u, v], 'rot');
      const [ux, uy] = P(ox, oy), orte = [[u + w, v - .55], [u - w, v - .55], [u + w, v + .6], [u - w, v + .6], [u, v - .85]], gut = orte.filter(([x, y]) => frei(x, y, w * .8));
      if (k.trim()) text(...(gut.find(([x, y]) => !(x > ux - 1.2 && x < ux + .3) && !(y > uy - .3 && y < uy + .9)) || gut[0] || orte[0]), k);
    }
  } else if (b.strahl) {
    const { von, bis, schritt = 1, teil = 1, zahlen, marken = {} } = b.strahl, l = 10.5, X = (z) => (z - von) / (bis - von) * l;
    linie([-.3, 0], [l + .5, 0], 'achse'); spitze(l + .5, 0, 0);
    const alle = Math.round((bis - von) / schritt * teil);
    for (let i = 0; i <= alle; i++) {
      const z = von + i * schritt / teil, gross = i % teil === 0; linie([X(z), gross ? -.3 : -.17], [X(z), gross ? .3 : .17], gross ? 'achse' : 'strich');
      if (zahlen ? zahlen.some((q) => Math.abs(q - z) < 1e-9) : gross) text(X(z), .75, dez(z), 'zahl');
    }
    for (const [k, z] of Object.entries(marken)) { linie([X(z), -.85], [X(z), -.05], 'graph'); spitze(X(z), -.3, 90, 'rot'); text(X(z), -1.25, k); }
  } else if (b.saeulen) {
    const { werte, schritt = 1, ny } = b.saeulen, ks = Object.entries(werte), max = Math.ceil(Math.max(...ks.map((k) => k[1])) / schritt), e = Math.min(1, 4.6 / max), sp = Math.min(Math.max(1.8, ...ks.map(([k]) => glatt(k).length * .4 + .35)), 11.5 / ks.length);
    for (let i = 0; i <= max; i++) { linie([0, -i * e], [ks.length * sp + .3, -i * e], i ? 'gitter' : 'achse'); if (e > .55 || i % 2 === 0) text(-.25 - dez(i * schritt).length * .17, -i * e, dez(i * schritt), 'zahl'); }
    linie([0, 0], [0, -max * e - .3], 'achse');
    if (ny) text(glatt(ny).length * .2, -max * e - .6, ny, 'zahl gerade');
    ks.forEach(([k, z], i) => { teile.push(`<rect class="voll" x="${n((i + .25) * sp)}" y="${n(-z / schritt * e)}" width="${n(sp * .6)}" height="${n(z / schritt * e)}"/>`); text((i + .55) * sp, .5, k, 'zahl gerade'); });
  } else if (b.bruch) {
    const [sp, ze, voll] = b.bruch, e = Math.min(1.2, 7.5 / sp, 4 / ze);
    for (let i = 0; i < sp * ze; i++) { const x = i % sp * e, y = Math.floor(i / sp) * e; rand(x, y, .05); rand(x + e, y + e, .05); teile.push(`<rect class="${i < voll ? 'voll' : 'leer-feld'}" x="${n(x)}" y="${n(y)}" width="${n(e)}" height="${n(e)}"/>`); }
  } else if (b.kreis) {
    /* kreis: [[Name, Winkel, voll?], …]; Winkel in Grad, Start oben, im Uhrzeigersinn */
    const r = 2.1; let w = -90; rand(0, 0, r + .05);
    for (const [k, g, voll] of b.kreis) {
      const Q = (a, q = r) => [Math.cos(a * Math.PI / 180) * q, Math.sin(a * Math.PI / 180) * q], [p, q] = [Q(w), Q(w + g)];
      teile.push(`<path class="${voll ? 'voll' : 'leer-feld'}" d="M0 0L${p.map(n)}A${r} ${r} 0 ${g > 180 ? 1 : 0} 1 ${q.map(n)}Z"/>`);
      if (k) text(...Q(w + g / 2, r * .62), k, 'zahl gerade frei'); w += g;
    }
  } else if (b.baum) {
    /* baum: [[Name, Wahrscheinlichkeit, Äste?], …] */
    const bruch = /\/\S/.test(JSON.stringify(b.baum)), dx = 3.3, dy = bruch ? 2.25 : 1.5; let blatt = 0;
    const ast = (liste, tiefe) => liste.map(([name, p, kinder]) => { const u = kinder ? ast(kinder, tiefe + 1) : null; const y = u ? (u[0].y + u.at(-1).y) / 2 : blatt++ * dy; return { name, p, u, y, x: tiefe * dx }; });
    const wurzel = ast(b.baum, 1), male = (x, y, us) => us.forEach((k) => {
      linie([x, y], [k.x - .5, k.y], 'strich');
      const mx = x + (k.x - .5 - x) * .62, my = y + (k.y - y) * .62, m = /^(.+)\/(.+)$/.exec(k.p);
      if (m) { teile.push(`<rect class="grund" x="${n(mx - .3)}" y="${n(my - .62)}" width=".6" height="1.24"/>`); text(mx, my - .33, m[1], 'zahl'); text(mx, my + .37, m[2], 'zahl'); linie([mx - .26, my], [mx + .26, my], 'strich'); } else if (k.p) text(mx, my, k.p, 'zahl');
      text(k.x, k.y, k.name, 'gerade'); if (k.u) male(k.x + .5, k.y, k.u);
    });
    male(0, (wurzel[0].y + wurzel.at(-1).y) / 2, wurzel);
  } else if (b.schaltung) {
    /* schaltung: { quelle: '12 V', reihe: [...] } oder parallel: [...]; Bauteil 'R:Text' Widerstand, 'L:Text' Lampe, 'A:' 'V:' 'M:' Messgerät/Motor, 'S:' offener Schalter, 'D:' Draht */
    const { quelle = '', reihe, parallel } = b.schaltung;
    const teil = (z, x, y) => {
      const [art, name] = [z[0], z.slice(2)];
      if (art === 'R') teile.push(`<rect class="bauteil" x="${n(x - .7)}" y="${n(y - .3)}" width="1.4" height=".6"/>`);
      else if (art === 'S') { teile.push(`<rect class="grund" x="${n(x - .6)}" y="${n(y - .1)}" width="1.2" height=".2"/>`); linie([x - .6, y], [x + .5, y - .5], 'strich'); }
      else if (art !== 'D') { teile.push(`<circle class="bauteil" cx="${n(x)}" cy="${n(y)}" r=".5"/>`); if (art === 'L') { linie([x - .35, y - .35], [x + .35, y + .35], 'strich'); linie([x - .35, y + .35], [x + .35, y - .35], 'strich'); } else text(x, y, art, 'zahl gerade frei'); }
      if (name) text(x, y - .95, name, 'gerade klein');
    };
    const batterie = (x, y) => { teile.push(`<rect class="grund" x="${n(x - .16)}" y="${n(y - .6)}" width=".32" height="1.2"/>`); linie([x - .16, y - .6], [x - .16, y + .6], 'strich'); linie([x + .16, y - .3], [x + .16, y + .3], 'dick'); if (quelle) text(x, y + 1, quelle, 'gerade klein'); };
    if (reihe) { const br = Math.max(4, reihe.length * 2.6), h = 2.6; kette([[0, 0], [br, 0], [br, h], [0, h], [0, 0]], 'strich'); reihe.forEach((z, i) => teil(z, br * (i + .5) / reihe.length, 0)); batterie(br / 2, h); }
    else { const br = 4.6, d = 1.9, h = d * parallel.length; kette([[0, 0], [br, 0], [br, h], [0, h], [0, 0]], 'strich'); parallel.forEach((z, i) => { if (i) { linie([0, i * d], [br, i * d], 'strich'); punkt([0, i * d]); punkt([br, i * d]); } teil(z, br / 2, i * d); }); batterie(br / 2, h); }
  } else {
    const w = (b.drehen || 0) * Math.PI / 180, roh = {};
    for (const [k, [x, y]] of Object.entries(b.punkte)) roh[k] = [x * Math.cos(w) - y * Math.sin(w), -(x * Math.sin(w) + y * Math.cos(w))];
    const alle = [...Object.values(roh), ...(b.kreise || []).flatMap(([k, r]) => [[roh[k][0] - r, roh[k][1] - r], [roh[k][0] + r, roh[k][1] + r]])], xs = alle.map((p) => p[0]), ys = alle.map((p) => p[1]);
    const f = Math.min((b.breit || 7.5) / (Math.max(...xs) - Math.min(...xs) || 1e-9), (b.hoch || (b.linien && b.punkte.S ? 6 : 4.4)) / (Math.max(...ys) - Math.min(...ys) || 1e-9));
    const P = Object.fromEntries(Object.entries(roh).map(([k, p]) => [k, [p[0] * f, p[1] * f]]));
    const ecken = b.flaeche ? [...b.flaeche] : Object.keys(P);
    const m = [0, 1].map((i) => ecken.reduce((s, k) => s + P[k][i], 0) / ecken.length);
    if (b.flaeche) { teile.push(`<polygon points="${ecken.map((k) => P[k].map(n).join(',')).join(' ')}"/>`); ecken.forEach((k) => rand(...P[k], .08)); }
    for (const l of b.verdeckt || []) linie(P[l[0]], P[l[1]], 'verdeckt');
    for (const l of b.linien || []) linie(P[l[0]], P[l[1]], 'strich');
    for (const l of b.rot || []) linie(P[l[0]], P[l[1]], 'graph');
    for (const [k, r] of b.kreise || []) { rand(...P[k], r * f + .08); if (r) teile.push(`<circle class="strich ohne" cx="${n(P[k][0])}" cy="${n(P[k][1])}" r="${n(r * f)}"/>`); }
    for (const l of b.pfeile || []) { const [p, q] = [P[l[0]], P[l[1]]], d = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]; linie(p, [q[0] - u[0] * .3, q[1] - u[1] * .3], 'graph'); spitze(q[0] - u[0] * .3, q[1] - u[1] * .3, Math.atan2(u[1], u[0]) * 180 / Math.PI, 'rot'); }
    for (const k of b.dots || '') punkt(P[k]);
    /* winkel: { ABC: '$\alpha$' }, Scheitel B */
    for (const [l, t] of Object.entries(b.winkel || {})) {
      const S = P[l[1]], [u, v] = [P[l[0]], P[l[2]]].map((z) => Math.atan2(z[1] - S[1], z[0] - S[0]));
      let d = v - u; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
      const lang = glatt(t).length, r = Math.max(1.15, Math.min(2.2, .62 / Math.abs(Math.sin(Math.min(Math.abs(d), 1.5) / 2)) * .75)), q = r + .3 + lang * .2, m = u + d / 2;
      teile.push(`<path class="winkel" d="M${n(S[0] + Math.cos(u) * r)} ${n(S[1] + Math.sin(u) * r)}A${n(r)} ${n(r)} 0 0 ${d > 0 ? 1 : 0} ${n(S[0] + Math.cos(v) * r)} ${n(S[1] + Math.sin(v) * r)}"/>`);
      text(S[0] + Math.cos(m) * (lang < 2 ? r * .63 : q), S[1] + Math.sin(m) * (lang < 2 ? r * .63 : q), t, 'klein');
    }
    for (const [p, s, q] of b.rechts || []) {
      const S = P[s], r = .85;
      const [u, v] = [P[p], P[q]].map((z) => { const d = Math.hypot(z[0] - S[0], z[1] - S[1]); return [(z[0] - S[0]) / d, (z[1] - S[1]) / d]; });
      const dreh = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
      teile.push(`<path class="winkel" d="M${n(S[0] + u[0] * r)} ${n(S[1] + u[1] * r)}A${r} ${r} 0 0 ${dreh} ${n(S[0] + v[0] * r)} ${n(S[1] + v[1] * r)}"/><circle class="spitze" cx="${n(S[0] + (u[0] + v[0]) * r * .38)}" cy="${n(S[1] + (u[1] + v[1]) * r * .38)}" r=".08"/>`);
    }
    for (const [l, t] of Object.entries(b.texte || {})) {
      const [p, q] = [P[l[0]], P[l[1]]], mi = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const d = Math.hypot(q[0] - p[0], q[1] - p[1]);
      let nx = (q[1] - p[1]) / d, ny = -(q[0] - p[0]) / d;
      if (nx * (mi[0] - m[0]) + ny * (mi[1] - m[1]) < -1e-6) { nx = -nx; ny = -ny; }
      if (l[2] === '<') { nx = -nx; ny = -ny; }
      const br = (t.replace(/\$/g, '').length * .5) / 2, a = .6 + (Math.abs(nx * ny) > .1 ? .15 : 0) + Math.abs(nx) * Math.max(0, br - .1);
      text(mi[0] + nx * a, mi[1] + ny * a, t);
    }
    for (const [k, t] of Object.entries(b.namen || {})) { if (!(b.dots || '').includes(k) && (b.kreise || []).some(([q, r]) => q === k && r * f < 1.6)) { text(...P[k], t, 'klein frei'); continue; } const d = Math.hypot(P[k][0] - m[0], P[k][1] - m[1]) || 1, a = .35 + glatt(t).length * .25; text(P[k][0] + (P[k][0] - m[0]) / d * a, P[k][1] + (P[k][1] - m[1]) / d * .65, t); }
    for (const k of b.ecken || []) { const d = Math.hypot(P[k][0] - m[0], P[k][1] - m[1]); text(P[k][0] + (P[k][0] - m[0]) / d * .6, P[k][1] + (P[k][1] - m[1]) / d * .6, k); }
  }
  const [br, ho] = [x1 - x0, y1 - y0];
  return `<svg class="bild" role="img" aria-label="Zeichnung" viewBox="${n(x0)} ${n(y0)} ${n(br)} ${n(ho)}" style="width:${n(br)}em;height:${n(ho)}em">${teile.join('')}</svg>`;
}

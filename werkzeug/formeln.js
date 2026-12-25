// Setzt alle Formeln mit KaTeX und meldet Fehler und nicht erkannte Einheiten: node werkzeug/formeln.js
console.warn = () => {}; // fehlende Maße für € und µ sind unkritisch
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), wurzel = path.join(__dirname, '..');
const katex = require(path.join(wurzel, 'vendor/katex/katex.min.js'));
const tex = new Function('katex', fs.readFileSync(path.join(wurzel, 'satz.js'), 'utf8').replace("'use strict';", '') + ';return tex')(katex);
if (process.argv[2]) { for (const x of process.argv.slice(2)) console.log(x, ' → ', tex(x)); process.exit(); }
const D = JSON.parse(execFileSync('node', [path.join(__dirname, 'export.js')], { maxBuffer: 1e9 })).themen; let n = 0, f = 0;
for (const [d, t] of Object.entries(D)) for (const u of t.unterthemen) u.saetze.forEach((s, i) => s.forEach((x, a) => {
  const texte = [x.a, x.l, x.w || '', ...(x.wahl || []), ...((x.bild || {}).tabelle || []).flat()].join(' \n ');
  for (const [, q] of texte.matchAll(/\$([^$]+)\$/g)) {
    n++; const o = tex(q);
    try { katex.renderToString(o, { throwOnError: true, strict: (c) => c === 'unicodeTextInMathMode' || c === 'unknownSymbol' ? 'ignore' : 'error' }); } catch (e) { f++; console.log(`${d}/${u.id}/${i}/${a}: ${q} – ${e.message.slice(0, 90)}`); }
    const rest = o.replace(/\\text\{[^}]*\}/g, '').replace(/\\[a-zA-Z]+/g, ' ');
    if (/\d (?=[a-zA-Zµ°Ω])[a-zA-Zµ°Ω]+/.test(q) && /[\d}] ?[a-zA-Zµ]{2,}/.test(rest.replace(/d[xt]\b/g, ''))) console.log(`${d}/${u.id}/${i}/${a}: Einheit? ${q}`);
  }
}));
console.log(`${n} Formeln, ${f} Fehler`);

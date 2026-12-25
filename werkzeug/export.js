// Gibt Themen als JSON aus: node werkzeug/export.js [thema …]
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'inhalte'), k = vm.createContext({ console });
vm.runInContext(fs.readFileSync(path.join(dir, 'katalog.js'), 'utf8') + ';this.W=WARMUP', k);
const nur = process.argv.slice(2);
for (const f of fs.readdirSync(dir)) if (f !== 'katalog.js' && (!nur.length || nur.includes(f.slice(0, -3)))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), k, { filename: f });
// Funktionen der Graphen als Werte an den Kästchen, damit das Prüfskript sie lesen kann
for (const t of Object.values(k.W.themen)) for (const u of t.unterthemen) for (const s of u.saetze) for (const a of s) {
  const g = a.bild && a.bild.graph;
  if (g && g.f) g.werte = g.f.map((f) => { const w = {}, d = (g.ex || 1) / 2; for (let x = g.x[0]; x <= g.x[1] + 1e-9; x += d) w[+x.toFixed(6)] = f(x); return w; });
}
console.log(JSON.stringify({ katalog: k.W.katalog, themen: k.W.themen }));

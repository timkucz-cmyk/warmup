r"""Prüft Aufbau und Lösungen: python werkzeug/pruefe.py [thema …]

Jede Rechenaufgabe hat ein Feld p: ein Python-Ausdruck, der das Ergebnis aus den Angaben der Aufgabe
neu rechnet (sympy). Verglichen wird mit der Lösung l. Aufgaben ohne p sind Sachfragen; sie stehen nach
einer Blindprüfung in werkzeug/sachfragen.json. Zusätzlich werden alle Zahlengleichungen in l und w ausgewertet.

p liefert: Zahl/Term | Tupel (alle Werte müssen in l stehen, Vektor/Punkt als V(1,2,3)) | True/False (Ja/Nein, wahr/falsch)
           | 'Text' (muss wörtlich in l stehen, LaTeX ohne $)
Namen in p: Mathe – alle Buchstaben sind Variablen; Physik – Einheiten (m, kg, s, N, J, …), Größen als Zahl*Einheit.
"""
import hashlib, json, re, subprocess, sys
from fractions import Fraction
from pathlib import Path
import sympy as sp
sys.stdout.reconfigure(encoding='utf-8')
hier = Path(__file__).parent
nur = [q for q in sys.argv[1:] if not q.startswith('--')]
ausgabe = next((q[7:] for q in sys.argv if q.startswith('--sach=')), None)
erg = subprocess.run(['node', str(hier / 'export.js'), *nur], capture_output=True)
if erg.returncode: sys.exit(erg.stderr.decode('utf-8')[-1500:])
D = json.loads(erg.stdout.decode('utf-8'))
datei = hier / 'sachfragen.json'
GEPRUEFT = json.loads(datei.read_text('utf-8')) if datei.exists() else {}
fehler, hinweise = [], []

# ---------- Einheiten ----------
B = {n: sp.Symbol('_' + n, positive=True) for n in ('m', 'kg', 's', 'A', 'K', 'mol', 'Euro', 'Bit')}
m_, kg_, s_, A_, K_ = (B[n] for n in ('m', 'kg', 's', 'A', 'K'))
N_ = kg_*m_/s_**2; J_ = N_*m_; W_ = J_/s_; C_ = A_*s_; V_ = J_/C_; R_ = sp.Rational
e_ = R_('1.602e-19')
GRUND = {'m': m_, 'g': kg_/1000, 's': s_, 'A': A_, 'K': K_, 'N': N_, 'J': J_, 'W': W_, 'C': C_, 'V': V_, 'Ω': V_/A_, 'Pa': N_/m_**2, 'Hz': 1/s_,
         'F': C_/V_, 'T': N_/(A_*m_), 'H': V_*s_/A_, 'Wb': V_*s_, 'Bq': 1/s_, 'Sv': J_/kg_, 'Gy': J_/kg_, 'eV': J_*e_, 'Wh': 3600*J_, 'l': m_**3/1000, 'bar': 10**5*N_/m_**2}
VOR = {'': 1, 'm': R_(1, 1000), 'µ': R_(1, 10**6), 'n': R_(1, 10**9), 'p': R_(1, 10**12), 'k': 1000, 'M': 10**6, 'G': 10**9, 'T': 10**12}
EINHEIT = {v + g: f * w for g, w in GRUND.items() for v, f in VOR.items() if not (g in ('l', 'bar', 's', 'm', 'g') and v in ('M', 'G', 'T'))}
EINHEIT.update({'cm': m_/100, 'dm': m_/10, 'hPa': 100*N_/m_**2, 'mbar': 100*N_/m_**2, 'min': 60*s_, 'h': 3600*s_, 'd': 86400*s_, 'a': 365*86400*s_, 't': 1000*kg_, 'ha': 10**4*m_**2, '€': B['Euro'], 'ct': B['Euro']/100,
                '%': R_(1, 100), 'Nm': J_, 'Js': J_*s_, 'Vs': V_*s_, 'Ws': J_, 'As': C_, '°C': sp.Symbol('_Celsius', positive=True), 'u': R_('1.6605e-27')*kg_, 'dB': sp.Integer(1), 'mol': B['mol'], 'rad': sp.Integer(1), 'LE': sp.Integer(1), 'FE': sp.Integer(1), 'VE': sp.Integer(1)})
ESORT = '|'.join(sorted(map(re.escape, EINHEIT), key=len, reverse=True))
E1 = rf'(?:{ESORT})(?:\^(?:\d|\{{-?\d+\}}))?'
RE_E = re.compile(rf'(?<=[\d}})ibx]) ({E1}(?:/{E1})?)(?![a-zA-Zµ])')
def einheit(t):
    w = sp.Integer(1)
    for i, q in enumerate(t.split('/')):
        z = re.match(rf'({ESORT})(?:\^\{{?(-?\d+)\}}?)?$', q); f = EINHEIT[z[1]]**int(z[2] or 1); w = w*f if not i else w/f
    return w

# ---------- LaTeX → sympy ----------
class Nicht(Exception): pass
GR = 'alpha beta gamma delta epsilon varphi phi lambda omega mu sigma rho Delta tau theta eta varepsilon'.split()
FKT = {'sin': sp.sin, 'cos': sp.cos, 'tan': sp.tan, 'ln': sp.log, 'lg': lambda z: sp.log(z, 10)}
def sym(n): return sp.Symbol(n, real=True)
def token(s):
    s = re.sub(r'(\d),(\d)', r'\1.\2', s).replace(r'\left', '').replace(r'\right', '').replace(r'\,', ' ').replace(r'\!', '').replace(r'\dfrac', r'\frac')
    return re.findall(r'\\[a-zA-Z]+|\d+(?:\.\d+)?|«[^»]*»|[a-zA-Z]|[-+*/:^_(){}\[\]|°!;]|\S', s)
class Leser:
    def __init__(self, s, phys):
        self.phys = phys; self.t = token(RE_E.sub(lambda z: f' «{z[1]}»', s)); self.i = 0
    def z(self): return self.t[self.i] if self.i < len(self.t) else None
    def n(self): self.i += 1; return self.t[self.i-1] if self.i <= len(self.t) else None
    def soll(self, k):
        if self.n() != k: raise Nicht(k)
    def summe(self):
        v = 1
        if self.z() in ('-', '+'): v = -1 if self.n() == '-' else 1
        w = v*self.produkt()
        while self.z() in ('+', '-'): w = w + self.produkt() if self.n() == '+' else w - self.produkt()
        return w
    def produkt(self):
        w = self.potenz()
        while True:
            k = self.z()
            if k == r'\cdot': self.n(); w = w*self.vz()
            elif k in (':', '/'): self.n(); w = w/self.vz()
            elif k and (k[0] == '«' or k in ('(', '[') or re.match(r'\d|[a-zA-Z]|\\(frac|sqrt|pi|sin|cos|tan|ln|lg|log|vek|' + '|'.join(GR) + r')$', k)): w = w*self.potenz()
            else: return w
    def vz(self):
        if self.z() == '-': self.n(); return -self.potenz()
        return self.potenz()
    def gruppe(self):
        if self.z() == '{': self.n(); w = self.summe(); self.soll('}'); return w
        k = self.n()
        if k and k.isdigit(): self.t.insert(self.i, k[1:]) if len(k) > 1 else None; return sp.Integer(k[0])
        if k and re.match('[a-zA-Z]$', k): return sym(k)
        if k == '°': return None
        raise Nicht(k)
    def potenz(self):
        w = self.atom()
        while self.z() in ('^', '°', '!'):
            k = self.n()
            if k == '°': continue
            w = sp.factorial(w) if k == '!' else w**self.gruppe()
        return w
    def index(self):
        if self.z() != '_': return ''
        self.n()
        if self.z() == '{':
            self.n(); s = ''
            while self.z() not in ('}', None): s += self.n()
            self.soll('}'); return '_' + s
        k = self.n(); return '_' + k
    def atom(self):
        k = self.n()
        if k is None: raise Nicht('Ende')
        if k[0] == '«': return einheit(k[1:-1])
        if re.match(r'\d', k): return sp.Rational(k)
        if k in ('(', '['):
            w = self.summe()
            if self.z() in ('|', ';'):
                v = [w]
                while self.z() in ('|', ';'): self.n(); v.append(self.summe())
                w = sp.Tuple(*v)
            if self.n() not in (')', ']'): raise Nicht(')')
            return w
        if k == '{': w = self.summe(); self.soll('}'); return w
        if k == '|': w = self.summe(); self.soll('|'); return abs(w)
        if k == r'\frac': a = self.gruppe(); return a/self.gruppe()
        if k == r'\sqrt':
            g = 2
            if self.z() == '[': self.n(); g = self.summe(); self.soll(']')
            return self.gruppe()**(sp.Integer(1)/g)
        if k == r'\vek':
            self.soll('{'); v = [self.summe()]
            while self.z() == ';': self.n(); v.append(self.summe())
            self.soll('}'); return sp.Tuple(*v)
        if k == r'\pi': return sp.pi
        if k[1:] in FKT or k == r'\log':
            basis = None
            if self.z() == '_': self.n(); basis = self.gruppe()
            ex = None
            if self.z() == '^': self.n(); ex = self.gruppe()
            grad = '°' in self.t[self.i:self.i+4]
            a = self.potenz()
            if grad: a = a*sp.pi/180
            w = sp.log(a, basis or 10) if k == r'\log' else FKT[k[1:]](a)
            return w**ex if ex is not None else w
        if k[0] == '\\' and k[1:] in GR: return sym(k[1:] + self.index())
        if re.match('[a-zA-Z]$', k):
            if k == 'e' and self.z() == '^': return sp.E
            name = k + self.index()
            if self.z() == '(' and k in 'fghFGHPE' : raise Nicht('Funktion')
            return sym(name)
        raise Nicht(k)
def lies(s, phys=False):
    try:
        L = Leser(s.strip(), phys); w = L.summe()
        if L.z() is not None: raise Nicht(L.z())
        return w
    except (Nicht, TypeError, ValueError, IndexError, KeyError, ZeroDivisionError, AttributeError): return None

# ---------- Vergleich ----------
EIN_SYM = set(B.values()) | {EINHEIT['°C']}
TRENN = re.compile(r'(\\approx|\\neq|\\leq|\\geq|\\le(?![a-z])|\\ge(?![a-z])|\\Rightarrow|\\rightarrow|\\to(?![a-z])|=|<|>)')
def ohne(w):
    return w.subs({k: 1 for k in EIN_SYM}) if hasattr(w, 'subs') and not isinstance(w, sp.Tuple) else w
def stellen(text):
    z = re.findall(r'\d+(?:,\d+)?(?:\s*\\cdot\s*10\^\{?-?\d+\}?)?', text)
    if not z: return 0
    q = re.match(r'(\d+)(?:,(\d+))?(?:\s*\\cdot\s*10\^\{?(-?\d+)\}?)?', z[0]); return R_(1, 2)*sp.Integer(10)**(int(q[3] or 0) - len(q[2] or ''))
def gleich(p, q, tol=0):
    if isinstance(p, sp.Tuple) or isinstance(q, sp.Tuple):
        return isinstance(p, sp.Tuple) and isinstance(q, sp.Tuple) and len(p) == len(q) and all(gleich(a, b, tol) for a, b in zip(p, q))
    try:
        d = sp.simplify(p - q)
        if d == 0: return True
        fp, fq = p.free_symbols, q.free_symbols
        if fp - EIN_SYM or fq - EIN_SYM: return bool(d.equals(0))
        if q == 0 or p == 0: return abs(float(ohne(d))) <= float(tol) + 1e-12
        v = sp.simplify(p/q)
        if v.free_symbols: return False
        return abs(float(v) - 1) <= 1e-9 + (float(tol/abs(ohne(q))) if tol else 0)*1.0001
    except (TypeError, ValueError, AttributeError): return False
def stuecke(text, phys):
    """alle Teile rechts und links von Relationszeichen in den Formeln: (Wert, Toleranz, Rohtext)"""
    for f in re.findall(r'\$([^$]+)\$', text) + re.findall(r'(?<![\w,$])-?\d+(?:,\d+)?(?![\w,]\d)', re.sub(r'\$[^$]*\$', '', text)):
        f = re.sub(r"(^|[=; ])[A-Z]'?(?:_\d)?(?=\([^()]*\|)", r'\1', f)   # Punkt S(3|4)
        teile = TRENN.split(f)
        for i, t in enumerate(teile):
            if i % 2: continue
            for u in [t, *(t.split(';') if ';' in t and '\\vek' not in t else [])]:
                w = lies(u, phys)
                if w is None: continue
                ein = RE_E.findall(u); tol = 0
                if i and teile[i-1] == r'\approx': tol = stellen(u) * abs(sp.Mul(*[ohne(einheit(z)) for z in ein[-1:]]))
                yield w, tol, u
def passt(p, text, phys):
    for w, tol, roh in stuecke(text, phys):
        if gleich(p, w, tol): return True
        pe = bool(getattr(p, 'free_symbols', set()) & EIN_SYM); we = bool(getattr(w, 'free_symbols', set()) & EIN_SYM)
        if not pe and we and not phys:   # Mathe: Zahl ohne Einheit gerechnet
            z = lies(RE_E.sub('', roh), phys)
            if z is not None and gleich(p, z, stellen(roh) if tol else 0): return True
        if not pe and '%' in roh and gleich(p, lies(RE_E.sub('', roh), phys) or sp.nan, stellen(roh) if tol else 0): return not phys or True
    return False

def V(*k): return sp.Tuple(*map(sp.sympify, k))
def grad(z): return z*sp.pi/180
def loese(gl, v): return tuple(sorted((z for z in sp.solve(gl, v) if z.is_real), key=float))
def runde(z, n=0): return sp.Rational(str(round(Fraction(str(sp.Rational(z))) if z == sp.Rational(z) else Fraction(float(z)), n)))
HILF = {k: getattr(sp, k) for k in 'sqrt pi expand factor simplify solve diff integrate Rational binomial factorial gcd lcm factorint isprime sin cos tan asin acos atan exp ln log limit oo Abs Matrix Eq Integer Sum prod Max Min floor E'.split()}
HILF.update(V=V, grad=grad, loese=loese, runde=runde, B=sp.Rational, median=lambda *z: sp.Rational(sorted(z)[len(z)//2] + sorted(z)[(len(z)-1)//2], 2), kreuz=lambda a, b: V(*sp.Matrix(a).cross(sp.Matrix(b))), skal=lambda a, b: sum(i*j for i, j in zip(a, b)), betrag=lambda a: sp.sqrt(sum(i*i for i in a)),
            **{n: __builtins__.__dict__[n] if hasattr(__builtins__, '__dict__') else __builtins__[n] for n in 'sum min max abs round len range sorted all any int float str set list tuple zip map divmod'.split()})
MATHE = {**{c: sym(c) for c in 'abcdefghijklmnopqrstuvwxyzACDGHKLMNPQSTUWXYZ'}, **{g: sym(g) for g in GR}}
PHYS = {**{k.replace('Ω', 'Ohm').replace('µ', 'u') if k != 'µg' else 'ug': v for k, v in EINHEIT.items() if k not in ('€', '%', '°C')}, **{g: sym(g) for g in GR}, 'Celsius': EINHEIT['°C'], 'g_': 10*N_/kg_, 'q_e': R_('1.6e-19')*C_, 'c_': 3*10**8*m_/s_, 'h_': R_('6.6e-34')*J_*s_, 'Prozent': R_(1, 100)}
KONST = {0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 24, 25, 60, 90, 100, 180, 270, 360, 365, 1000, 3600, 1000000}
def zahlen(s, komma=True): return {Fraction(q.replace(',', '.')) for q in re.findall(r'\d+(?:[.,]\d+)?' if komma else r'\d+(?:\.\d+)?', s)}
def rechne(p, phys):
    q = re.sub(r'(?<![\w.])(\d+\.\d+|\d+)(?![\w.])', r"Rational('\1')", p) if "'" not in p else p
    return eval(q, {'__builtins__': {}, **HILF, **({'x': sym('x'), 't': sym('t')} if phys else {}), **(PHYS if phys else MATHE)})

VERB = 'Berechne|Bestimme|Nenne|Gib|Löse|Vereinfache|Entscheide|Ergänze|Begründe|Prüfe|Überprüfe|Ordne|Lies|Wandle|Zeichne|Skizziere|Beschreibe|Erkläre|Korrigiere|Stelle|Klammere|Runde|Kürze|Schreibe|Fasse|Bilde|Leite|Vergleiche|Faktorisiere|Forme|Multipliziere'
alle, gerechnet, sach, gleichungen = 0, 0, [], 0
name = {t['datei']: (f['id'], s['id']) for f in D['katalog'] for s in f['stufen'] for t in [*s['themen'], {'datei': s['basal']}] if t.get('datei')}
for tid, t in D['themen'].items():
    if tid not in name: fehler.append(f'{tid}: nicht im Katalog'); continue
    phys, stufe = name[tid][0] == 'physik', name[tid][1]; sie = stufe in ('E', 'Q1', 'Q2'); texte = {}
    if not t['unterthemen'] or len({u['id'] for u in t['unterthemen']}) != len(t['unterthemen']): fehler.append(f'{tid}: Unterthemen')
    for u in t['unterthemen']:
        if len(u['saetze']) < 2: hinweise.append(f"{tid}/{u['id']}: nur ein Vorschlag")
        for si, s in enumerate(u['saetze']):
            ort = f"{tid}/{u['id']}/{si}"; dauer = sum(z['min'] for z in s)
            if not 3 <= len(s) <= 4: fehler.append(f'{ort}: {len(s)} Aufgaben')
            if dauer > 4: fehler.append(f'{ort}: {dauer} min')
            if sum(z.get('afb') == 2 for z in s) > 1: fehler.append(f'{ort}: mehr als eine AFB II')
            if sum('bild' in z for z in s) > 1: fehler.append(f'{ort}: mehr als eine Zeichnung')
            if t.get('basal') and (len(s) != 4 or len({z.get('t') for z in s}) != 4): fehler.append(f'{ort}: Basal braucht 4 verschiedene Themen')
            for ai, z in enumerate(s):
                k = f'{ort}/{ai}'; alle += 1; bild = z.get('bild', {}); L = z['l']
                if set(z) - set('a l w min afb t wahl bild p n'.split()): fehler.append(f'{k}: unbekanntes Feld {set(z) - set("a l w min afb t wahl bild p n".split())}')
                if z['min'] > 1.5: fehler.append(f'{k}: über 1,5 min')
                text = z['a'] + ' ' + ' '.join(z.get('wahl', [])); voll = text + ' ' + L + ' ' + z.get('w', '')
                if any(x.count('$') % 2 for x in (z['a'], L, z.get('w', ''), *z.get('wahl', []))): fehler.append(f'{k}: $ unpaarig')
                if z['a'].count('**') % 2: fehler.append(f'{k}: ** unpaarig')
                kurz = lambda x: len(re.sub(r'\\[a-zA-Z]+|[{}$*\\]', '', x))
                if kurz(z['a']) > 175: fehler.append(f"{k}: Aufgabe zu lang ({kurz(z['a'])})")
                if kurz(L) > 95: fehler.append(f'{k}: Lösung zu lang ({kurz(L)})')
                if kurz(z.get('w', '')) > 75: fehler.append(f'{k}: Weg zu lang')
                if re.search(r'\d\.\d{1,2}(?!\d|\.)', voll.replace('Mio.', '')): fehler.append(f'{k}: Punkt statt Komma?')
                if '"' in voll or ' - ' in re.sub(r'\$[^$]*\$', '', voll) or '—' in voll: fehler.append(f'{k}: Zeichen " - oder — im Text')
                for f in re.findall(r'\$([^$]+)\$', voll):
                    if re.search(r'[äöüßÄÖÜ]', re.sub(r'\\text\{[^}]*\}|µ', '', f)): fehler.append(f'{k}: Umlaut in Formel {f}')
                aussen = re.sub(r'\$[^$]*\$', '', voll)
                if re.search(r'[²³₁₂√·≈×]|\d/\d|(?<!\w)\d+,\d', aussen): hinweise.append(f'{k}: Rechnung außerhalb von $…$: {aussen[:70]}')
                if re.search(r'\d[mkc]?[mgsNJWVA]\b', re.sub(r'[a-zA-Z_]\d', '', ' '.join(re.findall(r'\$([^$]+)\$', voll)))) and phys: hinweise.append(f'{k}: Leerzeichen vor der Einheit?')
                if sie and re.search(rf'\*\*({VERB})\b', z['a']): fehler.append(f'{k}: ab E „Sie“')
                if sie and re.search(r'\b(du|dein\w*|dir|dich)\b', voll): fehler.append(f'{k}: ab E „Sie“')
                if not sie and re.search(r'\w+en Sie\b', z['a']): fehler.append(f'{k}: bis 10 „du“')
                if re.search(r'Zuordnung', voll): fehler.append(f'{k}: „Funktion“ statt „Zuordnung“')
                if z['a'] in texte and not bild: fehler.append(f"{k}: gleiche Aufgabe wie {texte[z['a']]}")
                texte.setdefault(z['a'], k)
                for f in re.findall(r'\$([^$]+)\$', L + ' ' + z.get('w', '')):
                    teile = TRENN.split(f); werte = [lies(q, phys) for q in teile[::2]]
                    for i, op in enumerate(teile[1::2]):
                        a, b = werte[i], werte[i+1]
                        if a is None or b is None or isinstance(a, sp.Tuple) != isinstance(b, sp.Tuple): continue
                        if any(getattr(q, 'free_symbols', set()) - EIN_SYM for q in (a, b)): continue
                        gleichungen += 1
                        tol = stellen(teile[2*i+2]) * abs(sp.Mul(*[ohne(einheit(q)) for q in RE_E.findall(teile[2*i+2])[-1:]])) if op == r'\approx' else 0
                        ok = gleich(a, b, tol) if op in ('=', r'\approx') else True
                        if op == r'\neq': ok = not gleich(a, b)
                        if op in ('<', '>') and not isinstance(a, sp.Tuple):
                            try: ok = float(ohne(a)) < float(ohne(b)) if op == '<' else float(ohne(a)) > float(ohne(b))
                            except TypeError: pass
                        if not ok and op == '=' and not phys:   # Mathe: Einheit nur am Ergebnis
                            a, b = (lies(RE_E.sub('', q), False) for q in teile[2*i:2*i+3:2]); ok = a is not None and b is not None and gleich(a, b)
                        if not ok: fehler.append(f'{k}: falsch: {f}')
                for p, sch, q in bild.get('rechts', []):
                    e = bild['punkte']; v = [(e[r][0]-e[sch][0], e[r][1]-e[sch][1]) for r in (p, q)]
                    if abs(v[0][0]*v[1][0] + v[0][1]*v[1][1]) > 1e-6: fehler.append(f'{k}: Winkel nicht 90° gezeichnet')
                if z.get('wahl') and not re.match(r'[A-D]([:,.]| und |$)', L): fehler.append(f'{k}: Lösung muss mit Buchstabe beginnen („B: …“)')
                h = hashlib.md5((z['a'] + L + ''.join(z.get('wahl', [])) + json.dumps(bild, sort_keys=True)).encode()).hexdigest()[:10]
                if 'p' not in z: sach.append((k, h, z)); continue
                try: w = rechne(z['p'], phys)
                except Exception as x: fehler.append(f"{k}: p nicht auswertbar: {z['p']} ({type(x).__name__}: {x})"); continue
                if isinstance(w, str) or type(w) in (tuple, list) and all(isinstance(q, str) for q in w): sach.append((k, h, z))   # nur Textvergleich: auch blind prüfen
                else: gerechnet += 1
                fremd = [q for q in zahlen(z['p'], False) if q not in KONST and q not in zahlen(text + json.dumps(bild))]
                if fremd: hinweise.append(f"{k}: Zahl in p steht nicht in der Aufgabe: {', '.join(map(str, map(float, fremd)))}")
                erw = list(w) if type(w) in (tuple, list) else [w]
                for q in erw:
                    if isinstance(q, bool) or q in (sp.true, sp.false):
                        ok = bool(re.match(r'(Ja|Wahr|Richtig|Stimmt)\b' if q else r'(Nein|Falsch|Stimmt nicht)\b', L)) and not (q and L.startswith('Stimmt nicht'))
                    elif isinstance(q, str): ok = q.replace(' ', '') in L.replace(' ', '').replace('$', '')
                    else: ok = passt(sp.sympify(q), L, phys)
                    if not ok: fehler.append(f"{k}: gerechnet {str(q).replace('_', '')}, Lösung {L}")
                    if ok and z.get('wahl') and not isinstance(q, (bool, str)):
                        tr = [c for c, o in zip('ABCD', z['wahl']) if passt(sp.sympify(q), o, phys)]
                        if tr and tr != [L[0]]: fehler.append(f'{k}: Rechnung passt zu Option {tr}, Lösung nennt {L[0]}')
offen = [q for q in sach if q[1] not in GEPRUEFT]
if ausgabe:   # Fragen ohne Lösung für die Blindprüfung: --sach=ordner
    o = Path(ausgabe); o.mkdir(parents=True, exist_ok=True)
    for tid in D['themen']:
        q = [(k, z) for k, h, z in offen if k.startswith(tid + '/')]
        if not q: continue
        zeig = lambda b: json.dumps({**b, 'graph': {x: y for x, y in b['graph'].items() if x != 'f'}} if 'graph' in b else b, ensure_ascii=False)
        (o / f'{tid}.fragen.txt').write_text('\n'.join(f"{k.split('/', 1)[1]} | {z['a']}" + (' | WAHL ' + ' / '.join(f'{c}: {x}' for c, x in zip('ABCD', z['wahl'])) if z.get('wahl') else '') + (f" | BILD {zeig(z['bild'])}" if z.get('bild') else '') for k, z in q), 'utf-8')
        (o / f'{tid}.loesungen.txt').write_text('\n'.join(f"{k.split('/', 1)[1]} | {z['l']}" + (f" ({z['w']})" if z.get('w') else '') for k, z in q), 'utf-8')
if '--geprueft' in sys.argv:   # alle offenen Sachfragen der genannten Themen als geprüft eintragen
    GEPRUEFT.update({h: k for k, h, z in offen}); datei.write_text(json.dumps(GEPRUEFT, indent=0, ensure_ascii=False), 'utf-8')
print(f'{len(D["themen"])} Themen, {alle} Aufgaben, {gerechnet} nachgerechnet, {len(sach)} Sachfragen ({len(offen)} noch nicht blind geprüft), {gleichungen} Zahlengleichungen')
if hinweise: print('Hinweise:\n ' + '\n '.join(hinweise[:60]))
print('Fehler:\n ' + '\n '.join(fehler[:80]) if fehler else 'kein Fehler'); sys.exit(bool(fehler))

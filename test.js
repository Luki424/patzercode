/* Prüft den Patzercode: node test.js (Ende mit Fehlercode, wenn etwas nicht stimmt) */
const P = require("./patzercode.js"), Z = P.zeichen;
let saat = 12345; const R = n => { saat = (saat * 48271) % 2147483647; return saat % n; };
const st = {}, T = (k, o, w) => { const s = st[k] = st[k] || { n: 0, ok: 0, unklar: 0, falsch: 0 }, r = P.decode(w); s.n++;
  if (r.status === "unklar") s.unklar++; else if (r.code === o) s.ok++; else s.falsch++; };
const set = (c, i, x) => c.slice(0, i) + x + c.slice(i + 1), soll = (b, t) => { if (!b) { console.error("FEHLER: " + t); process.exitCode = 1; } };

for (const [n, c] of [[4711, "000-4K7-6JT"], [123456789, "3NQ-K8N-75Y"], [987654321, "XDW-T5H-874"]]) soll(P.encode(n) === c && P.decode(c).nummer === n, "Prüfwert " + n);

/* Beweis für alle Codes: Der Code ist linear, also reicht es, die Fehlermuster zu vergleichen.
   Das Muster eines Fehlers lesen wir über die Prüfzeichen aus: e ist reparierbar, wenn kein zweiter Fehler dasselbe Muster hat. */
{ const G = Array.from({ length: 6 }, (_, i) => Array.from({ length: 32 }, (_, d) => P.encode(d * Math.pow(32, 5 - i)).replace(/-/g, "").slice(6).split("").map(c => Z.indexOf(c))));
  const m = f => { let a = [0, 0, 0]; for (const [i, d] of f) { const g = i < 6 ? G[i][d] : [i === 6 ? d : 0, i === 7 ? d : 0, i === 8 ? d : 0]; a = a.map((x, k) => x ^ g[k]); } return a.join(); };
  const M = new Set(["0,0,0"]); let n = 1; const neu = f => { M.add(m(f)); n++; };
  for (let i = 0; i < 9; i++) for (let d = 1; d < 32; d++) neu([[i, d]]);
  for (let i = 0; i < 8; i++) for (let d = 1; d < 32; d++) neu([[i, d], [i + 1, d]]);
  for (let i = 0; i < 7; i++) for (let d = 1; d < 32; d++) neu([[i, d], [i + 2, d]]);
  for (let i = 0; i < 8; i++) for (let a = 3; a < 10; a++) neu([[i, 1 ^ a], [i + 1, a]]);
  soll(M.size === n, "Fehlermuster nicht eindeutig"); console.log("Fehlermuster: " + (n - 1) + ", alle eindeutig: " + (M.size === n)); 
  /* Je drei Stellen müssen unabhängig sein; wegen der Linearität genügt es, den ersten Fehler auf 1 zu setzen. */
  let mds = true; for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) for (let k = j + 1; k < 9; k++) for (let b = 0; b < 32; b++) for (let d = 0; d < 32; d++) if (m([[i, 1], [j, b], [k, d]]) === "0,0,0") mds = false;
  soll(mds, "drei unleserliche Zeichen nicht immer ergänzbar"); }

for (let k = 0; k < 150; k++) { const n = k ? R(32768) * 32768 + R(32768) : 0, o = P.encode(n), c = o.replace(/-/g, "");
  soll(P.decode(o.toLowerCase()).nummer === n, "Hin und zurück " + n);
  for (let i = 0; i < 9; i++) for (const x of Z) if (x !== c[i]) T("1 Zeichen falsch", o, set(c, i, x));
  for (let i = 0; i < 8; i++) if (c[i] !== c[i + 1]) T("Nachbarn vertauscht", o, set(set(c, i, c[i + 1]), i + 1, c[i])); else for (const x of Z) if (x !== c[i]) T("Doppelzeichen falsch", o, set(set(c, i, x), i + 1, x));
  for (let i = 0; i < 7; i++) if (c[i] !== c[i + 2]) T("über eins vertauscht", o, set(set(c, i, c[i + 2]), i + 2, c[i]));
  for (let i = 0; i < 7; i++) if (k < 20) T("3 unleserlich", o, c.slice(0, i) + "???" + c.slice(i + 3));
  for (let i = 0; i < 9; i++) for (let j = i + 1; j < 9; j++) T("2 unleserlich", o, set(set(c, i, "?"), j, "?")); }
for (let a = 3; a < 10; a++) for (let i = 0; i < 5; i++) for (let k = 0; k < 20; k++) { const d = Array.from({ length: 6 }, () => R(32)); d[i] = 1; d[i + 1] = a;
  const o = P.encode(d.reduce((s, x) => s * 32 + x, 0)), c = o.replace(/-/g, ""); T("13/30 verhört", o, set(set(c, i, "" + a), i + 1, "0")); }

/* Diese Zahlen stehen in der README. Wer sie dort ändert, ändert sie auch hier. */
const zufall = () => P.encode(R(32768) * 32768 + R(32768)), anders = z => { let x; do x = Z[R(32)]; while (x === z); return x; };
for (let k = 0; k < 2000; k++) { const o = zufall(), c = o.replace(/-/g, "");
  for (let i = 0; i < 9; i++) T("1 Zeichen vergessen", o, c.slice(0, i) + c.slice(i + 1));
  for (let i = 0; i < 10; i++) T("1 Zeichen zu viel", o, c.slice(0, i) + Z[R(32)] + c.slice(i)); }
const README = { "1 Zeichen vergessen": [0.993, 0.997], "1 Zeichen zu viel": [0.999, 1] };   // etwa 99,5 % und über 99,9 %
{ let falsch = 0, treffer = 0;
  for (let k = 0; k < 100000; k++) { const o = zufall(), c = o.replace(/-/g, ""), i = R(9), j = (i + 1 + R(8)) % 9, r = P.decode(set(set(c, i, anders(c[i])), j, anders(c[j]))); if (r.status !== "unklar" && r.code !== o) falsch++; }
  for (let k = 0; k < 20000; k++) if (P.decode(Array.from({ length: 9 }, () => Z[R(32)]).join("")).status !== "unklar") treffer++;
  console.log("2 beliebige falsch       100000 Tests, " + falsch + " falsch repariert"); console.log("Zufällige Eingabe         20000 Tests, " + (treffer / 200).toFixed(2) + " % gelten als reparierbar");
  soll(falsch <= 15, "zwei falsche Zeichen: mehr falsch repariert als in der README"); soll(treffer > 100 && treffer < 300, "zufällige Eingabe: nicht etwa 1 %"); }

for (const k in st) { const s = st[k]; console.log(k.padEnd(24), String(s.n).padStart(6), "Tests,", (100 * s.ok / s.n).toFixed(2), "% repariert,", s.unklar, "unklar,", s.falsch, "falsch");
  soll(s.falsch === 0, k + ": falsch repariert"); if (!README[k]) soll(s.ok === s.n, k + ": nicht immer repariert"); else soll(s.ok / s.n >= README[k][0] && s.ok / s.n <= README[k][1], k + ": Quote passt nicht zur README"); }
console.log(process.exitCode ? "FEHLGESCHLAGEN" : "Alles in Ordnung");

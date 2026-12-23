/* Vergleicht die C++-Fassung in src/ mit der JavaScript-Referenz: node test-cpp.js
 * Braucht einen C++-Compiler (g++ oder clang++, sonst Umgebungsvariable CXX, dazu CXXFLAGS für weitere Schalter). */
const fs = require("fs"), os = require("os"), path = require("path"), { spawnSync } = require("child_process");
const P = require("./patzercode.js"), O = require("./ortscode.js"), Z = P.zeichen;
let saat = 2026; const R = n => { saat = (saat * 48271) % 2147483647; return saat % n; }, bruch = () => R(2147483646) / 2147483646;

const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "patzer-cpp-")), programm = path.join(ordner, "gegenprobe.exe");
process.on("exit", () => fs.rmSync(ordner, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }));
const schalter = ["-std=c++11", "-O2", "-Wall", "-Wextra", "-Wpedantic", "-Wshadow", "-Wconversion", "-Werror", ...(process.env.CXXFLAGS || "").split(" ").filter(Boolean)];
const compiler = (process.env.CXX ? [process.env.CXX] : ["g++", "clang++"]).map(c => c.split(" ")).find(([c, ...a]) => !spawnSync(c, [...a, "--version"]).error);
if (!compiler) { console.error("Kein C++-Compiler gefunden. g++ oder clang++ installieren oder in CXX angeben."); process.exit(1); }
const bau = spawnSync(compiler[0], [...compiler.slice(1), ...schalter, path.join(__dirname, "werkzeuge", "gegenprobe.cpp"), "-o", programm], { encoding: "utf8" });
if (bau.status !== 0) { console.error(bau.stderr || bau.error); console.error("FEHLER  C++ lässt sich nicht übersetzen"); process.exit(1); }

const faelle = {}, neu = (art, auftrag, soll, zeig) => (faelle[art] = faelle[art] || []).push({ auftrag, soll, zeig: zeig === undefined ? auftrag : zeig });
const hex = t => Buffer.from(t, "utf8").toString("hex") || "-", e7 = x => Math.round(x * 1e7), oder = f => { try { return f(); } catch (_) { return "-"; } };
const lies = (art, t) => { const r = P.decode(t); neu(art, "D " + hex(t), [r.status, r.code || "", r.nummer || 0, r.grund].join("|"), JSON.stringify(t)); };
const lege = (art, b, l) => neu(art, "O " + b + " " + l, oder(() => O.encode(b, l)));
const ort = (art, t) => { const r = O.decode(t), k = r.breite === undefined; neu(art, "P " + hex(t), [r.status, r.code || "", ...["breite", "laenge", "sued", "nord", "west", "ost"].map(f => k ? 0 : e7(r[f])), (r.hoehe || 0).toFixed(6), (r.weite || 0).toFixed(6)].join("|"), JSON.stringify(t)); };
const zufall = () => R(32768) * 32768 + R(32768), z = () => Z[R(32)];

for (const n of [0, 1, 4711, 123456789, 987654321, 1073741823, ...Array.from({ length: 10000 }, zufall)]) neu("Nummer zu Code", "E " + n, P.encode(n));
for (const n of [1073741824, 4294967295]) neu("Zu große Nummer", "E " + n, "-");

for (let k = 0; k < 2000; k++) { const c = P.encode(zufall()).replace(/-/g, "").split(""), w = f => { const u = c.slice(); f(u); return u.join(""); }, i = R(9), j = R(8);
  lies("Fehlerfrei", P.encode(zufall())); lies("Falsches Zeichen", w(u => u[i] = z())); lies("Vertauscht", w(u => [u[j], u[j + 1]] = [u[j + 1], u[j]]));
  lies("Vertauscht", w(u => { const a = R(7); [u[a], u[a + 2]] = [u[a + 2], u[a]]; })); lies("Vergessen", w(u => u.splice(i, 1))); lies("Zu viel", w(u => u.splice(i, 0, z())));
  lies("Zwei falsch", w(u => { u[i] = z(); u[(i + 1 + j) % 9] = z(); })); lies("Doppelzeichen", w(u => u[j] = u[j + 1] = z())); lies("Zufall", w(u => u.forEach((_, a) => u[a] = z())));
  if (k < 500) lies("Unleserlich", w(u => { for (let a = R(5); a >= 0; a--) u[R(9)] = "?"; })); }
for (let k = 0; k < 3000; k++) { const d = Array.from({ length: 6 }, () => R(32)), i = R(5), a = 3 + R(7); d[i] = 1; d[i + 1] = a; const c = P.encode(d.reduce((s, x) => s * 32 + x, 0)).replace(/-/g, "").split("");
  c[i] = "" + a; c[i + 1] = "0"; lies("Verhört", c.join("")); d[i] = a; d[i + 1] = 0; const e = P.encode(d.reduce((s, x) => s * 32 + x, 0)).replace(/-/g, "").split(""); e[i] = "1"; e[i + 1] = "" + a; lies("Verhört", e.join("")); }
const WILD = [...Z, ...Z.toLowerCase(), ..."ilouILOU?-_ ./–—*äöüßÄ€\t\n\u00a0\u2009\ufeff😀"];
for (let k = 0; k < 20000; k++) lies("Wilde Eingaben", Array.from({ length: k % 16 }, () => WILD[R(WILD.length)]).join(""));
lies("Wilde Eingaben", "A".repeat(1500)); lies("Wilde Eingaben", "?".repeat(1500));
/* Manche Zeichen (ŉ, ǰ, Ligaturen) zerlegt JavaScript beim Großschreiben. In C++ gelten sie als ein unleserliches Zeichen, nur ß wird auch dort SS. */
for (let c = 1; c < 0x11000; c++) if (c < 0xd800 || c > 0xdfff) { const x = String.fromCodePoint(c), t = "0004K76J" + x;
  if (x.toUpperCase().length === x.length || x === "ß") lies("Jedes Unicode-Zeichen", t); else { const r = P.decode("0004K76J?"); neu("Zerlegte Zeichen", "D " + hex(t), [r.status, r.code, r.nummer, r.grund].join("|"), t); } }

for (let k = 0; k < 20000; k++) lege("Ort zu Code", 47 + bruch() * 8.3, 5.6 + bruch() * 9.7);
for (const b of [47.2, 47.1999999, 55.0999999, 55.1, NaN, Infinity, -Infinity, 1e300, -52]) for (const l of [5.8, 5.7999999, 15.0999999, 15.1, NaN, Infinity, 1e300, 0]) lege("Ort am Rand", b, l);
for (let i = 0; i <= 32768; i += 7) for (const d of [-1, 0, 1]) { const b = Math.ceil(472000000 + i * 79000000 / 32768) + d, l = Math.ceil(58000000 + i * 93000000 / 32768) + d;
  neu("Feldgrenzen", "K " + b + " " + l, oder(() => O.encode(b / 1e7, l / 1e7))); }
for (const [b, l] of [[2147483647, 2147483647], [-2147483648, -2147483648], [0, 0]]) neu("Feldgrenzen", "K " + b + " " + l, "-");
for (let i = 0; i < 32768; i++) ort("Code zu Ort", P.encode(i * 32768 + (i * 7919) % 32768)); ort("Code zu Ort", "NH3-T2B-SXY"); ort("Code zu Ort", "NH3"); ort("Code zu Ort", "");
for (let k = 0; k < 5000; k++) { const [a, b, c, d] = [47.2 + bruch() * 7.9, 5.8 + bruch() * 9.3, 47.2 + bruch() * 7.9, 5.8 + bruch() * 9.3], w = O.weg({ breite: a, laenge: b }, { breite: c, laenge: d });
  neu("Entfernung und Richtung", ["W", a, b, c, d].join(" "), [w.meter.toFixed(3), w.grad.toFixed(6), w.richtung].join("|")); }

const alle = Object.entries(faelle).flatMap(([art, l]) => l.map(f => ({ art, ...f })));
/* Kaputtes UTF-8: Das Ergebnis ist egal, nur abstürzen oder über das Textende lesen darf nichts. */
const muell = Array.from({ length: 5000 }, (_, k) => "D " + (Buffer.from(Array.from({ length: k % 14 }, () => 1 + R(255))).toString("hex") || "-"));
const lauf = spawnSync(programm, { input: alle.map(f => f.auftrag).concat(muell).join("\n") + "\n", encoding: "utf8", maxBuffer: 1 << 28 }), aus = lauf.stdout.split(/\r?\n/);
if (lauf.status !== 0) { console.error("FEHLER  Programm endet mit " + (lauf.signal || lauf.status) + "\n" + lauf.stderr.slice(0, 3000)); process.exit(1); }
const nah = (ist, soll) => { const a = (ist || "").split("|"), b = soll.split("|"); return a.length === b.length && b.every((x, i) => x === a[i] || (/^\d+\.\d+$/.test(x) && Math.abs(x - a[i]) < 0.0011)); };
const bilanz = {}; alle.forEach((f, i) => { const b = bilanz[f.art] = bilanz[f.art] || { n: 0, falsch: [] }; b.n++; if (!(aus[i] === f.soll || nah(aus[i], f.soll))) b.falsch.push(f.zeig + ": C++ " + aus[i] + ", JavaScript " + f.soll); });
for (const [art, b] of Object.entries(bilanz)) { console.log((b.falsch.length ? "FEHLER  " : "ok      ") + art.padEnd(26) + String(b.n).padStart(6) + " Fälle" + (b.falsch.length ? ", " + b.falsch.length + " abweichend" : "")); if (b.falsch.length) { process.exitCode = 1; b.falsch.slice(0, 3).forEach(t => console.log("          " + t)); } }
const antworten = aus.slice(alle.length, -1), gut = antworten.length === muell.length && antworten.every(a => /^(ok|repariert)\|[0-9A-Z]{3}-[0-9A-Z]{3}-[0-9A-Z]{3}\|\d+\|.+$|^unklar\|\|0\|.+$/.test(a));
if (!gut) process.exitCode = 1; console.log((gut ? "ok      " : "FEHLER  ") + "Kaputtes UTF-8".padEnd(26) + String(muell.length).padStart(6) + " Fälle");
const version = f => fs.readFileSync(path.join(__dirname, f), "utf8").match(/version"?\s*[:=]\s*"?([\d.]+)/)[1];
if (version("library.properties") !== version("package.json")) { process.exitCode = 1; console.log("FEHLER  Version in library.properties und package.json verschieden"); }
console.log(process.exitCode ? "FEHLGESCHLAGEN" : "C++ und JavaScript stimmen überein (" + alle.length + " Fälle, " + compiler.join(" ").split(/[\\/]/).pop() + ")");

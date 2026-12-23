/* Misst, ob sich der IBAN-Retter für Österreich, die Schweiz und die Niederlande lohnt. Alle Konten sind ausgedacht.
 * Aufruf: node werkzeuge/laender-messen.mjs [Anzahl je Fehlerart, Vorgabe 3000]
 * Lädt die Bankverzeichnisse von OeNB, SIX und Betaalvereniging Nederland. Gespeichert wird davon nichts.
 * Deutschland läuft als Kontrolle mit und muss die Zahlen aus IBAN.md treffen. */
import { createRequire } from "node:module"; import zlib from "node:zlib"; import { zufall } from "./iban-messen.mjs";
const R = createRequire(import.meta.url)("../ibanretter.js"), I = R.innen, N = +process.argv[2] || 3000;
const ZI = "0123456789", BU = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
async function hole(u) { for (let v = 1; ; v++) try { const a = await fetch(u, { headers: { "User-Agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(12000) }); if (!a.ok) throw new Error("Antwort " + a.status); return Buffer.from(await a.arrayBuffer()); } catch (e) { if (v === 3) throw new Error(u + ": " + e.message); } }

/* Eine Datei aus einer ZIP (xlsx) lesen, über das Verzeichnis am Ende. */
function ausZip(b, name) {
  for (let p = b.readUInt32LE(b.lastIndexOf("PK\x05\x06", undefined, "latin1") + 16); b.readUInt32LE(p) === 0x02014b50;) {
    const lang = b.readUInt16LE(p + 28), kopf = b.readUInt32LE(p + 42);
    if (b.toString("utf8", p + 46, p + 46 + lang) === name) { const von = kopf + 30 + b.readUInt16LE(kopf + 26) + b.readUInt16LE(kopf + 28), roh = b.subarray(von, von + b.readUInt32LE(p + 20)); return (b.readUInt16LE(p + 10) ? zlib.inflateRawSync(roh) : roh).toString("utf8"); }
    p += 46 + lang + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32); }
  throw new Error(name + " fehlt in der Datei"); }

async function banken() {
  const [at, ch, nlSeite] = await Promise.all([hole("https://www.oenb.at/docroot/downloads_observ/sepa-zv-vz_gesamt.csv"), hole("https://api.six-group.com/api/epcd/bankmaster/v3/bankmaster.json"), hole("https://www.betaalvereniging.nl/kennisbank/iban-en-bic/")]);
  const zeilen = new TextDecoder("windows-1252").decode(at).split(/\r?\n/).map(z => z.split(";")), k = zeilen.findIndex(z => z.includes("Bankleitzahl")), B = zeilen[k].indexOf("Bankleitzahl"), S = zeilen[k].indexOf("SWIFT-Code");
  const AT = zeilen.slice(k + 1).filter(z => z[S]).map(z => z[B].trim().padStart(5, "0"));
  const CH = JSON.parse(ch).entries.filter(e => e.country !== "LI").map(e => String(e.iid).padStart(5, "0"));   // samt alten Nummern, die weiter gelten
  const x = await hole(new URL(nlSeite.toString("utf8").match(/href="([^"]*BIC-lijst-NL[^"]*\.xlsx)"/i)[1], "https://www.betaalvereniging.nl/"));
  const texte = [...ausZip(x, "xl/sharedStrings.xml").matchAll(/<si>([^]*?)<\/si>/g)].map(m => m[1].replace(/<[^>]+>/g, "").trim());
  const NL = [...ausZip(x, "xl/worksheets/sheet1.xml").matchAll(/<c r="B\d+"[^>]*t="s"[^>]*><v>(\d+)<\/v>/g)].map(m => texte[+m[1]]).filter(t => /^[A-Z]{4}$/.test(t));
  for (const [l, b, min] of [["AT", AT, 300], ["CH", CH, 500], ["NL", NL, 50]]) if (new Set(b).size < min) throw new Error(l + ": nur " + new Set(b).size + " Banken, das Format hat sich wohl geändert");
  return { AT: [...new Set(AT)], CH: [...new Set(CH)], NL: [...new Set(NL)] }; }

/* z ist die IBAN ohne Land. form: je Stelle z = Ziffer, b = Buchstabe. */
const zahl = s => [...s].map(c => /\d/.test(c) ? c : BU.indexOf(c) + 10).join(""), rest97 = s => { let r = 0; for (const c of s) r = (r * 10 + +c) % 97; return r; };
function land(kurz, form, bank, laengen, konto = () => true) {
  const n = form.length, bl = form.length - Math.max(...laengen) - 2, menge = new Set(bank), muster = new RegExp("^" + [...form].map(c => c === "b" ? "[A-Z]" : "\\d").join("") + "$"), lk = zahl(kurz);
  const summe = z => rest97(zahl(z.slice(2)) + lk + z.slice(0, 2)) === 1 && z.slice(0, 2) >= "02" && z.slice(0, 2) <= "98";
  const aus = (b, k) => { const p = 98 - rest97(zahl(b + k) + lk + "00"); return String(p).padStart(2, "0") + b + k; };
  return { kurz, n, form, muster, summe, bank: z => menge.has(z.slice(2, 2 + bl)), konto, anzahl: menge.size,
    neu(z) { for (;;) { const b = bank[Math.floor(z() * bank.length)]; for (let v = 0; v < 400; v++) { const l = laengen[Math.floor(z() * laengen.length)], k = String(Math.floor((1 + z() * 9) * 10 ** (l - 1))).padStart(n - 2 - bl, "0"), s = aus(b, k); if (konto(s)) return s; } } } }; }

/* Dieselben Fehlerarten wie in ibanretter.js, nur für beliebige Länge und Buchstaben. */
const zeichen = (L, i) => L.form[i] === "b" ? BU : ZI, setz = (s, i, t, n = t.length) => s.slice(0, i) + t + s.slice(i + n);
export function kandidaten(L, y) {
  const F = new Map(), n = L.n, rein = (z, g) => { if (z !== y && L.muster.test(z) && !(F.get(z) >= g)) F.set(z, g); };
  if (y.length === n) for (let i = 0; i < n; i++) { const u = y[i], v = y[i + 1];
    for (const c of zeichen(L, i)) rein(setz(y, i, c), 44);
    if (i < n - 1) { rein(setz(y, i, v + u), 54); if (u === v) for (const c of zeichen(L, i)) rein(setz(y, i, c + c), 6); if (u === "1" && v > "2" && v <= "9") rein(setz(y, i, v + "0"), 5); if (v === "0" && u > "2" && u <= "9") rein(setz(y, i, "1" + u), 5); }
    if (i < n - 2) rein(setz(y, i, y[i + 2] + v + u), 4); }
  if (y.length === n - 1) for (let i = 0; i < n; i++) for (const c of zeichen(L, i)) rein(setz(y, i, c, 0), 1);
  if (y.length === n + 1) for (let i = 0; i <= n; i++) rein(setz(y, i, "", 1), 1);
  return F; }
const wahl = (z, l) => l[Math.floor(z() * l.length)], st = (z, n) => Math.floor(z() * n);
const FEHLER = {
  "ein Zeichen falsch": (L, s, z) => { const i = st(z, L.n); return setz(s, i, wahl(z, zeichen(L, i))); },
  "Nachbarn vertauscht": (L, s, z) => { const i = st(z, L.n - 1); return setz(s, i, s[i + 1] + s[i]); },
  "ein Zeichen fehlt": (L, s, z) => setz(s, st(z, L.n), "", 1),
  "ein Zeichen zu viel": (L, s, z) => { const i = st(z, L.n + 1); return setz(s, i, wahl(z, zeichen(L, Math.min(i, L.n - 1))), 0); } };
function miss(L, art, zusatz) {
  const z = zufall(97), e = { eine: 0, bis3: 0, erste: 0, dabei: 0 };
  for (let k = 0; k < N;) { const s = L.neu(z); let y = s; for (let v = 0; v < 60 && y === s; v++) y = FEHLER[art](L, s, z); if (y === s) continue; k++;
    let l = [...kandidaten(L, y)].filter(([q]) => L.summe(q) && L.bank(q) && L.konto(q)).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(a => a[0]);
    if (zusatz) l = l.filter(q => I.patzerzeichen(q.padEnd(20, "0")) === I.patzerzeichen(s.padEnd(20, "0")));
    if (l.length === 1 && l[0] === s) e.eine++; if (l.length <= 3) e.bis3++; if (l[0] === s) e.erste++; if (l.includes(s)) e.dabei++; }
  for (const k in e) e[k] = Math.round(e[k] / N * 1000) / 10; return e; }

const B = await banken(), elf = z => [...z.slice(6)].reduce((s, c, i) => s + c * (10 - i), 0) % 11 === 0, L = {
  "Deutschland (Kontrolle)": land("DE", "z".repeat(20), Object.keys(R.banken), [7, 8, 9, 10, 10, 10], z => I.konto(z) !== false),
  "Österreich": land("AT", "z".repeat(18), B.AT, [8, 9, 10, 11, 11, 11]),
  "Schweiz": land("CH", "z".repeat(19), B.CH, [9, 10, 11, 12, 12, 12]),
  "Niederlande": land("NL", "zzbbbb" + "z".repeat(10), B.NL, [9, 9, 10]),
  "Niederlande, nur alte Konten mit Elferprobe": land("NL", "zzbbbb" + "z".repeat(10), B.NL, [9, 9, 10], elf) };

/* Kontrolle: Für Deutschland müssen genau die Kandidaten des echten Kerns herauskommen. */
{ const D = L["Deutschland (Kontrolle)"], z = zufall(5); for (let k = 0; k < 200; k++) { const s = D.neu(z), y = Object.values(FEHLER)[k % 4](D, s, z); if (y === s) continue;
  const a = [...kandidaten(D, y).keys()].sort().join(), b = I.kandidaten(y).map(q => q.z).sort().join(); if (a !== b || D.summe(s) !== I.summe(s)) throw new Error("Kandidaten weichen vom Kern ab bei " + y); } }

console.log(N + " Fälle je Zeile, Angaben in Prozent. eine: genau eine Lösung, bis3: höchstens drei, erste: erster Vorschlag stimmt, dabei: richtige Lösung ist dabei");
for (const name in L) { console.log("\n" + name + ", " + L[name].anzahl + " Banken"); const t = {}; for (const art in FEHLER) { t[art] = miss(L[name], art); if (!L[name].form.includes("b")) t[art]["eine, mit Patzerzeichen"] = miss(L[name], art, true).eine; } console.table(t); }

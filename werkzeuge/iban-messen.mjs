/* Misst, wie oft der IBAN-Retter einen Fehler findet. Alle Konten sind ausgedacht (Zufall, passend zur Prüfziffer der Bank).
 * Aufruf: node werkzeuge/iban-messen.mjs [Anzahl je Fehlerart, Vorgabe 6000] */
import { createRequire } from "node:module"; import path from "node:path"; import { fileURLToPath } from "node:url";
const R = createRequire(import.meta.url)("../ibanretter.js"), I = R.innen, BLZ = Object.keys(R.banken), ZI = "0123456789";
export function zufall(saat) { return () => (saat = (saat * 48271) % 2147483647) / 2147483647; }
/* Erst die Bank (alle gleich häufig), dann ein Konto mit 7 bis 10 Stellen, das zu ihrer Prüfziffer passt. */
export function konto(z) { for (;;) { const b = BLZ[Math.floor(z() * BLZ.length)];
  for (let v = 0; v < 400; v++) { const n = [7, 8, 9, 10, 10, 10][Math.floor(z() * 6)], k = String(Math.floor((1 + z() * 9) * 10 ** (n - 1))).slice(0, n), s = I.aus(b, k); if (I.gueltig(s)) return s; } } }
const wahl = (z, l) => l[Math.floor(z() * l.length)], stelle = (z, n) => Math.floor(z() * n), setz = (s, i, t, n = t.length) => s.slice(0, i) + t + s.slice(i + n);
export const FEHLER = {
  "eine Ziffer falsch": (s, z) => { const i = stelle(z, 20); return setz(s, i, wahl(z, ZI)); },
  "Nachbarn vertauscht": (s, z) => { const i = stelle(z, 19); return setz(s, i, s[i + 1] + s[i]); },
  "über eins hinweg vertauscht": (s, z) => { const i = stelle(z, 18); return setz(s, i, s[i + 2] + s[i + 1] + s[i]); },
  "Doppelziffer falsch": (s, z) => { const i = stelle(z, 19), c = wahl(z, ZI); return s[i] === s[i + 1] ? setz(s, i, c + c) : s; },
  "eine Ziffer fehlt": (s, z) => setz(s, stelle(z, 20), "", 1),
  "eine Ziffer zu viel": (s, z) => setz(s, stelle(z, 21), wahl(z, ZI), 0),
  "eine Ziffer unleserlich": (s, z) => setz(s, stelle(z, 20), "?"),
  "zwei Ziffern unleserlich": (s, z) => { const i = stelle(z, 20); let j; do j = stelle(z, 20); while (j === i); return setz(setz(s, i, "?"), j, "?"); },
};
export function miss(art, anzahl, saat = 97, zusatz = false) {
  const z = zufall(saat), e = { eindeutig: 0, erster: 0, dabei: 0, falsch: 0, unklar: 0 };
  for (let n = 0; n < anzahl;) { const s = konto(z); let y = s; for (let v = 0; v < 60 && y === s; v++) y = FEHLER[art](s, z); if (y === s) continue; n++;
    const r = R.pruefe("DE" + y + (zusatz ? "/" + I.patzerzeichen(s) : "")), l = r.vorschlaege.map(v => v.iban.replace(/\D/g, ""));
    if (r.status === "unklar") e.unklar++; if (l[0] === s) { e.erster++; if (l.length === 1) e.eindeutig++; } if (l.includes(s)) e.dabei++; if (l.length === 1 && l[0] !== s || r.status === "ok") e.falsch++; }
  for (const k in e) e[k] = Math.round(e[k] / anzahl * 1000) / 10; return e; }
/* Wie viel bringt jede Kontrolle? Anteil der Fälle mit genau einer Lösung bei einer falschen Ziffer. */
export function stufen(anzahl, saat = 97) {
  const z = zufall(saat), t = [0, 0, 0, 0, 0]; const F = FEHLER["eine Ziffer falsch"];
  for (let n = 0; n < anzahl; n++) { const s = konto(z); let y = s; while (y === s) y = F(s, z); const k = I.kandidaten(y).map(k => k.z).filter(I.summe), b = k.filter(x => R.banken[x.slice(2, 10)]), g = b.filter(I.gueltig), x = I.patzerzeichen(s);
    [k, b, g, g.filter(q => I.patzerzeichen(q)[0] === x[0]), g.filter(q => I.patzerzeichen(q) === x)].forEach((l, i) => { if (l.length === 1) t[i]++; }); }
  return t.map(v => Math.round(v / anzahl * 1000) / 10); }
/* Zwei falsche Ziffern zugleich: Das kann er nicht reparieren. Wie oft schlägt er trotzdem etwas vor? */
export function doppelt(anzahl, saat = 97, zusatz = false) {
  const z = zufall(saat), F = FEHLER["eine Ziffer falsch"], e = { "als gültig durchgewinkt": 0, "genau ein (falscher) Vorschlag": 0, "mehrere Vorschläge": 0, "unklar": 0 };
  for (let n = 0; n < anzahl;) { const s = konto(z); let y = s; for (let i = 0; i < 2; i++) { const v = y; while (y === v) y = F(v, z); } if ([...y].filter((c, i) => c !== s[i]).length < 2) continue; n++;
    const r = R.pruefe("DE" + y + (zusatz ? "/" + I.patzerzeichen(s) : "")), warnt = r.zweifel; e[r.status === "ok" && !warnt ? "als gültig durchgewinkt" : r.status === "unklar" || warnt || (r.hinweise || []).some(h => /Patzerzeichen/.test(h)) ? "unklar" : r.status === "repariert" ? "genau ein (falscher) Vorschlag" : "mehrere Vorschläge"]++; }
  for (const k in e) e[k] = Math.round(e[k] / anzahl * 1000) / 10; return e; }
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const N = +process.argv[2] || 6000; console.log("Bankliste vom " + R.stand + ", " + N + " Fälle je Zeile, Angaben in Prozent\n\nGenau eine Lösung bei einer falschen Ziffer:");
  const t = stufen(N); ["nur Prüfsumme der IBAN", "+ echte Bankleitzahl", "+ Prüfziffer des Kontos", "+ 1 Patzerzeichen", "+ 2 Patzerzeichen"].forEach((n, i) => console.log("  " + n.padEnd(28) + t[i]));
  for (const zus of [false, true]) { console.log("\n" + (zus ? "Mit" : "Ohne") + " Patzerzeichen:"); const s = {}; for (const a in FEHLER) s[a] = miss(a, N, 97, zus); console.table(s); console.log("Zwei falsche Ziffern zugleich:", doppelt(N, 97, zus)); }
}

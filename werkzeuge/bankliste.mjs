/* Holt die aktuelle Bankleitzahlendatei der Bundesbank, schreibt bankliste.js neu und erneuert die KENNUNG in iban/sw.js und stimmt/sw.js.
 * Aufruf: node werkzeuge/bankliste.mjs            (lädt von bundesbank.de)
 *         node werkzeuge/bankliste.mjs DATEI.csv 2026-12-07 2027-03-07   (nimmt eine schon geladene Datei samt Gültigkeit)
 * Neue Listen gelten ab dem Montag nach dem ersten Samstag im März, Juni, September und Dezember. */
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { erneuere } from "./kennung.mjs";
const WURZEL = path.join(import.meta.dirname, ".."), ZIEL = path.join(WURZEL, "bankliste.js"), laden = createRequire(import.meta.url);
const SEITE = "https://www.bundesbank.de/de/aufgaben/unbarer-zahlungsverkehr/serviceangebot/bankleitzahlen/download-bankleitzahlen-602592";
let [datei, von, bis] = process.argv.slice(2), roh;
const iso = t => t.split(".").reverse().join("-");
async function hole(u) { const a = await fetch(u); if (!a.ok) throw new Error(u + " antwortet mit " + a.status); return a; }
if (datei) roh = fs.readFileSync(datei);
else {
  const html = await (await hole(SEITE)).text(), link = html.match(/href="([^"]*blz-aktuell-csv-data\.csv)"/);
  if (!link) throw new Error("Download-Link nicht gefunden. Datei von Hand laden und als Argument angeben: " + SEITE);
  const gilt = html.match(/CSV[^]*?gültig vom (\d\d\.\d\d\.\d{4}) bis (\d\d\.\d\d\.\d{4})/) || html.match(/gültig vom (\d\d\.\d\d\.\d{4}) bis (\d\d\.\d\d\.\d{4})/);
  if (!gilt) throw new Error("Gültigkeit nicht gefunden"); von = iso(gilt[1]); bis = iso(gilt[2]);
  roh = Buffer.from(await (await hole(new URL(link[1], SEITE))).arrayBuffer());
}
if (!/^\d{4}-\d\d-\d\d$/.test(von) || !/^\d{4}-\d\d-\d\d$/.test(bis)) throw new Error("Gültigkeit als JJJJ-MM-TT JJJJ-MM-TT angeben");
const zeilen = new TextDecoder("windows-1252").decode(roh).split(/\r?\n/).filter(Boolean).map(z => z.split(";").map(f => f.replace(/^"|"$/g, "")));
const kopf = zeilen.shift(), sp = n => { const i = kopf.indexOf(n); if (i < 0) throw new Error("Spalte fehlt: " + n); return i; };
const B = sp("Bankleitzahl"), M = sp("Merkmal"), N = sp("Bezeichnung"), P = sp("Prüfzifferberechnungsmethode");
const liste = zeilen.filter(z => z[M] === "1").map(z => [z[B], z[P], z[N].replace(/[;`\\$]/g, " ").trim()]).sort((a, b) => a[0] < b[0] ? -1 : 1);
const kennt = laden(path.join(WURZEL, "kontopruefung.js")).verfahren, fremd = [...new Set(liste.map(z => z[1]).filter(v => !kennt.includes(v)))];
if (liste.length < 2500 || liste.some(z => !/^\d{8}$/.test(z[0]))) throw new Error("Die Datei sieht falsch aus: " + liste.length + " Banken");
/* bankliste.js ist ausführbarer Code: nur Zeilen durchlassen, die genau so aussehen wie erwartet. */
const fremdes = liste.map(z => z.join(";")).find(z => !/^\d{8};[0-9A-E]\d;[^\s;`\\$][^;`\\$\p{Cc}\u2028\u2029]*$/u.test(z)); if (fremdes !== undefined) throw new Error("Unerwartete Zeile, bankliste.js bleibt unverändert: " + JSON.stringify(fremdes));
let alt = new Map(); try { alt = new Map(laden(ZIEL).zeilen.map(z => [z.slice(0, 8), z])); } catch {}
fs.writeFileSync(ZIEL, "/* Banken in Deutschland: Bankleitzahl;Prüfzifferverfahren;Name. Quelle: Deutsche Bundesbank, Bankleitzahlendatei.\n" +
  " * Nicht von Hand ändern, sondern mit \"node werkzeuge/bankliste.mjs\" erneuern. */\n" +
  "var bankliste = { quelle: \"Deutsche Bundesbank\", von: \"" + von + "\", bis: \"" + bis + "\", zeilen: `\n" + liste.map(z => z.join(";")).join("\n") + "\n`.trim().split(/\\r?\\n/) };\n" +
  "if (typeof module !== \"undefined\") module.exports = bankliste;\n");
const neu = new Map(liste.map(z => [z[0], z.join(";")]));
const kennungen = erneuere(WURZEL);
console.log(liste.length + " Banken, gültig " + von + " bis " + bis);
if (alt.size) console.log("neu: " + [...neu.keys()].filter(k => !alt.has(k)).length + ", weggefallen: " + [...alt.keys()].filter(k => !neu.has(k)).length + ", geändert: " + [...neu].filter(([k, z]) => alt.has(k) && alt.get(k) !== z).length);
if (fremd.length) console.log("ACHTUNG, unbekannte Prüfzifferverfahren (Konten dieser Banken werden nicht geprüft): " + fremd.join(", "));
if (kennungen.length) console.log(kennungen.join("\n"));

/* Prüft den IBAN-Retter. Aufruf: node test-iban.js   (läuft auch über npm test) */
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const R = require("./ibanretter.js"), K = require("./kontopruefung.js"), L = require("./bankliste.js"), I = R.innen;
let gruppen = 0, fehler = 0;
async function pruefe(name, f) { gruppen++; try { await f(); console.log("ok      " + name); } catch (e) { fehler++; process.exitCode = 1; console.log("FEHLER  " + name + "\n        " + e.message); } }
const gleich = (ist, soll, wo = "") => { if (ist !== soll) throw new Error(wo + ": ist " + JSON.stringify(ist) + ", soll " + JSON.stringify(soll)); };
const wahr = (b, wo) => { if (!b) throw new Error(wo); };
const MUSTER = "DE89 3704 0044 0532 0130 00", z = s => s.replace(/\D/g, "");

(async () => {
await pruefe("Kontoprüfziffern: Vergleichskonten aller Verfahren", () => {
  const T = JSON.parse(fs.readFileSync(path.join(__dirname, "testdaten", "iban-konten.json"), "utf8")); let n = 0;
  for (const v in T) for (const [liste, soll] of [["g", true], ["u", false]]) for (const x of T[v][liste]) { n++; gleich(K.passt(v, x.slice(0, 8), x.slice(8)), soll, "Verfahren " + v + ", BLZ und Konto " + x); }
  wahr(n > 2000, "nur " + n + " Vergleiche"); gleich(Object.keys(T).length, K.verfahren.length, "Anzahl Verfahren"); });

await pruefe("Bankliste vollständig, jedes Verfahren bekannt", () => {
  wahr(L.zeilen.length > 2500, L.zeilen.length + " Banken"); gleich(new Set(L.zeilen.map(t => t.slice(0, 8))).size, L.zeilen.length, "doppelte Bankleitzahl"); wahr(L.von < L.bis, "Gültigkeit");
  for (const t of L.zeilen) { wahr(/^\d{8};[0-9A-E]\d;\S/.test(t), "Zeile: " + t); wahr(K.verfahren.includes(t.split(";")[1]), "unbekanntes Verfahren: " + t); } });

await pruefe("Gültige IBAN, auch mit Beiwerk", () => {
  for (const t of [MUSTER, "de89370400440532013000", "IBAN: DE89-3704-0044-0532-0130-00", "89 3704 0044 0532 0130 00", "DE89 37O4 0044 0532 0l30 00"]) { const r = R.pruefe(t); gleich(r.status, "ok", t); gleich(r.iban, MUSTER, t); gleich(r.bank, "Commerzbank", t); gleich(r.zweifel, false, t); }
  gleich(R.aus("37040044", "532013000"), MUSTER, "aus BLZ und Konto"); });

await pruefe("Einzelne Fehler werden benannt", () => {
  for (const [t, grund] of [["DE89 3704 0044 0523 0130 00", "Stelle 15 und 16 waren vertauscht"], ["DE89 3704 0044 0532 0138 00", "Stelle 20 war falsch: gemeint 0, getippt 8"], ["DE89 3704 0044 0532 0300 0", "Stelle 18 hat gefehlt: eine 1"],
    ["DE89 3704 0044 0532 0130 000", "Stelle 20 war zu viel: eine 0"], ["DE89 3704 0044 05?2 01?0 00", "Unleserlich an Stelle 15, 19: 3, 3"]]) { const r = R.pruefe(t); gleich(r.status, "repariert", t); gleich(r.iban, MUSTER, t); gleich(r.grund, grund, t); } });

await pruefe("Stimmige Prüfsumme bei falscher Bank oder falschem Konto weckt Zweifel", () => {
  for (const [b, k] of [["99999999", "532013000"], ["37040044", "532013100"]]) { const r = R.pruefe(R.aus(b, k)); gleich(r.status, "ok", b); gleich(r.zweifel, true, b + "/" + k); wahr(r.hinweise.length, "ohne Hinweis"); } });

await pruefe("Unbrauchbare Eingaben bleiben unklar", () => {
  for (const t of ["", "DE", "DE89", "AT61 1904 3002 3457 3201", "DE89 3704 0044 0532 0130 0000", "DE89 ???? 0044 0532 0130 00", "DE89 3704 ?044 0532 0130 0", "DE89 3704 0044 0532 0130 XX", "<img src=x>"]) { const r = R.pruefe(t); gleich(r.status, "unklar", t); gleich(r.vorschlaege.length, 0, t); wahr(r.grund, t + " ohne Grund"); } });

await pruefe("Patzerzeichen: fester Wert, Alphabet wie beim Patzercode", () => {
  gleich(R.patzerzeichen(MUSTER), "AX", "Muster"); gleich(R.pruefe(MUSTER, "ax").zweifel, false, "passend"); gleich(R.pruefe(MUSTER + " / AX").zweifel, false, "mit Schrägstrich"); gleich(R.pruefe(MUSTER, "AY").zweifel, true, "falsch");
  if (fs.existsSync(path.join(__dirname, "patzercode.js"))) gleich(I.zeichen, require("./patzercode.js").zeichen, "Alphabet"); });

await pruefe("Liste: findet IBANs zwischen Namen, Beträgen und Spalten", () => {
  const l = R.liste(["Name;IBAN;Betrag", "Max Muster;" + MUSTER + ";100,00", "", "Erika Beispiel\tDE89370400440523013000\t12", "Verein e.V. DE89 3704 0044 0532 0130 00 Sparkasse 250", "Kurz DE89 3704 0044 0532 0300 0 100,00", MUSTER + " an DE89-3704-0044-0532-0138-00"].join("\r\n"));
  gleich(l.eintraege.map(e => e.zeile + ":" + e.ergebnis.status).join(" "), "2:ok 4:repariert 5:ok 6:repariert 7:ok 7:repariert", "Zeilen"); for (const e of l.eintraege) gleich(e.ergebnis.iban, MUSTER, "Zeile " + e.zeile);
  gleich(l.eintraege[1].rest, "Erika Beispiel 12", "Rest der Zeile"); gleich(l.eintraege[1].eingabe, "DE89370400440523013000", "Eingabe"); gleich(l.ohne.join(), "1", "Zeilen ohne IBAN"); });
await pruefe("Liste: ganze Ziffern dahinter gehören nicht zur IBAN, überzählige Ziffern schon", () => {
  for (const [zeile, status, grund] of [[MUSTER + " 100", "ok", /kein Fehler/], ["DE89 3704 0044 0532 0300 0 100", "repariert", /Stelle 18 hat gefehlt/], ["DE89 3704 0044 0532 0300 0 10,00", "repariert", /Stelle 18 hat gefehlt/], ["DE89 3704 0044 0532 0130 000", "repariert", /zu viel/], ["DE89 3704 0044 0532 0130 0000", "unklar", /Zu lang: 2/], ["DE89 3704 0044", "unklar", /Zu kurz/], ["DE89 3704 00X4 0532 0130 00", "unklar", /Unerlaubtes Zeichen: X/], ["DE89 3704 0044 05?2 01?0 00", "repariert", /Unleserlich/]]) {
    const l = R.liste(zeile); gleich(l.eintraege.length, 1, zeile + " Treffer"); gleich(l.eintraege[0].ergebnis.status, status, zeile); wahr(grund.test(l.eintraege[0].ergebnis.grund), zeile + ": " + l.eintraege[0].ergebnis.grund); } });
await pruefe("Liste: andere Nummern lösen keinen Fehlalarm aus, werden aber genannt", () => {
  const l = R.liste(["DE98ZZZ09999999999", "USt-IdNr. DE123456789", "DE 12345 Berlin", "COBADEFFXXX", "Wien AT61 1904 3002 3457 3201", "NL91ABNA0417164300", "   ", "DE98 ZZZ 0999 9999 999"].join("\n"));
  gleich(l.eintraege.length, 0, "Treffer"); gleich(l.ohne.join(), "1,2,3,4,8", "ohne IBAN"); gleich(l.ausland.join(), "5,6", "ausländisch"); gleich(R.liste("").eintraege.length + R.liste("").ohne.length, 0, "leer"); });
await pruefe("Liste: 5.000 Zeilen in unter fünf Sekunden", () => {
  const zeilen = Array.from({ length: 5000 }, (_, i) => "Mitglied " + i + ";" + (i % 20 ? MUSTER : "DE89 3704 0044 0523 0130 00")), a = Date.now(), l = R.liste(zeilen.join("\n")); gleich(l.eintraege.filter(e => e.ergebnis.status === "repariert").length, 250, "Fehler"); wahr(Date.now() - a < 5000, (Date.now() - a) + " ms"); });

const M = await import("./werkzeuge/iban-messen.mjs");
await pruefe("Patzerzeichen erkennen jede Änderung an ein oder zwei Ziffern", () => {
  const r = M.zufall(5), s = M.konto(r), p = I.patzerzeichen(s);
  for (let i = 0; i < 20; i++) for (let c = 0; c < 10; c++) { const a = s.slice(0, i) + c + s.slice(i + 1); if (a !== s) wahr(I.patzerzeichen(a) !== p, "Stelle " + i);
    for (let j = i + 1; j < 20; j++) for (let d = 0; d < 10; d++) { const b = a.slice(0, j) + d + a.slice(j + 1); if (b !== s) wahr(I.patzerzeichen(b) !== p, "Stellen " + i + ", " + j); } } });

/* Die Untergrenzen stehen so in IBAN.md. Wer dort eine Zahl ändert, ändert sie auch hier. */
await pruefe("Quoten aus IBAN.md", () => {
  const N = 1500, soll = { "eine Ziffer falsch": [80, 90], "Nachbarn vertauscht": [80, 98], "über eins hinweg vertauscht": [79, 79], "Doppelziffer falsch": [83, 83], "eine Ziffer fehlt": [87, 93], "eine Ziffer zu viel": [98, 98.5], "eine Ziffer unleserlich": [100, 100], "zwei Ziffern unleserlich": [92, 95] };
  for (const a in soll) { const e = M.miss(a, N); wahr(e.eindeutig >= soll[a][0], a + ": eindeutig nur " + e.eindeutig); wahr(e.erster >= soll[a][1], a + ": erster Vorschlag nur " + e.erster); wahr(e.dabei >= 99.7, a + ": dabei nur " + e.dabei); wahr(e.falsch <= 0.2, a + ": falsch " + e.falsch); }
  for (const a in soll) { const e = M.miss(a, 500, 11, true); wahr(e.eindeutig >= 99.5, a + " mit Patzerzeichen: nur " + e.eindeutig); }
  const s = M.stufen(1500); wahr(s[0] < 12 && s[1] > 50 && s[1] < 60 && s[2] > 80, "Stufen: " + s); });
await pruefe("Zwei Fehler zugleich: selten ein falscher Einzelvorschlag", () => {
  const d = M.doppelt(3000), w = "genau ein (falscher) Vorschlag"; wahr(d[w] < 8.5, "ohne Patzerzeichen " + d[w]); wahr(d["als gültig durchgewinkt"] < 0.5, "durchgewinkt " + d["als gültig durchgewinkt"]); const p = M.doppelt(1000, 97, true); wahr(p[w] < 1, "mit Patzerzeichen " + p[w]); });

const ORDNER = path.join(__dirname, "iban"), html = fs.readFileSync(path.join(ORDNER, "index.html"), "utf8");
await pruefe("Die Seite sendet und speichert keine IBAN", () => {
  for (const f of [html, ...["ibanretter.js", "kontopruefung.js", "bankliste.js"].map(n => fs.readFileSync(path.join(__dirname, n), "utf8"))]) wahr(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|indexedDB|document\.cookie)\b/.test(f), "verbotener Aufruf");
  wahr(/default-src 'none'/.test(html) && !/connect-src/.test(html), "Sicherheitsregel (CSP) fehlt oder erlaubt Verbindungen"); });
await pruefe("Offline-Liste vollständig und Kennung aktuell", () => {
  const sw = fs.readFileSync(path.join(ORDNER, "sw.js"), "utf8"), liste = JSON.parse(sw.match(/DATEIEN = (\[[^\]]*\])/)[1]), h = crypto.createHash("sha256");
  for (const [, u] of html.matchAll(/<(?:script|link)[^>]*?(?:src|href)="([^"#]+)"/g)) wahr(liste.includes(u), u + " fehlt in der Offline-Liste");
  for (const u of liste) { const f = path.join(ORDNER, u === "./" ? "index.html" : u), roh = fs.readFileSync(f); h.update(/\.png$/.test(f) ? roh : roh.toString("utf8").replace(/\r\n/g, "\n")); }
  gleich(sw.match(/KENNUNG = "([^"]+)"/)[1], h.digest("hex").slice(0, 10), "KENNUNG in iban/sw.js"); });

/* Bankliste erneuern, in einer Kopie und ohne Netz */
const kopie = () => { const o = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "iban-")); for (const n of fs.readdirSync(__dirname).filter(n => n === "werkzeuge" || fs.existsSync(path.join(__dirname, n, "sw.js")))) fs.cpSync(path.join(__dirname, n), path.join(o, n), { recursive: true }); for (const n of fs.readdirSync(__dirname).filter(n => n.endsWith(".js"))) fs.copyFileSync(path.join(__dirname, n), path.join(o, n)); return o; };
const erneuere = (ordner, zeilen) => { const csv = path.join(ordner, "neu.csv"); fs.writeFileSync(csv, ["Bankleitzahl;Merkmal;Bezeichnung;Prüfzifferberechnungsmethode", ...zeilen.map(z => z.split(";")).map(([b, v, n]) => [b, "1", n, v].map(x => '"' + x + '"').join(";"))].join("\r\n"), "latin1"); return require("node:child_process").spawnSync(process.execPath, [path.join(ordner, "werkzeuge", "bankliste.mjs"), csv, "2027-03-08", "2027-06-06"], { encoding: "utf8" }); };
const lies = (o, ...n) => fs.readFileSync(path.join(o, ...n), "utf8"), kennung = (o, seite = "iban") => lies(o, seite, "sw.js").match(/KENNUNG = "([^"]+)"/)[1];
await pruefe("Neue Bankliste: Datei und KENNUNG werden zusammen erneuert", () => {
  const o = kopie(); try { const vorher = kennung(o), stimmt = kennung(o, "stimmt"), r = erneuere(o, [...L.zeilen.slice(1), "99999998;09;Neue Bank"]); gleich(r.status, 0, r.stderr); wahr(/neu: 1, weggefallen: 1, geändert: 0/.test(r.stdout), r.stdout);
    const neu = require(path.join(o, "bankliste.js")); gleich(neu.bis, "2027-06-06", "gültig bis"); gleich(neu.zeilen.at(-1), "99999998;09;Neue Bank", "letzte Zeile"); wahr(kennung(o) !== vorher, "KENNUNG ist noch die alte"); wahr(kennung(o, "stimmt") !== stimmt, "KENNUNG in stimmt/sw.js ist noch die alte"); gleich(lies(o, "ort", "sw.js"), lies(__dirname, "ort", "sw.js"), "ort/sw.js");
    const k = kennung(o); erneuere(o, [...L.zeilen.slice(1), "99999998;09;Neue Bank"]); gleich(kennung(o), k, "KENNUNG beim zweiten Lauf"); } finally { fs.rmSync(o, { recursive: true, force: true }); } });
await pruefe("Neue Bankliste: Fremdes in den Daten wird abgelehnt, die alte bleibt", () => {
  const o = kopie(); try { const alt = lies(o, "bankliste.js"); for (const boese of ["99999998;`+process.exit()+`;Bank", "9999999;09;Bank", "99999998;09;"]) { const r = erneuere(o, [...L.zeilen, boese]); wahr(r.status !== 0, boese + " angenommen"); gleich(lies(o, "bankliste.js") === alt, true, boese + ": alte Liste erhalten"); } } finally { fs.rmSync(o, { recursive: true, force: true }); } });

if (new Date().toISOString().slice(0, 10) > L.bis) console.log("HINWEIS Die Bankliste ist seit " + L.bis + " abgelaufen: node werkzeuge/bankliste.mjs");
console.log(fehler ? fehler + " von " + gruppen + " FEHLGESCHLAGEN" : "IBAN-Retter: alles in Ordnung (" + gruppen + " Prüfungen)");
})();

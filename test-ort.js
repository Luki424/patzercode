/* Prüft den Ortscode: node test-ort.js (Ende mit Fehlercode, wenn etwas nicht stimmt) */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const O = require("./ortscode.js"), P = require("./patzercode.js");
let fehler = 0, gruppen = 0;
const pruefe = (name, f) => { gruppen++; try { f(); console.log("ok      " + name); } catch (e) { fehler++; process.exitCode = 1; console.error("FEHLER  " + name + ": " + e.message); } };
const gleich = (ist, soll, was) => { if (ist !== soll) throw new Error((was || "Wert") + " ist " + ist + ", soll " + soll); };
const nah = (ist, soll, tol, was) => { if (!(Math.abs(ist - soll) <= tol)) throw new Error((was || "Wert") + " ist " + ist + ", soll " + soll + " ± " + tol); };
const wirft = (f, was) => { let r; try { r = f(); } catch (e) { if (/Gebiet/.test(e.message)) return; throw e; } throw new Error(was + " liefert " + r + " statt eines Fehlers"); };

/* Werte aus einer unabhängigen Rechnung in Python mit exakten Brüchen */
const ORTE = [
  ["Brandenburger Tor", 52.5163, 13.3777, "NH3-T2B-SYX", 52.5163712, 13.3776779],
  ["Kölner Dom", 50.9413, 6.9583, "F4Y-3ZH-CKD", 50.9413376, 6.9583847],
  ["Zugspitze", 47.4211, 10.9853, "0WN-HTY-GZP", 47.421199, 10.9854141],
  ["Südwestecke", 47.2, 5.8, "000-000-000", 47.2001205, 5.8001419],
  ["Nordostecke", 55.0999999, 15.0999999, "ZZZ-ZZZ-3E9", 55.0998795, 15.0998581]];

pruefe("Prüfwerte: Ort zu Code", () => { for (const [n, b, l, c] of ORTE) gleich(O.encode(b, l), c, n); });
pruefe("Prüfwerte: Code zu Feldmitte", () => { for (const [n, , , c, b, l] of ORTE) { const r = O.decode(c); gleich(r.status, "ok", n); gleich(r.breite, b, n + " Breite"); gleich(r.laenge, l, n + " Länge"); } });

pruefe("Jede Zeile und jede Spalte: Feldmitte führt zum selben Code zurück", () => {
  for (let i = 0; i < 32768; i++) for (const n of [i * 32768 + (i * 7919) % 32768, ((i * 7919) % 32768) * 32768 + i]) {
    const c = P.encode(n), r = O.decode(c); gleich(O.encode(r.breite, r.laenge), c, "Feld " + n); } });

pruefe("Der Ort liegt immer im Feld, das sein Code beschreibt", () => {
  let saat = 4711; const z = () => (saat = (saat * 48271) % 2147483647) / 2147483647;
  for (let i = 0; i < 20000; i++) { const b = 47.2 + z() * 7.8999, l = 5.8 + z() * 9.2999, r = O.decode(O.encode(b, l));
    if (!(b >= r.sued - 1e-7 && b <= r.nord + 1e-7 && l >= r.west - 1e-7 && l <= r.ost + 1e-7)) throw new Error(b + ", " + l + " liegt nicht in " + r.code); } });

pruefe("Nachbarfelder schließen lückenlos an", () => {
  const n = 16000 * 32768 + 12000, a = O.decode(P.encode(n)), rechts = O.decode(P.encode(n + 1)), oben = O.decode(P.encode(n + 32768));
  nah(rechts.west, a.ost, 1e-9, "Ostrand"); nah(oben.sued, a.nord, 1e-9, "Nordrand"); });

pruefe("Feldgröße: überall 26,8 m hoch, 18 bis 21,5 m breit", () => {
  for (const b of [47.2, 49, 51, 53, 55.0999]) { const r = O.decode(O.encode(b, 10)); nah(r.hoehe, 26.8, 0.1, "Höhe bei " + b); nah(r.weite, 19.75, 1.75, "Weite bei " + b); }
  nah(O.decode(O.encode(51, 10)).weite, 19.9, 0.1, "Weite bei 51°"); });

pruefe("Die äußersten Punkte Deutschlands liegen im Gebiet", () => {
  for (const [b, l] of [[55.0592, 8.4175], [47.2701, 10.1783], [51.0511, 5.8663], [51.2729, 15.0419]]) O.encode(b, l); });

pruefe("Außerhalb und Unsinn werden abgelehnt", () => {
  for (const [b, l] of [[47.1999, 10], [55.1, 10], [50, 5.7999], [50, 15.1], [48.2082, 16.3738], [NaN, 10], [50, undefined], [Infinity, 10], ["50", 10]]) wirft(() => O.encode(b, l), b + ", " + l); });

pruefe("Fehler werden repariert und gemeldet, nie als ok ausgegeben", () => {
  const soll = O.decode("NH3-T2B-SYX");
  for (const t of ["NH3-T2B-SXY", "HN3-T2B-SYX", "NH3-T2B-SY", "NH3-T7B-SYX", "NH3-???-SYX"]) { const r = O.decode(t);
    gleich(r.status, "repariert", t); gleich(r.code, soll.code, t); gleich(r.breite, soll.breite, t); if (!r.grund) throw new Error(t + " ohne Grund"); } });

pruefe("Unklare Eingaben liefern keinen Ort", () => {
  for (const t of ["", "NH3", "NH3-T2B-SYX-99", "????-?????"]) { const r = O.decode(t); gleich(r.status, "unklar", t); gleich(r.breite, undefined, t + " Breite"); gleich(r.laenge, undefined, t + " Länge"); } });

pruefe("Entfernung und Richtung", () => {
  const berlin = { breite: 52.52, laenge: 13.405 }, muenchen = { breite: 48.1351, laenge: 11.582 };
  nah(O.weg(berlin, muenchen).meter, 504000, 1500, "Berlin–München"); gleich(O.weg(berlin, muenchen).richtung, "Süden"); gleich(O.weg(muenchen, berlin).richtung, "Norden");
  gleich(O.weg(berlin, berlin).meter, 0, "gleicher Ort");
  const m = { breite: 51, laenge: 10 }, d = 0.01, k = d / Math.cos(51 * Math.PI / 180);
  [[d, 0, "Norden"], [d, k, "Nordosten"], [0, k, "Osten"], [-d, k, "Südosten"], [-d, 0, "Süden"], [-d, -k, "Südwesten"], [0, -k, "Westen"], [d, -k, "Nordwesten"]]
    .forEach(([b, l, r], i) => { const w = O.weg(m, { breite: 51 + b, laenge: 10 + l }); gleich(w.richtung, r); nah(w.grad, i * 45, 0.1, r); }); });

/* Offline: Die Seite darf nur Dateien brauchen, die der Service Worker vorhält. Ändert sich eine davon,
   muss sich auch die Kennung ändern, sonst behalten Handys die alte Fassung. */
pruefe("Offline-Liste vollständig und Kennung aktuell", () => {
  const ort = path.join(__dirname, "ort"), sw = fs.readFileSync(path.join(ort, "sw.js"), "utf8");
  const liste = JSON.parse(sw.match(/DATEIEN = (\[[^\]]*\])/)[1]), html = fs.readFileSync(path.join(ort, "index.html"), "utf8");
  for (const [, u] of html.matchAll(/<(?:script|link)[^>]*?(?:src|href)="([^"#]+)"/g)) if (!liste.includes(u)) throw new Error(u + " fehlt in der Offline-Liste");
  const h = crypto.createHash("sha256");
  for (const u of liste) { const f = path.join(ort, u === "./" ? "index.html" : u), roh = fs.readFileSync(f); h.update(/\.png$/.test(f) ? roh : roh.toString("utf8").replace(/\r\n/g, "\n")); }
  gleich(sw.match(/KENNUNG = "([^"]+)"/)[1], h.digest("hex").slice(0, 10), "KENNUNG in ort/sw.js"); });

console.log(fehler ? fehler + " von " + gruppen + " FEHLGESCHLAGEN" : "Ortscode: alles in Ordnung (" + gruppen + " Prüfungen)");

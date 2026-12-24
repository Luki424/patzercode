/* Prüft Physik-Veto, Befundcode und die Seite "Stimmt das?". Aufruf: node test-physik.js   (läuft auch über npm test) */
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const V = require("./physikveto.js"), B = require("./befundcode.js"), P = require("./patzercode.js"), T = JSON.parse(fs.readFileSync(path.join(__dirname, "testdaten", "angebote.json"), "utf8"));
let gruppen = 0, fehler = 0;
function pruefe(name, f) { gruppen++; try { f(); console.log("ok      " + name); } catch (e) { fehler++; process.exitCode = 1; console.log("FEHLER  " + name + "\n        " + e.message); } }
const gleich = (ist, soll, wo = "") => { if (ist !== soll) throw new Error(wo + ": ist " + JSON.stringify(ist) + ", soll " + JSON.stringify(soll)); };
const wahr = (b, wo) => { if (!b) throw new Error(wo); };
let saat = 4711; const z = () => (saat = (saat * 48271) % 2147483647) / 2147483647, zwischen = (a, b) => +Math.pow(10, Math.log10(a) + z() * Math.log10(b / a)).toPrecision(3);

const echt = T.filter(a => a.q);
pruefe("Kein Fehlalarm bei " + echt.length + " echten Geräten", () => { wahr(echt.length >= 28, "zu wenige Geräte"); for (const a of echt) { const r = V.pruefe(a.t); wahr(r.stufe < 2, a.n + ": " + r.saetze.join(" ")); } });
pruefe("Alle Testtexte bekommen das erwartete Urteil", () => { for (const a of T) { const r = V.pruefe(a.t); gleich(r.stufe, a.s, a.n); gleich(r.status, ["offen", "möglich", "zweifel", "unmöglich"][a.s], a.n); wahr(r.saetze.length && !/NaN|undefined|Infinity|null/.test(r.saetze.join(" ")), a.n + ": " + r.saetze.join(" ")); } });

pruefe("Zahlen und Einheiten werden richtig gelesen", () => {
  for (const [t, feld, soll] of [["20.000 mAh", "mah", 20000], ["20 000 mAh", "mah", 20000], ["26800mAh", "mah", 26800], ["1,28 kWh", "whText", 1280], ["74Wh", "whText", 74], ["8,6 kg", "g", 8600], ["Gewicht: 340 Gramm", "g", 340], ["100.000 Lumen", "lm", 100000],
    ["1,5 kW", "w", 1500], ["12,8V 100Ah", "ahWh", 1280], ["12V 100Ah, Ladeschluss 14,6V", "ahWh", 1200], ["180 lm/W", "lm", null], ["1000 W/m²", "w", null], ["Effizienz: 22,5 %", "eta", 22.5], ["50 % Rabatt", "eta", undefined], ["LiFePO4 100Ah 12V", "ahWh", 1200], ["LiFePO4 213 Wh", "whText", 213], ["XHP70 100 Lumen", "lm", 100], ["LiFePO4 statt Blei", "chemie", "lfp"], ["Gel-Batterie", "chemie", "blei"]]) gleich(V.lies(t)[feld], soll, t);
  for (const [t, soll] of [["113x61x0,6 cm", 0.6893], ["1722 x 1134 x 30 mm", 1.952748], ["2,2 x 1,1 m", 2.42], ["2.2L x 0.03W x 1.1H metres", 2.42], ["Fläche 1,95 m²", 1.95]]) wahr(Math.abs(V.lies(t).m2 - soll) < 1e-9, t + ": " + V.lies(t).m2); });

pruefe("Das genannte Gewicht wird nicht gerundet wiedergegeben", () => { for (const [t, soll] of [["Powerbank 50000 mAh, 143 g", "in 143 g wären"], ["Powerbank 100000 mAh, 1000 g", "in 1 kg wären"], ["Powerbank 900000 mAh, 1,25 kg", "in 1,25 kg wären"]]) { const s = V.pruefe(t).saetze[0]; wahr(s.includes(soll), t + ": " + s); } });

pruefe("Mehr Gewicht macht ein Angebot nie unglaubwürdiger", () => { for (let i = 0; i < 3000; i++) { const m = zwischen(1000, 500000), g = zwischen(50, 5000), a = V.urteile({ mah: m, mahMax: m, g }).stufe, b = V.urteile({ mah: m, mahMax: m, g: g * 1.5 }).stufe; wahr(b <= a, m + " mAh, " + g + " g"); } });

pruefe("Genannte Grenzen halten der eigenen Prüfung stand", () => { const zahl = (t, r) => { const m = t.match(r); wahr(m, "keine Grenze genannt: " + t); return m[1]; };
  for (let i = 0; i < 3000; i++) { const m = zwischen(5000, 500000), w = zwischen(1, 900), leicht = V.pruefe("Powerbank " + m + " mAh, 20 g").saetze[0], ohne = V.pruefe("Powerbank " + m + " mAh").saetze[0], hell = V.pruefe("Lampe 9000000 Lumen, " + w + " W").saetze[0];
    for (const s of [leicht, ohne]) { const g = zahl(s, /mindestens ([\d.,]+ k?g) /); wahr(V.pruefe("Powerbank " + m + " mAh, " + g).stufe < 3, m + " mAh, angeblich möglich ab " + g); }
    const l = zahl(hell, /höchstens ([\d.,]+) Lumen/); wahr(V.pruefe("Lampe " + l + " Lumen, " + w + " W").stufe < 3, w + " W, angeblich möglich bis " + l + " Lumen"); } });

pruefe("Befundcode: Musterwerte bleiben fest", () => {
  for (const [t, c] of [["Powerbank 100.000 mAh, Gewicht 1000 g", "5K6-Y8C-6YN"], ["LED-Taschenlampe, 100.000 Lumen, 50 W", "0YW-SWM-NW4"], ["Taschenlampe, 100.000 Lumen, Akku 1500 mAh", "2GA-W9Y-9BR"], ["Solarpanel 600 W, 23 % Wirkungsgrad, 2,2 x 1,1 m", "ECQ-Q2H-3ZQ"], ["AGM Batterie 12V 100Ah, 11 kg", "BCQ-ZGT-EWB"], ["Powerbank 50000 mAh / 37 Wh", "D6Z-64J-Q9Y"]]) gleich(B.aus(t), c, t);
  gleich(B.aus("Rote Schuhe"), null, "ohne Technikwert"); gleich(B.aus("Powerbank 10000 mAh, 20000 mAh oder 50000 mAh, 210 g"), null, "mehrdeutig"); });

pruefe("Befundcode: gleiche Zahlen, gleiches Urteil, Tippfehler repariert", () => {
  const ZEI = P.zeichen; let n = 0;
  const bau = [() => [`Lampe ${zwischen(100, 9e6)} Lumen, ${zwischen(1, 900)} W`, ["lm", "w"]], () => [`Powerbank ${zwischen(1000, 900000)} mAh, ${zwischen(50, 9000)} g`, ["mah", "g"]], () => [`Akku ${zwischen(10, 90000)} Wh, ${zwischen(50, 90000)} g`, ["whText", "g"]], () => [`LiFePO4 ${zwischen(10, 90000)} Wh, ${zwischen(50, 90000)} g`, ["whText", "g"]]];
  for (let i = 0; i < 12000; i++) { const [t, felder] = bau[i % 4](), u = V.pruefe(t), c = B.aus(t); if (!c) continue; n++; const r = B.lies(c); gleich(r.status, "ok", t); gleich(r.befund.stufe, u.stufe, t); for (const f of felder) gleich(r.befund.daten[f], u.daten[f], t + " " + f);
    const p = c.replace(/-/g, "").split(""), j = Math.floor(z() * 9); let q; do q = ZEI[Math.floor(z() * 32)]; while (q === p[j]); p[j] = q; const w = B.lies(p.join("")); gleich(w.status, "repariert", c); gleich(w.code, c, c); }
  wahr(n > 11000, "nur " + n + " Codes"); });
pruefe("Befundcode: fremde und kaputte Codes", () => { gleich(B.lies(P.encode(1073741823)).status, "unklar", "Art gibt es nicht"); gleich(B.lies("5K6").status, "unklar", "zu kurz"); wahr(B.arten <= 20, "zu viele Arten"); });

pruefe("Beipackzettel aus der Textkapsel wird verstanden", () => { const t = fs.readFileSync(path.join(__dirname, "testdaten", "beipackzettel.txt"), "utf8"); gleich(V.pruefe(t).status, "möglich", "ehrlich"); gleich(V.pruefe(t.replace("20.000 mAh, 74 Wh", "100.000 mAh")).status, "unmöglich", "gefälscht"); });

const ORDNER = path.join(__dirname, "stimmt"), html = fs.readFileSync(path.join(ORDNER, "index.html"), "utf8");
pruefe("Die Seite sendet und speichert nichts", () => { for (const f of [html, ...["physikveto.js", "befundcode.js"].map(n => fs.readFileSync(path.join(__dirname, n), "utf8"))]) wahr(!/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|EventSource|localStorage|sessionStorage|indexedDB|document\.cookie)\b/.test(f), "verbotener Aufruf");
  wahr(/default-src 'none'/.test(html) && !/connect-src/.test(html), "Sicherheitsregel (CSP) fehlt oder erlaubt Verbindungen"); wahr(!/(?:src|href)="https?:\/\/(?!github\.com)/.test(html.split("<script>")[0]), "lädt etwas von fremden Seiten"); });
pruefe("Offline-Liste vollständig und Kennung aktuell", () => {
  const sw = fs.readFileSync(path.join(ORDNER, "sw.js"), "utf8"), liste = JSON.parse(sw.match(/DATEIEN = (\[[^\]]*\])/)[1]), h = crypto.createHash("sha256");
  for (const [, u] of html.matchAll(/<(?:script|link)[^>]*?(?:src|href)="([^"#]+)"/g)) wahr(liste.includes(u), u + " fehlt in der Offline-Liste");
  for (const u of liste) { const f = path.join(ORDNER, u === "./" ? "index.html" : u); wahr(fs.existsSync(f), u + " fehlt. Ist der IBAN-Retter schon eingebaut?"); const roh = fs.readFileSync(f); h.update(/\.png$/.test(f) ? roh : roh.toString("utf8").replace(/\r\n/g, "\n")); }
  gleich(sw.match(/KENNUNG = "([^"]+)"/)[1], h.digest("hex").slice(0, 10), "KENNUNG in stimmt/sw.js"); });

console.log(fehler ? fehler + " von " + gruppen + " FEHLGESCHLAGEN" : "Physik-Veto: alles in Ordnung (" + gruppen + " Prüfungen)");

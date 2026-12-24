/* Erneuert die KENNUNG in iban/sw.js, ort/sw.js und stimmt/sw.js, damit Handys nach einer Änderung die neue Fassung laden.
 * Aufruf: node werkzeuge/kennung.mjs */
import fs from "node:fs"; import path from "node:path"; import crypto from "node:crypto"; import { fileURLToPath } from "node:url";
export function erneuere(wurzel) {
  const neu = [];
  for (const seite of ["iban", "ort", "stimmt"]) {
    const ordner = path.join(wurzel, seite), datei = path.join(ordner, "sw.js"), sw = fs.readFileSync(datei, "utf8"), h = crypto.createHash("sha256");
    for (const u of JSON.parse(sw.match(/DATEIEN = (\[[^\]]*\])/)[1])) { const f = path.join(ordner, u === "./" ? "index.html" : u), roh = fs.readFileSync(f); h.update(/\.png$/.test(f) ? roh : roh.toString("utf8").replace(/\r\n/g, "\n")); }
    const alt = sw.match(/KENNUNG = "([^"]+)"/)[1], jetzt = h.digest("hex").slice(0, 10);
    if (alt !== jetzt) { fs.writeFileSync(datei, sw.replace('KENNUNG = "' + alt + '"', 'KENNUNG = "' + jetzt + '"')); neu.push("KENNUNG in " + seite + "/sw.js: " + alt + " -> " + jetzt); }
  }
  return neu;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(erneuere(path.join(import.meta.dirname, "..")).join("\n") || "KENNUNG ist überall aktuell");

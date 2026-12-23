/* IBAN-Retter v0.1 – findet den Tippfehler in einer deutschen IBAN.
 * Benutzung:  ibanretter.pruefe("DE89 3704 0044 0523 0130 00")
 *   -> { status: "repariert", iban: "DE89 3704 0044 0532 0130 00", bank: "Commerzbank", grund: "Stelle 15 und 16 waren vertauscht", ... }
 *   status: "ok" | "repariert" (genau eine Lösung) | "auswahl" (mehrere, die wahrscheinlichste zuerst) | "unklar"
 *   Bei "ok" bitte auch auf zweifel achten: true heißt, die Prüfsumme stimmt, aber Bank, Konto oder Patzerzeichen passen nicht (siehe hinweise).
 * ibanretter.liste(text) prüft viele auf einmal: eine Zeile je Eintrag, Namen und Beträge dürfen dabeistehen.
 * Unleserliche Ziffern als ? eingeben, höchstens drei.
 * ibanretter.patzerzeichen(iban) -> zwei Zeichen, die eine IBAN zusätzlich absichern. Stehen sie auf der Rechnung,
 *   findet pruefe(iban, zeichen) praktisch jeden einzelnen Fehler eindeutig.
 * Nie stillschweigend übernehmen: Den Vorschlag immer mit der Vorlage vergleichen lassen.
 * Im Browser vorher laden: kontopruefung.js und bankliste.js. Es wird nichts übertragen. */
var ibanretter = (function (K, L) {
  var MAX = 5, B = {}, i;                                                          // höchstens so viele Vorschläge
  for (i = 0; i < L.zeilen.length; i++) { var t = L.zeilen[i].split(";"); B[t[0]] = { v: t[1], name: t[2] }; }

  /* Eine IBAN steht hier als z: 2 Prüfziffern + 8 Bankleitzahl + 10 Konto = 20 Ziffern, ohne DE. */
  function rest97(s) { for (var r = 0, i = 0; i < s.length; i++) r = (r * 10 + +s[i]) % 97; return r; }
  function summe(z) { return rest97(z.slice(2) + "1314" + z.slice(0, 2)) === 1 && z.slice(0, 2) >= "02" && z.slice(0, 2) <= "98"; }
  function konto(z) { var b = B[z.slice(2, 10)]; return b ? K.passt(b.v, z.slice(2, 10), z.slice(10)) : false; }
  function gueltig(z) { return summe(z) && konto(z) !== false; }                    // null = Verfahren unbekannt, bleibt im Rennen
  function form(z) { return ("DE" + z).replace(/(.{4})(?=.)/g, "$1 "); }
  function aus(blz, kto) { var b = String(blz) + ("0000000000" + kto).slice(-10), p = 98 - rest97(b + "131400"); return (p < 10 ? "0" : "") + p + b; }

  /* Patzerzeichen: zwei freiwillige Zeichen aus dem Patzercode-Alphabet, auf der Rechnung neben der IBAN.
   * Reed-Solomon über GF(32) mit demselben Körper wie der Patzercode: Summe d·a^i und Summe d·a^2i. */
  var Z = "0123456789ABCDEFGHJKMNPQRSTVWXYZ", A = [1], j;
  for (j = 1; j < 62; j++) A[j] = A[j - 1] << 1 ^ (A[j - 1] & 16 ? 37 : 0);
  var LOG = {}; for (j = 0; j < 31; j++) LOG[A[j]] = j;
  function mal(d, e) { return d ? A[(LOG[d] + e) % 31] : 0; }
  function zusatz(z) { for (var i = 0, p = 0, q = 0; i < 20; i++) { p ^= mal(+z[i], i); q ^= mal(+z[i], 2 * i); } return Z[p] + Z[q]; }

  /* Alle Eingaben, aus denen mit EINEM üblichen Fehler das Getippte entsteht. g = angenommene Häufigkeit, nur für die Reihenfolge. */
  function kandidaten(y) {
    var F = {}, i, c, u, v;
    function rein(z, g, grund, stellen) { if (z !== y && (!F[z] || F[z].g < g)) F[z] = { z: z, g: g, grund: grund, stellen: stellen }; }
    function st(i) { return i + 3; }                                                // Stelle in der ganzen IBAN, ab 1 gezählt, mit DE
    if (y.length === 20) for (i = 0; i < 20; i++) {
      u = y[i]; v = y[i + 1];
      for (c = 0; c < 10; c++) rein(y.slice(0, i) + c + y.slice(i + 1), 44, "Stelle " + st(i) + " war falsch: gemeint " + c + ", getippt " + u, [st(i)]);
      if (i < 19) {
        rein(y.slice(0, i) + v + u + y.slice(i + 2), 54, "Stelle " + st(i) + " und " + st(i + 1) + " waren vertauscht", [st(i), st(i + 1)]);
        if (u === v) for (c = 0; c < 10; c++) rein(y.slice(0, i) + c + c + y.slice(i + 2), 6, "Doppelziffer an Stelle " + st(i) + " und " + st(i + 1) + " war falsch: gemeint " + c + c + ", getippt " + u + u, [st(i), st(i + 1)]);
        if (u === "1" && v > "2") rein(y.slice(0, i) + v + "0" + y.slice(i + 2), 5, "Verhört an Stelle " + st(i) + " und " + st(i + 1) + ": gemeint " + v + "0, getippt 1" + v, [st(i), st(i + 1)]);
        if (v === "0" && u > "2") rein(y.slice(0, i) + "1" + u + y.slice(i + 2), 5, "Verhört an Stelle " + st(i) + " und " + st(i + 1) + ": gemeint 1" + u + ", getippt " + u + "0", [st(i), st(i + 1)]); }
      if (i < 18) rein(y.slice(0, i) + y[i + 2] + v + u + y.slice(i + 3), 4, "Stelle " + st(i) + " und " + st(i + 2) + " waren vertauscht", [st(i), st(i + 2)]); }
    if (y.length === 19) for (i = 0; i < 20; i++) for (c = 0; c < 10; c++) rein(y.slice(0, i) + c + y.slice(i), 1, "Stelle " + st(i) + " hat gefehlt: eine " + c, [st(i)]);
    if (y.length === 21) for (i = 0; i < 21; i++) rein(y.slice(0, i) + y.slice(i + 1), 1, "Stelle " + st(i) + " war zu viel: eine " + y[i], [st(i)]);
    return Object.keys(F).map(function (k) { return F[k]; }); }
  function luecken(y) {
    var p = [], l = [], n, i, d, m, w; for (i = 0; i < 20; i++) if (y[i] === "?") p.push(i);
    for (n = 0, m = Math.pow(10, p.length); n < m; n++) { d = String(m + n).slice(1); w = y.split(""); for (i = 0; i < p.length; i++) w[p[i]] = d[i];
      l.push({ z: w.join(""), g: 1, stellen: p.map(function (k) { return k + 3; }), grund: "Unleserlich an Stelle " + p.map(function (k) { return k + 3; }).join(", ") + ": " + d.split("").join(", ") }); }
    return l; }

  function pruefe(text, zeichen) {
    var teile = String(text).toUpperCase().split(/[\/|·#]/), roh = teile[0].replace(/^\s*IBAN\b\s*:?/, "").replace(/[\s\-–_.:,]/g, ""), zus = String(zeichen || teile[1] || "").toUpperCase().replace(/[\s\-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1").replace(/U/g, "V");
    var y = roh.replace(/^(DE|D[A-Z3](?=[0-9OILSBZG?]{17,}$)|[O0]E(?=[0-9OILSBZG?]{17,}$))/, ""), h = [], l, f, m;
    function unklar(g) { return { status: "unklar", grund: g, vorschlaege: [] }; }
    function schoen(k) { var b = B[k.z.slice(2, 10)]; return { iban: form(k.z), bank: b ? b.name : null, grund: k.grund, stellen: k.stellen }; }
    if (!roh) return unklar("Es fehlt die IBAN");
    if (/^[A-Z]{2}/.test(y) && y === roh) return unklar("Bisher nur für deutsche IBANs (DE)");
    m = y.replace(/O/g, "0").replace(/[IL]/g, "1").replace(/S/g, "5").replace(/B/g, "8").replace(/Z/g, "2").replace(/G/g, "6"); if (m !== y) h.push("Buchstaben als ähnliche Ziffern gelesen"); y = m;
    if (/[^0-9?]/.test(y)) return unklar("Unerlaubtes Zeichen: " + y.match(/[^0-9?]/)[0]);
    if (y.length < 19) return unklar("Zu kurz: es fehlen " + (20 - y.length) + " Ziffern");
    if (y.length > 21) return unklar("Zu lang: " + (y.length - 20) + " Ziffern zu viel");
    m = y.split("?").length - 1;
    if (m && y.length !== 20) return unklar("Unleserliche Ziffern und falsche Länge zugleich");
    if (m > 3) return unklar("Mehr als drei unleserliche Ziffern");
    if (y.length === 20 && !m && summe(y)) {
      f = h.length; if (!B[y.slice(2, 10)]) h.push("Die Bankleitzahl " + y.slice(2, 10) + " steht nicht in der Bankliste vom " + L.von);
      else if (konto(y) === false) h.push("Die Kontonummer passt nicht zur Prüfziffer der Bank");
      if (zus && zus !== zusatz(y)) h.push("Die Patzerzeichen passen nicht zur IBAN");
      return { status: "ok", iban: form(y), bank: B[y.slice(2, 10)] ? B[y.slice(2, 10)].name : null, grund: "kein Fehler gefunden", zweifel: h.length > f, hinweise: h, vorschlaege: [] }; }
    l = (m ? luecken(y) : kandidaten(y)).filter(function (k) { return gueltig(k.z); }).sort(function (a, b) { return b.g - a.g || (a.z < b.z ? -1 : 1); });
    if (zus) { f = l.filter(function (k) { return zusatz(k.z) === zus; }); if (f.length) l = f; else h.push("Die Patzerzeichen passen zu keinem Vorschlag"); }
    if (!l.length) return unklar("Mehr als ein Fehler oder keine deutsche IBAN");
    if (l.length > MAX) return unklar("Zu viele Möglichkeiten (" + l.length + ")");
    l = l.map(schoen); m = l[0];
    return { status: l.length === 1 ? "repariert" : "auswahl", iban: m.iban, bank: m.bank, grund: m.grund, stellen: m.stellen, hinweise: h, vorschlaege: l }; }

  /* Sucht in jeder Zeile deutsche IBANs. Zeilen zählen ab 1.
   * -> { eintraege: [{ zeile, eingabe, rest, ergebnis }], ohne: [Zeilen ohne IBAN], ausland: [Zeilen mit IBAN eines anderen Landes] } */
  var AUSLAND = /\b(AT|BE|BG|CH|CY|CZ|DK|EE|ES|FI|FR|GB|GR|HR|HU|IE|IS|IT|LI|LT|LU|LV|MC|MT|NL|NO|PL|PT|RO|SE|SI|SK|SM)\d\d( ?[A-Z0-9]{4}){2,7}( ?[A-Z0-9]{1,4})?\b/;
  function liste(text) {
    var l = { eintraege: [], ohne: [], ausland: [] };
    String(text).split(/\r\n|\r|\n/).forEach(function (t, nr) {
      var suche = /\bDE(?=[ \u00a0.\-]?[0-9?])/gi, stueck = /[ \u00a0.\-]*([0-9A-Z?]+)/gi, funde = [], rest = "", ab = 0, m, w, n, ende, roh;
      while ((m = suche.exec(t))) {
        /* Gruppen anhängen, bis 20 Ziffern da sind. Nicht dazu gehören Wörter, Beträge mit Komma und lange Zahlen nach der 19. Ziffer. */
        for (n = 0, ende = m.index + 2; n < 20; n += w[1].length, ende = stueck.lastIndex) { stueck.lastIndex = ende; w = stueck.exec(t);
          if (!w || w.index !== ende || !/[0-9?]/.test(w[1]) || n === 19 && w[1].length > 2 || n && /^,\d/.test(t.slice(stueck.lastIndex))) break; }
        roh = t.slice(m.index, ende); suche.lastIndex = ende;
        if (n < 10 || /^DE\d\d(?!\d{3})[0-9A-Z]{3}0\d{10}$/i.test(roh)) continue;       // zu kurz (Postleitzahl, USt-IdNr.) oder Gläubiger-ID
        funde.push(roh); rest += t.slice(ab, m.index) + " "; ab = ende; }
      rest = (rest + t.slice(ab)).replace(/[;\t|"]+|\bIBAN\b:?/gi, " ").replace(/\s+/g, " ").trim().slice(0, 80);
      funde.forEach(function (f) { l.eintraege.push({ zeile: nr + 1, eingabe: f, rest: rest, ergebnis: pruefe(f) }); });
      if (AUSLAND.test(t)) l.ausland.push(nr + 1); else if (!funde.length && t.trim()) l.ohne.push(nr + 1); });
    return l; }

  return { pruefe: pruefe, liste: liste, patzerzeichen: function (iban) { var r = pruefe(iban); if (r.status !== "ok") throw new Error("Nur für gültige IBANs"); return zusatz(r.iban.replace(/\D/g, "")); },
    aus: function (blz, kto) { return form(aus(blz, kto)); }, stand: L.von, bis: L.bis, banken: B, innen: { kandidaten: kandidaten, summe: summe, konto: konto, gueltig: gueltig, patzerzeichen: zusatz, aus: aus, zeichen: Z } };
})(typeof require === "function" && typeof module !== "undefined" ? require("./kontopruefung.js") : kontopruefung, typeof require === "function" && typeof module !== "undefined" ? require("./bankliste.js") : bankliste);
if (typeof module !== "undefined") module.exports = ibanretter;

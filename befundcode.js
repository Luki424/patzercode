/* Befundcode v0.1 – eine Rechnung des Physik-Vetos als Patzercode, zum Durchsagen und Abtippen.
 * Benutzung:  befundcode.aus("Powerbank 100.000 mAh, Gewicht 1000 g")  -> "5K6-Y8C-6YN" (oder null, wenn es nichts zu rechnen gibt)
 *             befundcode.lies("5K6-8YC-6YN")                          -> { status: "repariert", code, grund, text, befund }
 * Die Zahlen stecken im Code, es gibt keine Datenbank. Nummer = (Art * 7200 + a) * 7200 + b.
 * a und b haben drei gültige Ziffern: (Exponent 0..7) * 900 + (Mantisse 100..999) - 100, Wert = Mantisse * 10^(Exponent - 2).
 * Im Browser vorher laden: patzercode.js und physikveto.js. */
var befundcode = (function (P, V) {
  function z(x) { return x.toLocaleString("de-DE", { maximumFractionDigits: 2, useGrouping: x >= 10000 }); }
  /* Arten nie umsortieren, nur hinten anhängen. Platz ist für 20. */
  var ART = [
    [function (a, b) { return { lm: a, w: b }; }, function (a, b) { return "Lampe, " + a + " Lumen, " + b + " W"; }],
    [function (a, b) { return { lm: a, mah: b, mahMax: b }; }, function (a, b) { return "Lampe, " + a + " Lumen, Akku " + b + " mAh"; }],
    [function (a, b) { return { lm: a, whText: b }; }, function (a, b) { return "Lampe, " + a + " Lumen, Akku " + b + " Wh"; }],
    [function (a, b) { return { mah: a, mahMax: a, g: b }; }, function (a, b) { return "Powerbank oder Akku, " + a + " mAh, " + b + " g"; }],
    [function (a, b) { return { whText: a, g: b }; }, function (a, b) { return "Akku, " + a + " Wh, " + b + " g"; }],
    [function (a, b) { return { w: a, m2: b / 1e4, solar: true }; }, function (a, b, x) { return "Solarmodul, " + a + " W, " + z(x / 1e4) + " m²"; }],
    [function (a, b) { return { whText: a, g: b, chemie: "lfp" }; }, function (a, b) { return "LiFePO4-Akku, " + a + " Wh, " + b + " g"; }],
    [function (a, b) { return { whText: a, g: b, chemie: "blei" }; }, function (a, b) { return "Blei-Akku, " + a + " Wh, " + b + " g"; }],
    [function (a, b) { return { mah: a, mahMax: a, whText: b }; }, function (a, b) { return "Akku, " + a + " mAh und " + b + " Wh"; }],
    [function (a, b) { return { w: a, soll: b, solar: true }; }, function (a, b) { return "Solarmodul, " + a + " W, nach Fläche und Wirkungsgrad " + b + " W"; }]];
  function rein(x) { var e = Math.floor(Math.log10(x) + 1e-12), m = Math.round(x / Math.pow(10, e - 2)); if (m === 1000) { m = 100; e++; } return x > 0 && e >= 0 && e <= 7 ? e * 900 + m - 100 : -1; }
  function raus(k) { return +((k % 900 + 100) * Math.pow(10, Math.floor(k / 900) - 2)).toPrecision(3); }
  function befund(i, a, b) { var r = V.urteile(ART[i][0](a, b)); if (i === 8) r = Object.assign(r, { saetze: r.saetze.slice(0, 1) }); return r; }
  function aus(text) { var u = typeof text === "string" ? V.pruefe(text) : text, r = u.rechnung, a, b; if (!r) return null; a = rein(r[1]); b = rein(r[2]); if (a < 0 || b < 0) return null;
    return befund(r[0], raus(a), raus(b)).stufe === u.stufe ? P.encode((r[0] * 7200 + a) * 7200 + b) : null; }   // Rundung darf das Urteil nicht kippen
  function lies(code) { var r = P.decode(code), k, a, b, i; if (r.status === "unklar") return r; k = r.nummer; b = raus(k % 7200); a = raus(Math.floor(k / 7200) % 7200); i = Math.floor(k / 51840000);
    if (!ART[i]) return { status: "unklar", grund: "kein Befundcode" }; r.text = ART[i][1](z(a), z(b), b); r.befund = befund(i, a, b); return r; }
  return { aus: aus, lies: lies, arten: ART.length };
})(typeof require === "function" && typeof module !== "undefined" ? require("./patzercode.js") : patzer, typeof require === "function" && typeof module !== "undefined" ? require("./physikveto.js") : physikveto);
if (typeof module !== "undefined") module.exports = befundcode;

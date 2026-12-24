/* Physik-Veto v0.1 – rechnet nach, ob Produktangaben überhaupt möglich sind.
 * Benutzung:  physikveto.pruefe("Powerbank 100.000 mAh, Gewicht 1000 g")
 *   -> { status: "unmöglich", stufe: 3, art: "akku", saetze: ["100.000 mAh in 1 kg wären …"], daten: {…} }
 *   status: "offen" (Angabe fehlt) | "möglich" | "zweifel" (Widerspruch oder sehr unwahrscheinlich) | "unmöglich"
 * Lampen (Lumen, Watt, Akku), Akkus (mAh, Ah, Wh, Gewicht) und Solarmodule (Watt, Fläche, Wirkungsgrad).
 * Im Zweifel für das Produkt: Bei mehreren Zahlen zählt die günstigste. "möglich" heißt nie "stimmt".
 * Grenzwerte und Quellen stehen in PHYSIK.md. Läuft ohne Zusatzpakete im Browser und in Node. */
var physikveto = (function () {
  var G = { led: 250, natur: 683, solar: 260, c: 15, dose: 3680,                     // lm/W, lm/W, W/m², W je Wh, W
    akku: { li: { max: 300, gut: 280, name: "Handelsübliche Lithium-Akkus" }, lfp: { max: 210, gut: 185, name: "Selbst die besten LiFePO4-Zellen" }, blei: { max: 55, gut: 45, name: "Blei-Akkus" } } };   // Wh/kg
  var STATUS = ["offen", "möglich", "zweifel", "unmöglich"], NENN = [3.2, 3.6, 3.7, 6, 7.4, 11.1, 12, 12.8, 14.8, 24, 25.6, 36, 48, 51.2];
  /* Zellen mit 1,2 oder 1,5 V und Einwegbatterien: Für sie gelten die Grenzen der Lithium-Akkus nicht. */
  var ANDERE = /ni-?mh|ni-?cd|nickel-?(?:metall|cadmium)|alkali|thionyl|li-?socl|zink-?(?:kohle|luft)|\bmignon|\bmonozelle|(?:^|[^\d.,])1[.,][25]\s*v(?:olt)?\b/i;
  var Z = "(\\d{1,3}(?:[.,\\u00a0\\u202f ]\\d{3})+(?!\\d)|\\d+(?:[.,]\\d+)?)\\s*";

  function zahl(s) { s = s.replace(/\s/g, ""); if (/^\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, ""); return parseFloat(s.replace(",", ".")); }
  /* Alle Zahlen vor einer Einheit. mal: Umrechnung, nicht: Umgebung, die den Wert ausschließt */
  function alle(t, einheit, mal, nicht) { var r = new RegExp("(^|[^\\d.,])" + Z + "(?:" + einheit + ")(?![a-zäöüß²/])", "gi"), l = [], m;
    while ((m = r.exec(t))) { if (!nicht || !nicht.test(t.slice(Math.max(0, m.index - 22), m.index + m[0].length + 14))) l.push(zahl(m[2]) * (mal || 1)); r.lastIndex = m.index + m[0].length; } return l; }
  function gross(l) { return l.length ? Math.max.apply(null, l) : null; }
  function klein(l) { return l.length ? Math.min.apply(null, l) : null; }
  function flaeche(t) {                                                              // größte Fläche aus "113 x 61 x 0,6 cm"
    var r = /(\d+(?:[.,]\d+)?)\s*(mm|cm|m)?\s*[lbhwt]?\s*[x×*]\s*(\d+(?:[.,]\d+)?)\s*(mm|cm|m)?\s*[lbhwt]?(?:\s*[x×*]\s*(\d+(?:[.,]\d+)?)\s*[lbhwt]?)?\s*(mm|cm|m(?:et(?:er|re)s?)?)?(?![a-z])/gi, m, best = 0;
    while ((m = r.exec(t))) { var e = (m[6] || m[4] || m[2] || "").toLowerCase().slice(0, 2), f = e === "mm" ? .001 : e === "cm" ? .01 : e ? 1 : 0; if (!f) continue;
      var a = [m[1], m[3], m[5]].filter(Boolean).map(function (s) { var x = zahl(s); return f === 1 && x > 20 ? x / 1000 : x; }).sort(function (x, y) { return y - x; }); best = Math.max(best, a[0] * f * a[1] * f); }
    var q = gross(alle(t, "m²|qm|quadratmeter")); return Math.max(best, q || 0) || null; }

  function lies(text) {
    var t = String(text).replace(/([a-zäöü]\d+)\s+(?=\d)/gi, "$1 | "), d = {}, m, ah, v;   // "LiFePO4 100 Ah" ist nicht 4.100 Ah
    d.lm = gross(alle(t, "lumens?|lm"));
    d.w = gross(alle(t, "watt|w", 1, d.lm ? /lade|laden|charg|usb|netzteil|eingang|input|solar[- ]?(?:panel|modul|zelle)/i : null).concat(alle(t, "kw|kilowatt", 1000)));   // bei Lampen zählen Ladeleistung und Solarpanel nicht
    d.chemie = /lifepo|\blfp\b|eisen-?phosphat/i.test(t) ? "lfp" : /\bagm\b|blei|gel-?(?:akku|batterie)|lead.?acid|vrla/i.test(t) ? "blei" : ANDERE.test(t) || /\bA{2,3}\b/.test(t) ? "andere" : "li";
    m = alle(t, "mah"); d.mah = klein(m); d.mahMax = gross(m);
    d.whText = klein(alle(t, "wh|wattstunden").concat(alle(t, "kwh|kilowattstunden", 1000)));
    ah = klein(alle(t, "ah|amperestunden")); v = klein(alle(t, "v|volt").filter(function (x) { return NENN.indexOf(x) >= 0; }));
    if (ah && v) d.ahWh = ah * v;
    d.g = gross(alle(t, "gramm|gr|g").concat(alle(t, "kg|kilogramm|kilograms?|kilo", 1000)).filter(function (x) { return x >= 20; }));
    d.m2 = flaeche(t);
    m = /(\d\d(?:[.,]\d+)?)\s*%[^.;\n]{0,24}?(?:wirkungsgrad|effizienz|efficiency)|(?:wirkungsgrad|effizienz|efficiency)[^.;\n\d]{0,24}(\d\d(?:[.,]\d+)?)\s*%/i.exec(t);
    if (m) { m = zahl(m[1] || m[2]); if (m >= 10 && m <= 30) d.eta = m; }
    d.solar = /solar|photovolt|\bpv\b/i.test(t);
    return d; }

  function n(x, k) { return x.toLocaleString("de-DE", { maximumFractionDigits: k === undefined ? (x < 10 ? 1 : 0) : k }); }
  function rund(x) { var p = Math.pow(10, Math.max(0, Math.floor(Math.log10(x)) - 1)); return n(Math.round(x / p) * p); }
  function kg(g) { return g < 1000 ? n(Math.ceil(g / 10) * 10) + " g" : n(g / 1000, 1) + " kg"; }
  function gewicht(g) { return g < 1000 ? n(g) + " g" : n(g / 1000, 2) + " kg"; }     // so, wie es dasteht, nicht gerundet
  function durch(a, b) { return +(a / b).toPrecision(12); }                           // 820 / 3,28 ist sonst 250,00000000000003
  /* Genannte Grenzen immer so runden, dass sie selbst noch als möglich gelten */
  function ab(g) { return kg(g < 1000 ? g : Math.ceil(g / 100 - 1e-9) * 100); }
  function bis(x) { var p = Math.pow(10, Math.max(0, Math.floor(Math.log10(x)) - 2)); return n(Math.floor(x / p + 1e-9) * p); }
  function zeit(s) { return s < 120 ? n(s, 0) + " Sekunden" : n(s / 60, 0) + " Minuten"; }

  /* Urteil aus gelesenen Daten. rechnung = [Art, a, b] ist die entscheidende Rechnung für den Befundcode, null bei fehlenden oder mehrdeutigen Angaben. */
  function urteile(d) {
    var s = 0, saetze = [], art = null, rechnung = null;
    function sag(stufe, satz, r) { if (r && (stufe > s || !rechnung)) rechnung = r; s = Math.max(s, stufe); saetze.push(satz); }
    var zell = d.chemie === "lfp" ? 3.2 : 3.7, wh = d.whText || d.ahWh || (d.mah ? d.mah * zell / 1000 : null);
    if (d.lm >= 50) { art = "lampe"; var p = d.lm / G.led, q = d.w ? durch(d.lm, d.w) : 0;
      if (q > G.natur) sag(3, n(d.lm) + " Lumen aus " + n(d.w) + " Watt wären " + n(q) + " Lumen je Watt. Die naturgesetzliche Grenze ist 683, und das nur für grünes Licht. Möglich sind höchstens " + bis(d.w * G.led) + " Lumen.", [0, d.lm, d.w]);
      else if (q > G.led) sag(3, n(q) + " Lumen je Watt schafft keine LED. Möglich sind höchstens " + bis(d.w * G.led) + " Lumen.", [0, d.lm, d.w]);
      else if (q) sag(1, n(q) + " Lumen je Watt sind möglich.", [0, d.lm, d.w]);
      if (wh && s < 3) { var r = d.whText || !d.mah ? [2, d.lm, wh] : [1, d.lm, d.mah];
        if (p > wh * G.c) sag(3, "Der Akku speichert " + n(wh) + " Wh. Für " + n(d.lm) + " Lumen braucht es mindestens " + n(p) + " Watt. Er wäre nach " + zeit(wh / p * 3600) + " leer und kann so viel gar nicht abgeben. Mehr als " + bis(wh * G.c * G.led) + " Lumen gehen nicht.", r);
        else sag(1, "Bei voller Helligkeit reicht der Akku höchstens " + zeit(wh / p * 3600) + ".", r); }
      if (!q && !wh) { if (p > G.dose) sag(3, n(d.lm) + " Lumen brauchen mindestens " + n(p) + " Watt. So viel gibt nicht einmal eine Steckdose her."); else sag(0, "Für " + n(d.lm) + " Lumen braucht es mindestens " + n(p) + " Watt. Frag nach Watt oder Akku."); } }
    else if (wh && d.chemie === "andere") { art = "akku"; sag(0, "Für diese Batterieart gibt es noch keine Regel. Geprüft werden Lithium-, LiFePO4- und Blei-Akkus."); }
    else if (wh && !(d.solar && d.w && !d.mah && !d.ahWh)) { art = "akku"; var c = G.akku[d.chemie || "li"], ra = d.chemie === "lfp" ? 6 : d.chemie === "blei" ? 7 : 4;
      if (d.mahMax && d.whText && d.whText / d.mahMax * 1000 < 3) sag(2, "Die Angaben widersprechen sich: " + n(d.whText) + " Wh sind nur etwa " + rund(d.whText / 3.7 * 1000) + " mAh, nicht " + n(d.mahMax) + ".", [8, d.mahMax, d.whText]);
      var alsMah = d.mah && !d.whText && !d.ahWh && d.chemie !== "lfp", angabe = alsMah ? n(d.mah) + " mAh" : n(wh) + " Wh", rr = alsMah ? [3, d.mah, d.g] : [ra, wh, d.g];
      if (!d.g) sag(0, "Das Gewicht fehlt. Stimmt die Angabe, muss das Gerät mindestens " + ab(wh / c.max * 1000) + " wiegen. Leg es auf die Waage.");
      else { var k = durch(wh * 1000, d.g), oben = alsMah && d.mahMax > d.mah ? d.mahMax * zell / d.g : 0;
        if (k > c.max) sag(3, angabe + " in " + gewicht(d.g) + " wären " + n(k) + " Wh je Kilo. " + c.name + " schaffen höchstens " + c.max + ". Es müsste mindestens " + ab(wh / c.max * 1000) + " wiegen.", rr);
        else if (oben > c.max) sag(2, "Im Text stehen mehrere Kapazitäten. " + n(d.mah) + " mAh passen zu " + gewicht(d.g) + ", " + n(d.mahMax) + " mAh nicht.");
        else if (k > c.gut) sag(2, n(k) + " Wh je Kilo wären besser als alle geprüften Geräte. Sehr unwahrscheinlich.", rr);
        else sag(1, n(k) + " Wh je Kilo sind möglich.", rr); } }
    else if (d.w && d.solar) { art = "solar"; var soll = d.soll || (d.m2 && d.eta ? d.m2 * d.eta * 10 : 0), f = d.m2 ? durch(d.w, d.m2) : 0;
      if (f > G.solar) sag(3, n(f) + " Watt je Quadratmeter schafft kein Modul. Aus " + n(d.m2, 2) + " m² kommen höchstens " + bis(d.m2 * G.solar) + " Watt.", [5, d.w, d.m2 * 1e4]);
      else if (soll && d.w > soll * 1.03) sag(2, "Die Angaben widersprechen sich: " + (d.eta ? n(d.eta) + " % Wirkungsgrad auf " + n(d.m2, 2) + " m² ergeben" : "Fläche und Wirkungsgrad ergeben") + " " + n(soll) + " Watt, nicht " + n(d.w) + ".", [9, d.w, soll]);
      else if (f) sag(1, n(f) + " Watt je Quadratmeter sind möglich.", [5, d.w, d.m2 * 1e4]);
      else sag(0, "Die Maße fehlen. Stimmt die Angabe, muss das Modul mindestens " + n(d.w / G.solar, 2) + " m² groß sein."); }
    else sag(0, "Dafür gibt es noch keine Regel. Geprüft werden Lumen, mAh, Ah, Wh und Solar-Watt.");
    return { status: STATUS[s], stufe: s, art: art, saetze: saetze, rechnung: s ? rechnung : null, daten: d }; }

  return { pruefe: function (text) { return urteile(lies(text)); }, urteile: urteile, lies: lies, grenzen: G };
})();
if (typeof module !== "undefined") module.exports = physikveto;

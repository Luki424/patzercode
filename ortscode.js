/* Ortscode v0.1 – ein Ort in Deutschland als Patzercode, auf ein Feld von etwa 27 × 20 m genau.
 * Aufbau: Gruppe 1 = Breite, Gruppe 2 = Länge, Gruppe 3 = Prüfzeichen, z. B. NH3-T2B-SYX
 * Gebiet: Breite 47,2 bis 55,1 und Länge 5,8 bis 15,1 (WGS 84), je 32.768 Schritte
 * Benutzung:  ortscode.encode(52.5163, 13.3777)  -> "NH3-T2B-SYX"
 *             ortscode.decode("NH3-T2B-SXY")     -> wie patzer.decode, dazu breite, laenge (Feldmitte),
 *                                                   sued, nord, west, ost (Ränder), hoehe, weite (Meter)
 *             ortscode.weg(von, nach)            -> {meter, grad, richtung}
 * Eine Reparatur (status "repariert") immer erst bestätigen lassen, bevor jemand losfährt.
 * Braucht patzercode.js. Gerechnet wird in ganzen 10^-7 Grad, damit jede Umsetzung dieselben Codes liefert. */
var ortscode = (function (patzer) {
  var N = 32768, SUED = 472000000, HOCH = 79000000, WEST = 58000000, BREIT = 93000000;
  var METER = 6371008.8 * Math.PI / 180;                  // ein Grad auf der mittleren Erdkugel
  var RICHTUNG = ["Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"];
  function rad(g) { return g * Math.PI / 180; }
  function schritt(grad, start, spanne) {
    var g = typeof grad === "number" ? Math.round(grad * 1e7) - start : NaN;
    if (!(g >= 0 && g < spanne)) throw new Error("Außerhalb vom Gebiet: Breite 47,2 bis 55,1 und Länge 5,8 bis 15,1");
    return Math.floor(g * N / spanne); }
  function grad(schritte, start, spanne) { return Math.round(start + schritte * spanne / N) / 1e7; }
  function encode(breite, laenge) { return patzer.encode(schritt(breite, SUED, HOCH) * N + schritt(laenge, WEST, BREIT)); }
  function decode(text) {
    var r = patzer.decode(text), z, s;
    if (r.status === "unklar") return r;
    z = Math.floor(r.nummer / N); s = r.nummer % N;
    r.breite = grad(z + 0.5, SUED, HOCH); r.laenge = grad(s + 0.5, WEST, BREIT);
    r.sued = grad(z, SUED, HOCH); r.nord = grad(z + 1, SUED, HOCH); r.west = grad(s, WEST, BREIT); r.ost = grad(s + 1, WEST, BREIT);
    r.hoehe = HOCH / N / 1e7 * METER; r.weite = BREIT / N / 1e7 * METER * Math.cos(rad(r.breite));
    return r; }
  function weg(von, nach) {
    var a = rad(von.breite), b = rad(nach.breite), l = rad(nach.laenge - von.laenge);
    var h = Math.pow(Math.sin((b - a) / 2), 2) + Math.cos(a) * Math.cos(b) * Math.pow(Math.sin(l / 2), 2);
    var g = (Math.atan2(Math.sin(l) * Math.cos(b), Math.cos(a) * Math.sin(b) - Math.sin(a) * Math.cos(b) * Math.cos(l)) * 180 / Math.PI + 360) % 360;
    return { meter: 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(h))), grad: g, richtung: RICHTUNG[Math.round(g / 45) % 8] }; }
  return { encode: encode, decode: decode, weg: weg };
})(typeof module !== "undefined" ? require("./patzercode.js") : patzer);
if (typeof module !== "undefined") module.exports = ortscode;

/* Patzercode v0.1 – ein kurzer Code, der menschliche Fehler selbst repariert.
 * Aufbau: 9 Zeichen in 3 Dreiergruppen (6 Nutzzeichen + 3 Prüfzeichen), z. B. 3NQ-K8N-75Y
 * Vorrat: 32^6 = 1.073.741.824 verschiedene Nummern
 * Benutzung:  patzer.encode(4711)            -> "000-4K7-6JT"
 *             patzer.decode("eingetippt")    -> {status, code, nummer, grund}
 *   status: "ok" | "repariert" | "unklar"   (bei "unklar" bitte neu eingeben lassen)
 * Läuft ohne Zusatzpakete im Browser, in Node und in Google Apps Script. */
var patzer = (function () {
  var Z = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";            // ohne I, L, O, U
  var H = [[30,1,16],[1,3,15],[22,11,6],[2,30,19],[16,25,24],[19,24,15],[1,0,0],[0,1,0],[0,0,1]];
  var M = [], a, b, x, y, r;                              // Multiplikation im Körper GF(32), x^5+x^2+1
  for (a = 0; a < 32; a++) { M[a] = []; for (b = 0; b < 32; b++) { x = a; y = b; r = 0;
    while (y) { if (y & 1) r ^= x; y >>= 1; x <<= 1; if (x & 32) x ^= 37; } M[a][b] = r; } }
  function s(v) { for (var i = 0, p = 0, q = 0, t = 0; i < 9; i++) { p ^= M[v[i]][H[i][0]]; q ^= M[v[i]][H[i][1]]; t ^= M[v[i]][H[i][2]]; } return p << 10 | q << 5 | t; }
  function str(v) { var t = v.map(function (k) { return Z[k]; }).join(""); return t.slice(0, 3) + "-" + t.slice(3, 6) + "-" + t.slice(6); }
  function num(v) { for (var n = 0, i = 0; i < 6; i++) n = n * 32 + v[i]; return n; }
  function encode(n) { if (!(n >= 0 && n < 1073741824 && Math.floor(n) === n)) throw new Error("Nummer 0 bis 1073741823");
    var v = [0,0,0,0,0,0,0,0,0], k; for (k = 5; k >= 0; k--) { v[k] = n % 32; n = Math.floor(n / 32); }
    k = s(v); v[6] = k >> 10; v[7] = k >> 5 & 31; v[8] = k & 31; return str(v); }
  function decode(text) {
    var t = String(text).toUpperCase().replace(/[\s\-–_.\/]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1").replace(/U/g, "V");
    var v = t.split("").map(function (c) { return Z.indexOf(c); }), F = {}, i, d, w, c;   // unbekannte Zeichen (z. B. ?) = -1
    function hit(w, g) { if (s(w) === 0) { c = str(w); if (!F[c]) F[c] = { status: "repariert", code: c, nummer: num(w), grund: g }; } }
    function mit(p, e) { var u = v.slice(); for (var k = 0; k < p.length; k++) u[p[k]] ^= e[k]; return u; }
    var L = v.reduce(function (l, k, j) { if (k < 0) l.push(j); return l; }, []);
    if (v.length === 9 && L.length) { if (L.length > 3) return { status: "unklar", grund: "zu viele unleserliche Zeichen" };
      w = v.slice(); for (d = 0; d < Math.pow(32, L.length); d++) { for (i = 0; i < L.length; i++) w[L[i]] = d >> 5 * i & 31; if (s(w) === 0) { hit(w, L.length + " unleserliche Zeichen ergänzt"); break; } } }
    else if (L.length) return { status: "unklar", grund: "unleserliches Zeichen und falsche Länge" };
    else if (v.length === 9) { if (s(v) === 0) return { status: "ok", code: str(v), nummer: num(v), grund: "kein Fehler" };
      for (i = 0; i < 9; i++) for (d = 1; d < 32; d++) hit(mit([i], [d]), "Zeichen " + (i + 1) + " war falsch");
      for (i = 0; i < 8; i++) { d = v[i] ^ v[i + 1];
        if (d) hit(mit([i, i + 1], [d, d]), "Zeichen " + (i + 1) + " und " + (i + 2) + " waren vertauscht");
        else for (d = 1; d < 32; d++) hit(mit([i, i + 1], [d, d]), "Doppelzeichen " + (i + 1) + "/" + (i + 2) + " war falsch");
        if (v[i] === 1 && v[i + 1] > 2 && v[i + 1] < 10) hit(mit([i, i + 1], [1 ^ v[i + 1], v[i + 1]]), "verhört: 1" + v[i + 1] + " statt " + v[i + 1] + "0");
        if (v[i + 1] === 0 && v[i] > 2 && v[i] < 10) hit(mit([i, i + 1], [1 ^ v[i], v[i]]), "verhört: " + v[i] + "0 statt 1" + v[i]); }
      for (i = 0; i < 7; i++) { d = v[i] ^ v[i + 2]; if (d) hit(mit([i, i + 2], [d, d]), "Zeichen " + (i + 1) + " und " + (i + 3) + " waren vertauscht"); } }
    else if (v.length === 8) { for (i = 0; i < 9; i++) for (d = 0; d < 32; d++) { w = v.slice(); w.splice(i, 0, d); hit(w, "Zeichen " + (i + 1) + " hat gefehlt"); } }
    else if (v.length === 10) { for (i = 0; i < 10; i++) { w = v.slice(); w.splice(i, 1); hit(w, "Zeichen " + (i + 1) + " war zu viel"); } }
    else return { status: "unklar", grund: "falsche Länge" };
    var K = Object.keys(F); return K.length === 1 ? F[K[0]] : { status: "unklar", grund: K.length ? "mehrere Möglichkeiten" : "nicht eindeutig reparierbar" }; }
  return { encode: encode, decode: decode, zeichen: Z };
})();
if (typeof module !== "undefined") module.exports = patzer;

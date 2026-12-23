/* Kontoprüfung – prüft, ob eine deutsche Kontonummer zur Prüfziffer ihrer Bank passt.
 * Benutzung:  kontopruefung.passt("13", "37040044", "0532013000")  -> true | false | null
 *   Verfahren und Bankleitzahl stehen in der Bankleitzahlendatei der Bundesbank. null = Verfahren unbekannt, also nicht geprüft.
 * Regeln: "Prüfzifferberechnungsmethoden", Deutsche Bundesbank.
 * Übertragen aus schwifty (https://github.com/mdomke/schwifty), Copyright (c) 2021 Martin Domke, MIT-Lizenz:
 * siehe LIZENZEN-FREMD.md. */
var kontopruefung = (function () {
  function bis(a, b) { var l = []; for (; a <= b; a++) l.push(a); return l; }
  function quer(n) { return n < 10 ? n : Math.floor(n / 10) + n % 10; }
  function rest(n, m) { return (n % m + m) % m; }
  /* Grundform: Ziffern von..bis mal Gewichte w, Summe modulo m, Ziel minus Rest = Prüfziffer an Stelle p (Stellen zählen ab 1).
   * r: von rechts (Vorgabe) · q: Quersumme der Produkte · ziel null: Rest selbst · f(c, r): Sonderregel, null = ungültig · z: Zahl zur Summe */
  function G(w, o) {
    o = o || {}; var a = o.a || 1, e = o.e || 9, p = o.p || 10, m = o.m || 11, ziel = o.ziel === undefined ? m : o.ziel;
    return function (k) {
      var d = (o.ziffern ? o.ziffern(k) : k.slice(a - 1, e)).split(""), s = o.z || 0, i, x, r, c; if (!o.links) d.reverse();
      for (i = 0; i < d.length; i++) { x = d[i] * w[i % w.length]; s += o.q ? quer(x) : o.je ? o.je(x, w[i % w.length]) : x; }
      r = o.rest ? o.rest(s) : rest(s, m); c = ziel === null ? r : ziel - r;
      c = o.f ? o.f(c, r, k) : c >= 10 ? 0 : c;
      return c !== null && String(c) === k[p - 1]; }; }
  function streng(c, r) { return r === 0 ? 0 : r === 1 ? null : c; }              // Rest 1 ergibt keine Prüfziffer
  function sieben(c) { return c % 7; }
  function kein10(c, r) { return r === 10 ? null : c; }
  function oder() { var l = arguments; return function (k, b) { for (var i = 0; i < l.length; i++) if (l[i](k, b)) return true; return false; }; }
  function zwischen(n, l) { for (var i = 0; i < l.length; i += 2) if (n >= l[i] && n <= l[i + 1]) return true; return false; }
  function ja() { return true; }
  function schieb(k, n) { return k.slice(n) + "000".slice(0, n); }                 // weggelassene Unterkontonummer ergänzen

  var V = { "09": ja };
  V["00"] = G([2, 1], { m: 10, q: 1 }); V["01"] = G([3, 7, 1], { m: 10 }); V["02"] = G(bis(2, 9), { f: streng }); V["03"] = G([2, 1], { m: 10 });
  V["04"] = G(bis(2, 7), { f: streng }); V["05"] = G([7, 3, 1], { m: 10 }); V["06"] = G(bis(2, 7)); V["07"] = G(bis(2, 10), { f: streng });
  V["08"] = function (k) { return +k < 60000 || V["00"](k); }; V["10"] = G(bis(2, 10));
  V["11"] = G(bis(2, 10), { f: function (c) { return c === 10 ? 9 : c > 10 ? 0 : c; } });
  var v13 = G([2, 1], { m: 10, q: 1, a: 2, e: 7, p: 8 }); V["13"] = function (k) { return v13(k) || k.slice(0, 2) === "00" && v13(schieb(k, 2)); };
  V["14"] = G(bis(2, 7), { a: 4, f: streng }); V["15"] = G(bis(2, 5), { a: 6 });
  function gleich(p) { return function (c, r, k) { return r === 1 && k[p - 2] === k[p - 1] ? +k[p - 1] : c >= 10 ? 0 : c; }; }
  V["16"] = G(bis(2, 7), { f: gleich(10) });
  V["17"] = G([1, 2], { q: 1, ziel: 10, a: 2, e: 7, p: 8, links: 1, z: -1 }); V["18"] = G([3, 9, 7, 1], { m: 10 }); V["19"] = G(bis(2, 9).concat(1)); V["20"] = G(bis(2, 9).concat(3));
  V["21"] = G([2, 1], { m: 10, q: 1, rest: function (n) { while (n >= 10) n = String(n).split("").reduce(function (a, b) { return a + +b; }, 0); return n; } });
  V["22"] = G([3, 1], { m: 10, je: function (x) { return x % 10; } }); V["23"] = G(bis(2, 7), { e: 6, p: 7, f: gleich(7) });
  V["24"] = G([1, 2, 3], { m: 10, ziel: null, links: 1, je: function (x, w) { return (x + w) % 11; },
    ziffern: function (k) { var d = k.slice(0, 9); return d.slice(/[3-6]/.test(d[0]) ? 1 : d[0] === "9" ? 3 : 0).replace(/^0+/, ""); } });
  V["25"] = G(bis(2, 9), { a: 2, f: function (c, r, k) { return r === 1 && !/[89]/.test(k[1]) ? null : c >= 10 ? 0 : c; } });
  var v26 = G(bis(2, 7), { e: 7, p: 8 }); V["26"] = function (k) { return v26(k.slice(0, 2) === "00" ? schieb(k, 2) : k); };
  V["27"] = function (k) { return V[+k >= 1e9 ? "29" : "00"](k); }; V["28"] = G(bis(2, 8), { e: 7, p: 8 });
  var T = ["0159374826", "0176983254", "0184629573", "0123456789"], Z = [0, 3, 2, 1, 0, 3, 2, 1, 0];
  V["29"] = function (k) { for (var i = 0, s = 0; i < 9; i++) s += +T[Z[i]][k[i]]; return (10 - s % 10) % 10 === +k[9]; };
  V["30"] = G([2, 0, 0, 0, 0, 1, 2, 1, 2], { m: 10, links: 1 }); V["31"] = G([9, 8, 7, 6, 5, 4, 3, 2, 1], { ziel: null, f: kein10 });
  V["32"] = G(bis(2, 7), { a: 4 }); V["33"] = G(bis(2, 6), { a: 5 }); V["34"] = G([2, 4, 8, 5, 10, 9, 7], { e: 7, p: 8 });
  V["38"] = G([2, 4, 8, 5, 10, 9], { a: 4 }); V["40"] = G([2, 4, 8, 5, 10, 9, 7, 3, 6]);
  var q4 = G([2, 1], { m: 10, q: 1, a: 4 }); V["41"] = function (k) { return (k[3] === "9" ? q4 : V["00"])(k); };
  V["42"] = G(bis(2, 9), { a: 2 }); V["43"] = G(bis(1, 9), { m: 10 }); V["44"] = G([2, 4, 8, 5, 10], { a: 5 });
  V["46"] = G(bis(2, 6), { a: 3, e: 7, p: 8 }); V["47"] = G(bis(2, 6), { a: 4, e: 8, p: 9 }); V["48"] = G(bis(2, 7), { a: 3, e: 8, p: 9 }); V["49"] = oder(V["00"], V["01"]);
  var v50 = G(bis(2, 7), { e: 6, p: 7 }); V["50"] = function (k) { return v50(k) || k.slice(0, 3) === "000" && v50(schieb(k, 3)); };
  var sach = oder(G(bis(2, 8), { a: 3 }), G(bis(2, 10))), m51 = oder(V["32"], V["33"], q4, G(bis(2, 6), { a: 5, m: 7, f: sieben }));
  V["51"] = function (k) { return (k[2] === "9" ? sach : m51)(k); };
  /* 52/53: Kontonummern des alten ESER-Systems, dafür braucht es die Bankleitzahl. */
  var E = [2, 4, 8, 5, 10, 9, 7, 3, 6, 1, 2, 4];
  function eser(kopf, ende, ziffer) { var d = (kopf + "0" + ende).split("").reverse(), s = 0, i; for (i = 0; i < d.length && i < 12; i++) s += d[i] * E[i];
    for (i = 0; i < 10; i++) if ((s + i * E[ende.length]) % 11 === 10) return String(i) === ziffer; return false; }
  V["53"] = function (k, b) { return k[0] === "9" ? V["20"](k) : k[0] === "0" && k[1] !== "0" && eser(b.slice(4, 6) + k[2] + b[7] + k[1], k.slice(4).replace(/^0+/, ""), k[3]); };
  V["56"] = G([2, 3, 4, 5, 6, 7, 2, 3, 4], { f: function (c, r, k) { return c < 10 ? c : k[0] !== "9" ? null : c === 10 ? 7 : 8; } });
  var v57a = G([1, 2], { m: 10, q: 1 }), v57b = G([1, 2], { m: 10, q: 1, p: 3, links: 1, ziffern: function (k) { return k.slice(0, 2) + k.slice(3); } });
  V["57"] = function (k) { var n = +k.slice(0, 2); if (k === "0185125434" || /^(777777|888888)/.test(k)) return true; if (n === 0) return false;
    if (n <= 31) return +k.slice(2, 4) >= 1 && +k.slice(2, 4) <= 12 && +k.slice(6, 9) < 500;
    if (n >= 73 && n <= 82 || [51, 55, 61, 64, 65, 66, 70, 88, 94, 95].indexOf(n) >= 0) return v57a(k); return [40, 50, 91, 99].indexOf(n) >= 0 || v57b(k); };
  V["58"] = G(bis(2, 6), { a: 5, f: streng }); V["59"] = function (k) { return +k < 1e8 || V["00"](k); }; V["60"] = G([2, 1], { m: 10, q: 1, a: 3 });
  V["61"] = G([2, 1], { m: 10, q: 1, p: 8, ziffern: function (k) { return k.slice(0, 7) + (k[8] === "8" ? k.slice(8) : ""); } });
  V["63"] = function (k) { return k[0] === "0" && (v13(k) || k.slice(0, 3) === "000" && v13(schieb(k, 2))); };
  V["64"] = G([9, 10, 5, 8, 4, 2], { e: 6, p: 7, links: 1 });
  V["65"] = G([2, 1], { m: 10, q: 1, p: 8, links: 1, ziffern: function (k) { return k.slice(0, 7) + (k[8] === "9" ? k.slice(8) : ""); } });
  var v66 = G([2, 3, 4, 5, 6, 0, 0, 7], { a: 2, f: function (c, r) { return r === 0 ? 1 : r === 1 ? 0 : c; } }); V["66"] = function (k) { return k[0] === "0" && (k[1] === "9" || v66(k)); };
  V["67"] = G([2, 1], { m: 10, q: 1, e: 7, p: 8 });
  var v68 = G([2, 1], { m: 10, q: 1, ziffern: function (k) { return k[0] === "0" ? k.slice(0, 9) : k.slice(3, 9); } });
  V["68"] = function (k) { return zwischen(+k, [4e8, 499999999]) || (k[0] === "0" || k[3] === "9") && (v68(k) || k[0] === "0" && v68(k.slice(0, 2) + "00" + k.slice(4))); };
  V["71"] = G([6, 5, 4, 3, 2, 1], { a: 2, e: 7, links: 1, f: function (c) { return c === 10 ? 1 : c > 10 ? 0 : c; } });
  var halb = G([2, 1], { m: 5, q: 1, f: function (c) { return c % 5; } }); V["74"] = oder(V["00"], function (k) { return zwischen(+k, [1e5, 999999]) && halb(k); }, V["04"]);
  var v75 = [G([2, 1], { m: 10, q: 1, a: 5 }), G([2, 1], { m: 10, q: 1, a: 2, e: 6, p: 7 }), G([2, 1], { m: 10, q: 1, a: 3, e: 7, p: 8 })];
  V["75"] = function (k) { var n = +k; return zwischen(n, [1e5, 9999999]) ? v75[0](k) : zwischen(n, [1e8, 999999999]) && v75[k[1] === "9" ? 2 : 1](k); };
  var v76 = G(bis(2, 8), { a: 2, e: 7, p: 8, ziel: null, f: kein10 }); V["76"] = function (k) { return /^[046789]/.test(k) && (v76(k) || /^00[046789]/.test(k) && v76(schieb(k, 2))); };
  V["78"] = function (k) { return zwischen(+k, [1e7, 99999999]) || V["00"](k); }; V["81"] = function (k) { return (k[2] === "9" ? sach : V["32"])(k); };
  var v88 = G(bis(2, 8), { a: 3 }); V["88"] = function (k) { return (k[2] === "9" ? v88 : V["32"])(k); };
  V["91"] = oder(G(bis(2, 7), { e: 6, p: 7 }), G([7, 6, 5, 4, 3, 2], { e: 6, p: 7 }), G([2, 3, 4, 0, 5, 6, 7, 8, 9, 10], { e: 10, p: 7 }), G([2, 4, 8, 5, 10, 9], { e: 6, p: 7 }));
  V["92"] = G([3, 7, 1], { m: 10, a: 4 });
  function v93(o) { var h = G(bis(2, 6), Object.assign({ a: 5 }, o)), v = G(bis(2, 6), Object.assign({ e: 5, p: 6 }, o)); return function (k) { return (k.slice(0, 4) === "0000" ? h : v)(k); }; }
  V["93"] = oder(v93({}), v93({ m: 7, f: sieben })); V["94"] = v57a;
  V["95"] = function (k) { return zwischen(+k, [1, 1999999, 9e6, 25999999, 396e6, 499999999, 7e8, 799999999, 91e7, 989999999]) || V["06"](k); };
  V["96"] = oder(V["19"], V["00"], function (k) { return zwischen(+k, [13e5, 99399999]); }); V["98"] = oder(G([3, 1, 7], { m: 10, a: 3 }), V["32"]);
  V["99"] = function (k) { return zwischen(+k, [396e6, 499999999]) || V["06"](k); };
  V.A2 = oder(V["00"], V["04"]); V.A3 = oder(V["00"], V["10"]);
  var a4 = oder(V["32"], G(bis(2, 7), { a: 4, m: 7, f: sieben }), V["93"]), a4b = oder(V["33"], V["93"]); V.A4 = function (k) { return (k.slice(2, 4) === "99" ? a4b : a4)(k); };
  V.A5 = function (k) { return V["00"](k) || k[0] !== "9" && V["10"](k); }; V.A6 = function (k) { return V[k[1] === "8" ? "00" : "01"](k); }; V.A7 = oder(V["00"], V["03"]);
  var a8 = oder(V["32"], q4); V.A8 = function (k) { return (k[2] === "9" ? sach : a8)(k); };
  V.B1 = oder(V["05"], V["01"], V["00"]); V.B2 = function (k) { return V[/^[89]/.test(k) ? "00" : "02"](k); }; V.B3 = function (k) { return V[k[0] === "9" ? "06" : "32"](k); };
  V.B5 = function (k) { return V["05"](k) || !/^[89]/.test(k) && V["00"](k); };
  V.B6 = function (k, b) { return V[k[0] !== "0" || zwischen(+k.slice(0, 5), [2691, 2699]) ? "20" : "53"](k, b); };
  V.B7 = function (k) { return !zwischen(+k, [1e6, 5999999, 7e8, 899999999]) || V["01"](k); };
  V.B8 = oder(V["20"], V["29"], function (k) { return zwischen(+k, [51e8, 5999999999, 901e7, 9109999999]); });
  V.C0 = function (k, b) { return /^00[1-9]/.test(k) && eser(b.slice(4, 8) + k[2], k.slice(4).replace(/^0+/, ""), k[3]) || V["20"](k); };
  var c1 = G([1, 2], { q: 1, ziel: 10, links: 1, z: -1 }); V.C1 = function (k) { return (k[0] === "5" ? c1 : V["17"])(k); };
  V.C2 = oder(V["22"], V["00"], V["04"]); V.C3 = function (k) { return V[k[0] === "9" ? "58" : "00"](k); };
  V.C5 = function (k) { var n = +k; return zwischen(n, [1e5, 899999, 1e8, 899999999]) ? V["75"](k) : /^[14569]/.test(k) ? V["29"](k) : k[0] === "3" ? V["00"](k) : zwischen(n, [3e7, 59999999, 7e9, 7099999999, 85e8, 8599999999]); };
  V.C7 = oder(V["63"], V["06"]); V.C8 = oder(V["00"], V["04"], V["07"]); V.C9 = oder(V["00"], V["07"]); V.D0 = function (k) { return k.slice(0, 2) === "57" || V["20"](k); };
  V.D2 = oder(V["95"], V["00"], V["68"]); V.D6 = oder(V["07"], V["03"], V["00"]); V.D7 = G([2, 1], { m: 10, q: 1, ziel: null });
  V.D8 = function (k) { return +k >= 1e9 ? V["00"](k) : zwischen(+k, [1e7, 99999999]); }; V.E0 = G([2, 1], { m: 10, q: 1, z: 7 }); V.E3 = oder(V["00"], V["21"]); V.E4 = oder(V["02"], V["00"]);

  function passt(verfahren, blz, konto) { var v = V[verfahren]; return v ? v(konto, blz) : null; }
  return { passt: passt, verfahren: Object.keys(V).sort() };
})();
if (typeof module !== "undefined") module.exports = kontopruefung;

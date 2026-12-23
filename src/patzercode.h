/* Patzercode v0.1 – ein kurzer Code, der menschliche Fehler selbst repariert.
 * C++-Fassung für ESP32, Arduino und alles andere ab C++11. Format: SPEC.md, Referenz: patzercode.js
 *
 *   char code[12];
 *   patzer::encode(4711, code);                          // "000-4K7-6JT"
 *   patzer::Ergebnis r = patzer::decode("000-4K7-6TJ");  // r.status, r.code, r.nummer, r.grund
 *
 * status ist ok, repariert oder unklar. Eine Reparatur immer erst bestätigen lassen.
 * Bei unklar sind code leer und nummer 0: bitte neu eingeben lassen.
 * Kein Heap, keine globalen Variablen, aus mehreren Tasks gleichzeitig aufrufbar. Texte sind UTF-8. */
#pragma once
#include <stdint.h>
#include <stdio.h>
#include <string.h>

namespace patzer {

constexpr uint32_t ANZAHL = 1073741824UL;                 // 32^6 Nummern, 0 bis ANZAHL - 1

enum class Status : uint8_t { ok, repariert, unklar };

struct Ergebnis {
  Status status;
  char code[12];                                          // "XXX-XXX-XXX"
  uint32_t nummer;
  char grund[48];                                         // was repariert wurde oder warum nicht
};

namespace intern {

inline char zeichen(int wert) { return "0123456789ABCDEFGHJKMNPQRSTVWXYZ"[wert]; }   // ohne I, L, O, U

/* Anteil einer Stelle an den drei Prüfsummen, je 5 Bit. Gerechnet wird im Körper GF(32), x^5+x^2+1. */
inline uint16_t anteil(int stelle, int wert) {
  static const uint8_t GEWICHT[9][3] = {{30, 1, 16}, {1, 3, 15}, {22, 11, 6}, {2, 30, 19}, {16, 25, 24}, {19, 24, 15}, {1, 0, 0}, {0, 1, 0}, {0, 0, 1}};
  unsigned summe = 0;
  for (int k = 0; k < 3; k++) {
    unsigned x = static_cast<unsigned>(wert), produkt = 0;
    for (unsigned g = GEWICHT[stelle][k]; g; g >>= 1) {
      if (g & 1) produkt ^= x;
      x <<= 1;
      if (x & 32) x ^= 37;
    }
    summe = summe << 5 | produkt;
  }
  return static_cast<uint16_t>(summe);
}

inline void schreibe(const int8_t *v, char *aus) {
  for (int i = 0; i < 9; i++) {
    if (i == 3 || i == 6) *aus++ = '-';
    *aus++ = zeichen(v[i]);
  }
  *aus = 0;
}

/* Nächstes Zeichen aus UTF-8. Kaputte Bytes gelten als unbekanntes Zeichen, über das Textende wird nie gelesen. */
inline uint32_t lies(const char *&p) {
  const uint8_t a = static_cast<uint8_t>(*p++);
  if (a < 0x80) return a;
  int folge = a >= 0xC2 && a < 0xE0 ? 1 : a >= 0xE0 && a < 0xF0 ? 2 : a >= 0xF0 && a < 0xF5 ? 3 : 0;
  if (!folge) return 0xFFFD;
  uint32_t c = a & (0x3Fu >> folge);
  for (; folge; folge--) {
    const uint8_t b = static_cast<uint8_t>(*p);
    if ((b & 0xC0) != 0x80) return 0xFFFD;
    c = c << 6 | (b & 0x3Fu);
    p++;
  }
  return c;
}

/* Trennzeichen und Leerraum wie in der Referenz: \s - – _ . / */
inline bool trenner(uint32_t c) {
  return c == ' ' || (c >= 9 && c <= 13) || c == '-' || c == '_' || c == '.' || c == '/' || c == 0x2013 || c == 0xA0 || c == 0x1680 ||
         (c >= 0x2000 && c <= 0x200A) || c == 0x2028 || c == 0x2029 || c == 0x202F || c == 0x205F || c == 0x3000 || c == 0xFEFF;
}

inline int8_t wert(uint32_t c) {                          // -1 = unleserlich
  if (c >= 'a' && c <= 'z') c -= 32;
  if (c == 'O') c = '0';
  if (c == 'I' || c == 'L' || c == 0x131) c = '1';
  if (c == 'U') c = 'V';
  if (c == 0x17F) c = 'S';
  for (int8_t k = 0; k < 32; k++) if (c == static_cast<uint32_t>(zeichen(k))) return k;
  return -1;
}

/* Sammelt Lösungen. Eindeutig ist das Ergebnis nur, wenn alle Wege zum selben Code führen. */
struct Suche {
  uint16_t t[9][32];
  Ergebnis e;
  bool gefunden, mehrdeutig;

  Suche() : e(), gefunden(false), mehrdeutig(false) {
    e.status = Status::unklar;
    for (int i = 0; i < 9; i++) for (int w = 0; w < 32; w++) t[i][w] = anteil(i, w);
  }
  uint16_t summe(const int8_t *v) const {
    unsigned s = 0;
    for (int i = 0; i < 9; i++) s ^= t[i][v[i]];
    return static_cast<uint16_t>(s);
  }
  void treffer(const int8_t *v, const char *text, int a = 0, int b = 0) {
    char c[12];
    schreibe(v, c);
    if (gefunden) { if (strcmp(c, e.code) != 0) mehrdeutig = true; return; }
    gefunden = true;
    memcpy(e.code, c, sizeof c);
    e.nummer = 0;
    for (int i = 0; i < 6; i++) e.nummer = e.nummer << 5 | static_cast<uint32_t>(v[i]);
    snprintf(e.grund, sizeof e.grund, text, a, b);
  }
  /* Prüft v mit den Abweichungen d1 an Stelle i und d2 an Stelle j. Der Code ist linear, deshalb reicht die Summe s von v. */
  void versuche(const int8_t *v, uint16_t s, int i, int d1, int j, int d2, const char *text, int a, int b = 0) {
    if (s != (t[i][d1] ^ t[j][d2])) return;
    int8_t w[9];
    memcpy(w, v, sizeof w);
    w[i] = static_cast<int8_t>(w[i] ^ d1);
    w[j] = static_cast<int8_t>(w[j] ^ d2);
    treffer(w, text, a, b);
  }
  Ergebnis unklar(const char *text) {
    e = Ergebnis();
    e.status = Status::unklar;
    snprintf(e.grund, sizeof e.grund, "%s", text);
    return e;
  }
  Ergebnis ende() {
    if (mehrdeutig) return unklar("mehrere Möglichkeiten");
    if (!gefunden) return unklar("nicht eindeutig reparierbar");
    e.status = Status::repariert;
    return e;
  }
};

}  // namespace intern

/* Schreibt den Code zur Nummer nach aus. false, wenn die Nummer zu groß ist; aus ist dann leer. */
inline bool encode(uint32_t nummer, char (&aus)[12]) {
  aus[0] = 0;
  if (nummer >= ANZAHL) return false;
  int8_t v[9];
  unsigned s = 0;
  for (int i = 5; i >= 0; i--, nummer >>= 5) { v[i] = static_cast<int8_t>(nummer & 31); s ^= intern::anteil(i, v[i]); }
  v[6] = static_cast<int8_t>(s >> 10);
  v[7] = static_cast<int8_t>(s >> 5 & 31);
  v[8] = static_cast<int8_t>(s & 31);
  intern::schreibe(v, aus);
  return true;
}

inline Ergebnis decode(const char *text) {
  intern::Suche suche;
  int8_t v[10] = {}, w[9];
  int n = 0, unbekannt = 0;                               // n zählt nur bis 11, mehr ist immer falsch
  auto nimm = [&](int8_t k) { if (k < 0) unbekannt++; if (n < 10) v[n] = k; if (n < 11) n++; };
  for (const char *p = text ? text : ""; *p;) {
    const uint32_t c = intern::lies(p);
    if (intern::trenner(c)) continue;
    const int8_t k = c == 0xDF ? intern::wert('S') : intern::wert(c);
    nimm(k);
    if (c == 0xDF || c > 0xFFFF) nimm(k);                 // zählt in der Referenz doppelt: ß wird SS, Emoji sind zwei Einheiten
  }

  if (unbekannt) {
    if (n != 9) return suche.unklar("unleserliches Zeichen und falsche Länge");
    if (unbekannt > 3) return suche.unklar("zu viele unleserliche Zeichen");
    int stelle[3] = {}, m = 0;
    unsigned rest = 0;
    for (int i = 0; i < 9; i++) { if (v[i] < 0) stelle[m++] = i; else rest ^= suche.t[i][v[i]]; }
    memcpy(w, v, sizeof w);
    for (uint32_t d = 0; d < 1UL << 5 * m; d++) {
      unsigned s = rest;
      for (int i = 0; i < m; i++) s ^= suche.t[stelle[i]][d >> 5 * i & 31];
      if (s) continue;
      for (int i = 0; i < m; i++) w[stelle[i]] = static_cast<int8_t>(d >> 5 * i & 31);
      suche.treffer(w, "%d unleserliche Zeichen ergänzt", m);
      break;
    }
  } else if (n == 9) {
    const uint16_t s = suche.summe(v);
    if (s == 0) { suche.treffer(v, "kein Fehler"); suche.e.status = Status::ok; return suche.e; }
    for (int i = 0; i < 9; i++) for (int d = 1; d < 32; d++) suche.versuche(v, s, i, d, i, 0, "Zeichen %d war falsch", i + 1);
    for (int i = 0; i < 8; i++) {
      const int a = v[i], b = v[i + 1];
      if (a != b) suche.versuche(v, s, i, a ^ b, i + 1, a ^ b, "Zeichen %d und %d waren vertauscht", i + 1, i + 2);
      else for (int d = 1; d < 32; d++) suche.versuche(v, s, i, d, i + 1, d, "Doppelzeichen %d/%d war falsch", i + 1, i + 2);
      if (a == 1 && b > 2 && b < 10) suche.versuche(v, s, i, 1 ^ b, i + 1, b, "verhört: 1%d statt %d0", b, b);
      if (b == 0 && a > 2 && a < 10) suche.versuche(v, s, i, 1 ^ a, i + 1, a, "verhört: %d0 statt 1%d", a, a);
    }
    for (int i = 0; i < 7; i++) {
      const int d = v[i] ^ v[i + 2];
      if (d) suche.versuche(v, s, i, d, i + 2, d, "Zeichen %d und %d waren vertauscht", i + 1, i + 3);
    }
  } else if (n == 8) {
    for (int i = 0; i < 9; i++) {
      for (int k = 0; k < 9; k++) w[k] = k < i ? v[k] : k == i ? static_cast<int8_t>(0) : v[k - 1];
      const uint16_t s = suche.summe(w);
      for (int d = 0; d < 32; d++) suche.versuche(w, s, i, d, i, 0, "Zeichen %d hat gefehlt", i + 1);
    }
  } else if (n == 10) {
    for (int i = 0; i < 10; i++) {
      for (int k = 0; k < 9; k++) w[k] = v[k < i ? k : k + 1];
      if (suche.summe(w) == 0) suche.treffer(w, "Zeichen %d war zu viel", i + 1);
    }
  } else {
    return suche.unklar("falsche Länge");
  }
  return suche.ende();
}

}  // namespace patzer

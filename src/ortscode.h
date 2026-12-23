/* Ortscode v0.1 – ein Ort in Deutschland als Patzercode, auf ein Feld von etwa 27 × 20 m genau.
 * C++-Fassung. Format: SPEC.md, Referenz: ortscode.js
 *
 *   char code[12];
 *   ortscode::encode(52.5163, 13.3777, code);               // "NH3-T2B-SYX"
 *   ortscode::encodeE7(525163000, 133777000, code);         // dasselbe in ganzen 10^-7 Grad, wie u-blox es liefert
 *   ortscode::Ort o = ortscode::decode("NH3-T2B-SXY");      // wie patzer::decode, dazu die Koordinaten
 *
 * encode gibt false zurück, wenn der Ort außerhalb liegt (Breite 47,2 bis 55,1, Länge 5,8 bis 15,1).
 * Vor der Nutzung von Koordinaten immer status prüfen: Bei unklar stehen sie auf 0.
 * Eine Reparatur erst bestätigen lassen, bevor jemand losfährt. */
#pragma once
#include <math.h>
#include "patzercode.h"

namespace ortscode {

struct Ort : patzer::Ergebnis {
  int32_t breiteE7, laengeE7;                             // Feldmitte in 10^-7 Grad
  int32_t suedE7, nordE7, westE7, ostE7;                  // Ränder
  double hoehe, weite;                                    // Größe des Feldes in Metern
  double breite() const { return breiteE7 / 1e7; }
  double laenge() const { return laengeE7 / 1e7; }
};

struct Weg {
  double meter, grad;                                     // Luftlinie und Richtung, 0 = Norden, 90 = Osten
  const char *richtung;
};

namespace intern {
constexpr int32_t SCHRITTE = 32768, SUED = 472000000, HOCH = 79000000, WEST = 58000000, BREIT = 93000000;
constexpr double BOGEN = 0.017453292519943295, RADIUS = 6371008.8;

inline bool innen(int64_t b, int64_t l) { return b >= SUED && b < SUED + HOCH && l >= WEST && l < WEST + BREIT; }
/* Rand oder Mitte: Lage nach halbe/2 Schritten, kaufmännisch gerundet */
inline int32_t kante(uint32_t halbe, int32_t start, int32_t spanne) {
  return start + static_cast<int32_t>((static_cast<int64_t>(halbe) * spanne + SCHRITTE) / (2 * SCHRITTE));
}
}  // namespace intern

inline bool encodeE7(int32_t breiteE7, int32_t laengeE7, char (&aus)[12]) {
  using namespace intern;
  aus[0] = 0;
  if (!innen(breiteE7, laengeE7)) return false;
  const int64_t zeile = static_cast<int64_t>(breiteE7 - SUED) * SCHRITTE / HOCH, spalte = static_cast<int64_t>(laengeE7 - WEST) * SCHRITTE / BREIT;
  return patzer::encode(static_cast<uint32_t>(zeile * SCHRITTE + spalte), aus);
}

inline bool encode(double breite, double laenge, char (&aus)[12]) {
  const double b = floor(breite * 1e7 + 0.5), l = floor(laenge * 1e7 + 0.5);
  aus[0] = 0;
  if (!(b > -2e9 && b < 2e9 && l > -2e9 && l < 2e9)) return false;   // fängt auch NaN ab
  return encodeE7(static_cast<int32_t>(b), static_cast<int32_t>(l), aus);
}

inline Ort decode(const char *text) {
  using namespace intern;
  Ort o = Ort();
  static_cast<patzer::Ergebnis &>(o) = patzer::decode(text);
  if (o.status == patzer::Status::unklar) return o;
  const uint32_t z = o.nummer / SCHRITTE, s = o.nummer % SCHRITTE;
  o.breiteE7 = kante(2 * z + 1, SUED, HOCH);
  o.laengeE7 = kante(2 * s + 1, WEST, BREIT);
  o.suedE7 = kante(2 * z, SUED, HOCH);
  o.nordE7 = kante(2 * z + 2, SUED, HOCH);
  o.westE7 = kante(2 * s, WEST, BREIT);
  o.ostE7 = kante(2 * s + 2, WEST, BREIT);
  o.hoehe = HOCH / 1e7 / SCHRITTE * BOGEN * RADIUS;
  o.weite = BREIT / 1e7 / SCHRITTE * BOGEN * RADIUS * cos(o.breite() * BOGEN);
  return o;
}

inline Weg weg(double vonBreite, double vonLaenge, double nachBreite, double nachLaenge) {
  using namespace intern;
  static const char *const RICHTUNG[8] = {"Norden", "Nordosten", "Osten", "Südosten", "Süden", "Südwesten", "Westen", "Nordwesten"};
  const double a = vonBreite * BOGEN, b = nachBreite * BOGEN, l = (nachLaenge - vonLaenge) * BOGEN;
  const double sb = sin((b - a) / 2), sl = sin(l / 2), h = sb * sb + cos(a) * cos(b) * sl * sl;
  const double g = fmod(atan2(sin(l) * cos(b), cos(a) * sin(b) - sin(a) * cos(b) * cos(l)) / BOGEN + 360, 360);
  return Weg{2 * RADIUS * asin(h < 1 ? sqrt(h) : 1), g, RICHTUNG[static_cast<int>(g / 45 + 0.5) % 8]};
}

}  // namespace ortscode

/* Gegenstelle zu test-cpp.js: liest Aufträge von der Standardeingabe und antwortet mit einer Zeile je Auftrag. */
#include "../src/ortscode.h"
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>

static const char *name(patzer::Status s) { return s == patzer::Status::ok ? "ok" : s == patzer::Status::repariert ? "repariert" : "unklar"; }
static std::string bytes(const char *hex) {
  std::string t;
  for (; hex[0] && hex[1] && hex[0] != '-'; hex += 2) { const char h[3] = {hex[0], hex[1], 0}; t += static_cast<char>(std::strtol(h, nullptr, 16)); }
  return t;
}

int main() {
  static char zeile[4096];
  while (std::fgets(zeile, sizeof zeile, stdin)) {
    char code[12] = "";
    char *p = zeile + 2;
    zeile[std::strcspn(zeile, "\r\n")] = 0;
    if (zeile[0] == 'E') std::puts(patzer::encode(static_cast<uint32_t>(std::strtoul(p, nullptr, 10)), code) ? code : "-");
    if (zeile[0] == 'D') { const patzer::Ergebnis r = patzer::decode(bytes(p).c_str()); std::printf("%s|%s|%lu|%s\n", name(r.status), r.code, static_cast<unsigned long>(r.nummer), r.grund); }
    if (zeile[0] == 'O') { const double b = std::strtod(p, &p), l = std::strtod(p, &p); std::puts(ortscode::encode(b, l, code) ? code : "-"); }
    if (zeile[0] == 'K') { const long b = std::strtol(p, &p, 10), l = std::strtol(p, &p, 10); std::puts(ortscode::encodeE7(static_cast<int32_t>(b), static_cast<int32_t>(l), code) ? code : "-"); }
    if (zeile[0] == 'P') { const ortscode::Ort r = ortscode::decode(bytes(p).c_str());
      std::printf("%s|%s|%ld|%ld|%ld|%ld|%ld|%ld|%.6f|%.6f\n", name(r.status), r.code, static_cast<long>(r.breiteE7), static_cast<long>(r.laengeE7), static_cast<long>(r.suedE7), static_cast<long>(r.nordE7), static_cast<long>(r.westE7), static_cast<long>(r.ostE7), r.hoehe, r.weite); }
    if (zeile[0] == 'W') { const double a = std::strtod(p, &p), b = std::strtod(p, &p), c = std::strtod(p, &p), d = std::strtod(p, &p); const ortscode::Weg w = ortscode::weg(a, b, c, d); std::printf("%.3f|%.6f|%s\n", w.meter, w.grad, w.richtung); }
  }
  return 0;
}

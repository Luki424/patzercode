/* Ortscode über den seriellen Monitor (115200 Baud, Zeilenende "Neue Zeile")
 *
 *   52.5163, 13.3777   zeigt den Ortscode zu diesen Koordinaten
 *   NH3-T2B-SYX        zeigt den Ort zu diesem Code
 *   NH3-T2B-SXY        wird repariert und erst nach "ja" als Ort angezeigt
 *
 * Mit einem GPS-Empfänger und TinyGPSPlus genügt:
 *   ortscode::encode(gps.location.lat(), gps.location.lng(), code);
 */
#include <ortscode.h>

String vorschlag;                                         // reparierter Code, der noch bestätigt werden muss

void zeigeOrt(const ortscode::Ort &o) {
  Serial.print(o.code);
  Serial.print(" liegt bei ");
  Serial.print(o.breite(), 5);
  Serial.print(", ");
  Serial.println(o.laenge(), 5);
}

void zeigeCode(double breite, double laenge) {
  char code[12];
  if (ortscode::encode(breite, laenge, code)) {
    Serial.print("Ortscode: ");
    Serial.println(code);
  } else {
    Serial.println("Dieser Ort liegt nicht im Gebiet.");
  }
}

void schlageNach(const String &eingabe) {
  const ortscode::Ort o = ortscode::decode(eingabe.c_str());
  vorschlag = "";
  switch (o.status) {
    case patzer::Status::ok:
      zeigeOrt(o);
      break;
    case patzer::Status::repariert:
      vorschlag = o.code;
      Serial.print(o.grund);
      Serial.print(". Ist ");
      Serial.print(o.code);
      Serial.println(" gemeint? Dann \"ja\" eingeben.");
      break;
    case patzer::Status::unklar:
      Serial.print("Bitte neu eingeben: ");
      Serial.println(o.grund);
      break;
  }
}

void setup() {
  Serial.begin(115200);
  Serial.println("Koordinaten (52.5163, 13.3777) oder Ortscode eingeben:");
}

void loop() {
  if (!Serial.available()) return;
  String zeile = Serial.readStringUntil('\n');
  zeile.trim();
  if (zeile.length() == 0) return;

  const int komma = zeile.indexOf(',');
  if (komma > 0) {
    zeigeCode(zeile.substring(0, komma).toDouble(), zeile.substring(komma + 1).toDouble());
  } else if (zeile.equalsIgnoreCase("ja") && vorschlag.length() > 0) {
    zeigeOrt(ortscode::decode(vorschlag.c_str()));
    vorschlag = "";
  } else {
    schlageNach(zeile);
  }
}

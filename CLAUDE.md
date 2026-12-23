# Übergabe für Claude Code

**Projekt:** Patzercode, ein 9-stelliger Code, der menschliche Fehler selbst repariert. Offen für alle, MIT.
**Sprache:** Deutsch, knapp und klar.

## Stand
- `patzercode.js` ist die Referenz, `SPEC.md` beschreibt das Format, `index.html` ist die Testseite.
- `npm test` muss immer grün sein. Es braucht nur Node, keine Pakete.
- `werkzeuge/suche.py` hat die Gewichte gefunden (Zufallssuche mit Zeitlimit).

## Regeln
- Gewichte, Alphabet und Prüfwerte nicht ändern, ohne die Versionsnummer zu erhöhen. Bereits gedruckte Codes würden sonst ungültig.
- Keine Aussage in der README ohne Test oder Quelle.
- Korrekturen immer zur Bestätigung anzeigen, nie stillschweigend übernehmen.

## Nächste Schritte
1. Ortscode: Koordinaten in Deutschland als Patzercode, Raster etwa 27 × 20 m (Breite 47,2–55,1, Länge 5,8–15,1, je 15 Bit). Als Seite mit GPS, die nach dem ersten Laden offline läuft.
2. Tests automatisch über GitHub Actions laufen lassen.
3. Umsetzung in C++ für ESP32 mit denselben Prüfwerten.

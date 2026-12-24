# Übergabe für Claude Code

**Projekt:** Patzercode, ein 9-stelliger Code, der menschliche Fehler selbst repariert. Offen für alle, MIT.
**Sprache:** Deutsch, knapp und klar.

## Stand
- `patzercode.js` ist die Referenz, `SPEC.md` beschreibt das Format, `index.html` ist die Testseite.
- `ortscode.js` macht aus Koordinaten in Deutschland einen Patzercode und zurück, `ort/` ist die Seite dazu (GPS, offline über `ort/sw.js`).
- `src/` ist dieselbe Rechnung in C++ als Arduino-Bibliothek (`library.properties`, Beispiel in `examples/Ortscode`). `npm run test:cpp` vergleicht sie mit der JavaScript-Referenz und braucht g++ oder clang++ (oder `CXX`).
- `ibanretter.js` findet Tippfehler in deutschen IBANs, mit `kontopruefung.js` (104 Prüfzifferverfahren) und `bankliste.js` (Banken der Bundesbank, die Gültigkeit steht in der Datei). `iban/` ist die Seite dazu, gebaut wie `ort/`. `IBAN.md` beschreibt Format, Zahlen und Grenzen.
- `test-iban.js` prüft das alles, `werkzeuge/iban-messen.mjs` misst die Quoten, `werkzeuge/bankliste.mjs` holt die neue Bankliste, `werkzeuge/laender-messen.mjs` misst andere Länder.
- `bankliste.yml` sieht jeden Montag nach einer neuen Bankliste, testet sie und schlägt sie als Pull Request vor. Darf die Action keinen öffnen (Repo-Einstellung), legt sie ein Issue mit fertigem Link an.
- `physikveto.js` liest Angebotstexte und rechnet nach, ob Lumen, Akku und Solarleistung möglich sind, `befundcode.js` macht aus der Rechnung einen Patzercode. `PHYSIK.md` beschreibt Regeln, Belege und Grenzen.
- `stimmt/` ist die gemeinsame Seite für Angebote, IBANs, Befundcodes und Ortscodes, gebaut wie `iban/`. `test-physik.js` prüft alles, die Fälle stehen in `testdaten/angebote.json`.
- Das Projekt `textkapsel` nutzt Kopien der Rechendateien. Nach einer Änderung hier zuerst veröffentlichen, dann dort `node bausteine-holen.mjs` ausführen, auch bei einer neuen Bankliste.
- `npm test` muss immer grün sein. Es braucht nur Node, keine Pakete.
- `npm run test:seite` prüft Ortscode-, IBAN- und „Stimmt das?“-Seite samt Offline-Betrieb und braucht ein installiertes Chrome.
- Alle drei laufen bei jedem Push über GitHub Actions (`tests.yml`). Änderungen am C++-Teil übersetzt `esp32.yml` zusätzlich für ESP32 und ESP32-C3.
- `werkzeuge/suche.py` hat die Gewichte gefunden (Zufallssuche mit Zeitlimit).

## Regeln
- Gewichte, Alphabet und Prüfwerte nicht ändern, ohne die Versionsnummer zu erhöhen. Bereits gedruckte Codes würden sonst ungültig.
- Dasselbe gilt für Gebiet und Raster des Ortscodes.
- Nach jeder Änderung an der Ortscode-Seite, `patzercode.js` oder `ortscode.js` die `KENNUNG` in `ort/sw.js` erneuern, sonst behalten Handys die alte Fassung. `npm test` nennt den neuen Wert, `node werkzeuge/kennung.mjs` trägt ihn ein.
- Änderungen an der Rechnung immer in JavaScript und C++ zugleich, die Version steht in `package.json` und `library.properties`.
- Keine Aussage in der README ohne Test oder Quelle. `test.js` prüft die Quoten aus der README.
- Korrekturen immer zur Bestätigung anzeigen, nie stillschweigend übernehmen.
- Die IBAN-Seite darf keine IBAN senden oder speichern. Die Sicherheitsregel (CSP) im Kopf von `iban/index.html` nicht lockern.
- Rechnung und Alphabet der Patzerzeichen nicht ändern, sonst werden gedruckte Zeichen ungültig.
- Nach Änderungen an einer Seite oder einer gemeinsamen Datei die `KENNUNG` in `iban/sw.js`, `ort/sw.js` und `stimmt/sw.js` erneuern, auch bei einer neuen Bankliste. `stimmt/` nutzt alle Rechendateien. Das macht `node werkzeuge/kennung.mjs`.
- Nur ausgedachte IBANs in Tests und Beispiele, nie echte.
- Physik-Veto: Kein Fehlalarm ist wichtiger als jeder Treffer. Neue Regel oder Grenze nur mit Beleg in `PHYSIK.md` und mindestens drei echten Geräten in `testdaten/angebote.json`.
- Keine Händler oder Marken mit dem Urteil „unmöglich“ nennen, weder in Testdaten noch in der README. Fragwürdige Angebote heißen „Angebot A“ und so weiter.
- „möglich“ nie als „stimmt“ oder „geprüft“ anzeigen.
- Arten im Befundcode nie umsortieren, nur hinten anhängen. Die Musterwerte im Test bleiben fest.

## Nächste Schritte
1. `examples/Ortscode` auf einem echten ESP32 ausprobieren, bisher ist es nur übersetzt.
2. Nach dem 8.3.2027 nachsehen, ob die Action „Bankliste“ wirklich gelaufen ist. GitHub schaltet Zeitpläne nach 60 Tagen ohne Aktivität ab, das erneute Einschalten in `bankliste.yml` ist als Gegenmittel nicht belegt.
3. Andere Länder erst angehen, wenn es eine dritte Kontrolle gibt. Die Messung steht in `IBAN.md`: Österreich, Schweiz und Niederlande kommen nur in 34 bis 47 % der Fälle auf genau eine Lösung, Frankreich und Belgien in einem Vorversuch in 35 bis 60 %.
4. Echte Fehlerhäufigkeiten bei IBANs suchen und damit die Reihenfolge der Vorschläge verbessern.
5. Physik-Veto um Produktarten erweitern, je mit Beleg: Heizlüfter (Watt, Raumgröße, Minuten), Luftkühler (Wasser und Kälteleistung), Geräte an der Steckdose über 3.680 Watt, Powerstations, Natrium-Ionen-Akkus.
6. Browser-Erweiterung, die auf Knopfdruck den Text der offenen Produktseite prüft. Sie darf nichts senden.
7. Fotos und fremde Sprachen: Eine KI liest nur die Zahlen heraus, das Urteil bleibt bei `physikveto.js`.

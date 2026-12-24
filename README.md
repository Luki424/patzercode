# Patzercode

[![Tests](https://github.com/Luki424/patzercode/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/Luki424/patzercode/actions/workflows/tests.yml)

**Ein kurzer Code, der menschliche Fehler selbst repariert.**

*English: a 9-character code that repairs typical human errors (wrong, swapped, missing, extra or unreadable characters) instead of just rejecting them. The format is described in [SPEC.md](SPEC.md).*

Übliche Prüfziffern melden nur: „falsch, noch mal“. Der Patzercode sagt: „Zeichen 8 und 9 waren vertauscht, gemeint ist `000-4K7-6JT`.“

- 9 Zeichen in drei Dreiergruppen, zum Beispiel `3NQ-K8N-75Y`
- 1.073.741.824 verschiedene Nummern
- läuft ohne Internet, Server und Zusatzpakete

## Benutzen

```js
const patzer = require("./patzercode.js");

patzer.encode(4711);           // "000-4K7-6JT"
patzer.decode("000-4K7-6TJ");
// { status: "repariert", code: "000-4K7-6JT", nummer: 4711,
//   grund: "Zeichen 8 und 9 waren vertauscht" }
```

`status` ist `ok`, `repariert` oder `unklar`. Bei `unklar` bitte neu eingeben lassen.
Im Browser genügt `<script src="patzercode.js"></script>`. In Google Apps Script den Inhalt der Datei einfügen.
Zum Ausprobieren gibt es `index.html`.

## Was er repariert

| Fehler | Repariert |
|---|---|
| ein Zeichen falsch | immer |
| zwei Nachbarn vertauscht | immer |
| zwei Zeichen über eins hinweg vertauscht | immer |
| Doppelzeichen falsch (`77` statt `44`) | immer |
| „dreizehn“ und „dreißig“ verhört (`13`/`30` bis `19`/`90`) | immer |
| bis zu drei Zeichen unleserlich (`?`) | immer |
| ein Zeichen zu viel | über 99,9 %, sonst `unklar` |
| ein Zeichen vergessen | etwa 99,5 %, sonst `unklar` |

„Immer“ heißt: für jeden der gut eine Milliarde Codes, sofern es der einzige Fehler ist. `npm test` rechnet das nach und misst auch die beiden Quoten und die Zahlen unter „Grenzen“.

## Ortscode: ein Ort in neun Zeichen

Jeder Ort in Deutschland als Patzercode, zum Durchsagen am Telefon oder Aufschreiben: **[Seite öffnen](https://luki424.github.io/patzercode/ort/)**

```js
const ortscode = require("./ortscode.js");

ortscode.encode(52.5163, 13.3777);   // "NH3-T2B-SYX", Brandenburger Tor
ortscode.decode("NH3-T2B-SXY");
// { status: "repariert", code: "NH3-T2B-SYX", breite: 52.5163712, laenge: 13.3776779, ... }
```

- Ein Code steht für ein Feld, das 26,8 m hoch und je nach Breitengrad 18 bis 21,5 m breit ist.
- Die Seite bestimmt den Standort per GPS, zeigt fremde Codes mit Entfernung und Richtung und läuft nach dem ersten Laden ohne Internet.
- Einen reparierten Code zeigt sie erst nach der Bestätigung als Ort.
- Das Gebiet ist ein Rechteck (Breite 47,2 bis 55,1, Länge 5,8 bis 15,1) und reicht in die Nachbarländer hinein.
- Jeder Patzercode ist auch ein gültiger Ortscode. Schreib deshalb dazu, was gemeint ist.
- Nicht für Notrufe: Leitstellen kennen den Ortscode nicht. Dort Adresse oder Koordinaten nennen.

`npm test` prüft die Rechnung, `npm run test:seite` die Seite samt Offline-Betrieb in einem installierten Chrome.

## ESP32 und Arduino

In `src/` liegt dieselbe Rechnung in C++ ab C++11, ohne Heap und ohne weitere Bibliotheken.

Installieren: hier auf GitHub „Code“ und „Download ZIP“ wählen, dann in der Arduino IDE „Sketch“, „Bibliothek einbinden“, „.ZIP-Bibliothek hinzufügen“.

```cpp
#include <ortscode.h>

char code[12];
ortscode::encode(52.5163, 13.3777, code);             // "NH3-T2B-SYX"

ortscode::Ort o = ortscode::decode("NH3-T2B-SXY");
// o.status == patzer::Status::repariert, o.code, o.grund, o.breite(), o.laenge()
```

Nur Nummern ohne Orte: `patzercode.h` mit `patzer::encode` und `patzer::decode`. Das Beispiel „Ortscode“ probiert alles im seriellen Monitor aus.
`npm run test:cpp` vergleicht fast 200.000 Eingaben mit der JavaScript-Fassung und braucht g++ oder clang++. Übersetzt wird bei jeder Änderung auch für ESP32 und ESP32-C3.

## IBAN-Retter: findet den Tippfehler in deiner IBAN

Dasselbe Prinzip für eine Nummer, die jeder schon hat: **[Seite öffnen](https://luki424.github.io/patzercode/iban/)**. Bei einer falschen Ziffer bleibt in 84 % der Fälle genau eine Lösung übrig, mit zwei freiwilligen Patzerzeichen auf der Rechnung praktisch immer. Ganze Listen prüft die Seite auch auf einmal, zum Beispiel für den Verein. Alles läuft auf dem Gerät. Einzelheiten und Grenzen: [IBAN.md](IBAN.md).

## Physik-Veto: Kann das überhaupt stimmen?

Eine Powerbank mit 100.000 mAh, die nur ein Kilo wiegt? Mit handelsüblicher Technik nicht machbar. **[„Stimmt das?“ öffnen](https://luki424.github.io/patzercode/stimmt/)**: ein Feld für Angebote, IBANs, Befundcodes und Ortscodes. Der Befundcode packt die Rechnung in neun Zeichen zum Weitersagen. Regeln, Belege und Grenzen: [PHYSIK.md](PHYSIK.md).

## Grenzen

- **Die Korrektur immer zur Bestätigung anzeigen.** Zwei beliebige falsche Zeichen werden fast immer als `unklar` erkannt, aber in etwa 5 von 100.000 Fällen falsch repariert.
- Eine völlig zufällige Eingabe gilt in etwa 1 % der Fälle als reparierbar.
- Kein Passwort und kein Schutz vor Fälschung: Jeder kann gültige Codes erzeugen.
- Wo Fehler Menschen gefährden, braucht es eine zweite, unabhängige Kontrolle.
- Version 0.1: Das Format kann sich bis Version 1.0 noch ändern.

## Vorarbeiten

Fehlerkorrektur für Menschen-Codes ist nicht neu.

- [EZPWD Reed-Solomon](https://github.com/pjkundert/ezpwd-reed-solomon) mit RSKEY (Schlüssel) und EZCOD (Ortscodes) korrigiert falsche und bekannte fehlende Zeichen. Vertauschte oder vergessene Zeichen erwähnt die Dokumentation nicht.
- [Systematic [n, n-2] codes](https://ieeexplore.ieee.org/document/8613372/) korrigieren Einzelfehler und Nachbartausch mit zwei Prüfziffern.
- Das Alphabet folgt [Crockfords Base32](https://www.crockford.com/base32.html).

Der Beitrag hier ist die Kombination: alle oben genannten Fehlerarten in einem kurzen Code. Wer einen älteren Code mit denselben Eigenschaften kennt, bitte ein Issue öffnen.

## Entstehung und Lizenz

Entwickelt von Luki424 zusammen mit Claude (Anthropic). [MIT-Lizenz](LICENSE).

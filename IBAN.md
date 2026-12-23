# IBAN-Retter

**Findet den Tippfehler in einer deutschen IBAN.** Banken melden meist nur „IBAN ungültig“. Der IBAN-Retter sagt: „Stelle 15 und 16 waren vertauscht.“

```js
const ibanretter = require("./ibanretter.js");

ibanretter.pruefe("DE89 3704 0044 0523 0130 00");
// { status: "repariert", iban: "DE89 3704 0044 0532 0130 00", bank: "Commerzbank",
//   grund: "Stelle 15 und 16 waren vertauscht", stellen: [15, 16], hinweise: [], vorschlaege: [ … ] }
```

| `status` | Bedeutung |
|---|---|
| `ok` | kein Fehler gefunden. Ist `zweifel` dabei `true`, passen Bank, Konto oder Patzerzeichen trotzdem nicht |
| `repariert` | genau eine Lösung |
| `auswahl` | zwei bis fünf Lösungen, die wahrscheinlichste zuerst |
| `unklar` | keine brauchbare Lösung |

Unleserliche Ziffern werden als `?` eingegeben. Alles läuft auf dem Gerät, die Seite `iban/` sendet und speichert keine IBAN.

## Wie es geht

Der Reihe nach wird jeder übliche einzelne Fehler rückgängig gemacht. Übrig bleibt, was drei Kontrollen besteht. Anteil der Fälle mit genau einer Lösung bei einer falschen Ziffer:

| Kontrolle | genau eine Lösung |
|---|---|
| nur Prüfsumme der IBAN | 9 % |
| dazu die Liste echter Bankleitzahlen | 55 % |
| dazu die Prüfziffer der Kontonummer | 84 % |
| dazu zwei Patzerzeichen (siehe unten) | praktisch 100 % |

## Patzerzeichen: die Verbindung zum Patzercode

Zwei freiwillige Zeichen, die neben der IBAN auf der Rechnung stehen, für `DE89 3704 0044 0532 0130 00` zum Beispiel `AX`. Sie nutzen Alphabet und Rechenkörper des Patzercodes (GF(32), x^5+x^2+1).

```js
ibanretter.patzerzeichen("DE89 3704 0044 0532 0130 00");        // "AX"
ibanretter.pruefe("DE89 3704 0044 0523 0130 00", "AX");         // mit Patzerzeichen geprüft
```

- Wer sie nicht kennt, ignoriert sie. Die IBAN selbst bleibt unverändert.
- Auf der Rechnung gehören sie in eine **eigene Zeile**, damit niemand sie mit in das IBAN-Feld kopiert.
- Rechnung: Die 20 Ziffern nach `DE` heißen d0 bis d19, a ist das Element 2. Erstes Zeichen: Summe aller d_i · a^i. Zweites Zeichen: Summe aller d_i · a^(2i).

## Was er findet

Gemessen mit 6.000 ausgedachten Konten je Zeile, je ein Fehler, alle Banken gleich häufig (`node werkzeuge/iban-messen.mjs`):

| Fehler | genau eine Lösung | erster Vorschlag stimmt | mit Patzerzeichen eindeutig |
|---|---|---|---|
| eine Ziffer falsch | 84 % | 92 % | praktisch immer |
| Nachbarn vertauscht | 82 % | 99,6 % | praktisch immer |
| über eins hinweg vertauscht | 82 % | 82 % | praktisch immer |
| Doppelziffer falsch | 87 % | 87 % | praktisch immer |
| eine Ziffer fehlt | 90 % | 96 % | praktisch immer |
| eine Ziffer zu viel | 99 % | 99,6 % | praktisch immer |
| eine Ziffer unleserlich | 100 % | 100 % | praktisch immer |
| zwei Ziffern unleserlich | 94 % | 97 % | praktisch immer |

`npm test` misst das mit kleineren Mengen nach und schlägt an, wenn eine Quote deutlich absinkt.

## Grenzen

- **Jeden Vorschlag mit der Vorlage vergleichen, nie selbsttätig übernehmen.** Bei zwei falschen Ziffern zugleich kommt in etwa 7 von 100 Fällen genau ein, aber falscher Vorschlag (mit Patzerzeichen unter 1). Der Vergleich der markierten Stelle deckt das auf.
- Ob es das Konto gibt und wem es gehört, weiß nur die Bank. Seit Oktober 2025 [gleichen Banken Name und IBAN ab](https://www.verbraucherzentrale.de/wissen/geld-versicherungen/sparen-und-anlegen/neue-pflicht-banken-gleichen-name-und-iban-bei-ueberweisungen-ab-110143).
- Nur deutsche IBANs.
- Die Bankliste gilt immer nur ein Quartal. Danach mit `node werkzeuge/bankliste.mjs` erneuern.
- Die Reihenfolge der Vorschläge beruht auf angenommenen Fehlerhäufigkeiten.
- Kein Schutz vor Betrug: Patzerzeichen kann jeder ausrechnen.

## Vorarbeiten

- [php-iban](https://github.com/globalcitizen/php-iban) schlägt bei ähnlich aussehenden Zeichen eine Korrektur vor und prüft sie nur mit der Prüfsumme.
- [IBAN Validator auf Apify](https://apify.com/lwsdjfls/iban-validator-enricher) schlägt bei Zahlendrehern und Verwechslungen wie O und 0 etwas vor, bei fehlenden Ziffern laut Beschreibung nicht.
- [Recovery API von iban.com](https://www.iban.com/iban-recovery-api) ergänzt bis zu zwei als unbekannt markierte Zeichen.

Neu ist hier die Kombination: alle üblichen Fehlerarten, dazu Bankliste, Kontoprüfziffer und Patzerzeichen.

## Quellen und fremde Lizenzen

Bankliste: Quelle: Deutsche Bundesbank. Kontoprüfung: übertragen aus schwifty (MIT). Einzelheiten in [LIZENZEN-FREMD.md](LIZENZEN-FREMD.md).

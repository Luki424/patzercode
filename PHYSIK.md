# Physik-Veto, Befundcode und „Stimmt das?“

**Rechnet nach, ob Produktangaben überhaupt möglich sind.**

```js
const physikveto = require("./physikveto.js");

physikveto.pruefe("Powerbank 100.000 mAh, Gewicht 1000 g");
// { status: "unmöglich", saetze: ["100.000 mAh in 1 kg wären 370 Wh je Kilo. …"], … }
```

| `status` | Bedeutung |
|---|---|
| `offen` | Eine Angabe fehlt. Der Satz sagt, welche, und was gelten müsste („muss mindestens 2,5 kg wiegen“) |
| `möglich` | Die Rechnung geht auf. Das heißt **nicht**, dass die Angabe stimmt |
| `zweifel` | Die Angaben widersprechen sich oder sind sehr unwahrscheinlich |
| `unmöglich` | Mit handelsüblicher Technik nicht machbar |

Die Seite `stimmt/` hat ein einziges Feld für alles: Angebote, IBANs, Befundcodes und Ortscodes. Sie sendet und speichert nichts.

## Die Regeln

Die Grenzen liegen absichtlich über dem besten Serienprodukt. Bei mehreren Zahlen im Text zählt die günstigste.

| Regel | Grenze | Beleg |
|---|---|---|
| Licht je Watt, Naturgesetz | 683 lm/W | [Murphy, UC San Diego](https://tmurphy.physics.ucsd.edu/papers/lumens-per-watt.pdf) |
| Licht je Watt, weiße LED | 250 lm/W | beste Lampen [über 200](https://en.wikipedia.org/wiki/LED_lamp) |
| Lithium-Akku je Kilo | 300 Wh/kg, ab 280 fragwürdig | gute Zellen [250 bis 300](https://www.febatt.com/21700-battery-guide/), leichteste gefundene Powerbank 273 ([39 Wh in 143 g](https://www.notebookcheck.com/143-Gramm-Nitecores-neue-10-000mAh-Powerbank-bietet-30-Prozent-mehr-Kapazitaet-als-andere-10-000er.1219033.0.html), Herstellerangabe) |
| LiFePO4-Akku je Kilo | 210 Wh/kg, ab 185 fragwürdig | beste Zelle [laut Hersteller 205](https://en.wikipedia.org/wiki/Lithium_iron_phosphate_battery) |
| Blei-Akku je Kilo | 55 Wh/kg, ab 45 fragwürdig | AGM [30 bis 45](https://batterycalculators.com/learn/battery-energy-density-chart/) |
| Solarmodul je m² | 260 W | bestes Serienmodul [25,6 %](https://www.cleanenergyreviews.info/blog/most-efficient-solar-panels) |
| Akku kann höchstens abgeben | 15 W je Wh | eigene, großzügige Annahme |
| mAh und Wh passen zusammen | mindestens 3 V | Zellspannung |

`mAh` ohne weitere Angabe rechnet mit 3,7 V, bei LiFePO4 mit 3,2 V. Für NiMH-, Alkali- und andere Einwegzellen gibt es keine Regel, sie bekommen `offen`.

## Getestet

- 31 echte Geräte, darunter 3 besonders leichte Powerbanks, 17 Powerbanks aus einem [Test der Stiftung Warentest](https://www.testberichte.de/handy-zubehoere/3504/powerbanks/testberichte/aktueller-testbericht.html), 5 LiFePO4- und 2 AGM-Produkte: kein Fehlalarm.
- 8 fragwürdige Angebote, gezielt ausgesucht: 5 unmöglich, 2 fragwürdig, 1 ohne Gewicht nicht prüfbar.
- 19 schwierige Texte, zum Beispiel Ladeleistung neben Lumen, mehrere Varianten, Rabatt neben Prozentangaben, NiMH- und Einwegzellen.

Die Fälle stehen in `testdaten/angebote.json`. Das ist eine kleine, ausgesuchte Menge und keine Trefferquote für den ganzen Markt.

## Befundcode

Eine Rechnung als Patzercode, zum Durchsagen und Abtippen. Die Zahlen stecken im Code, es gibt keine Datenbank.

```js
befundcode.aus("Powerbank 100.000 mAh, Gewicht 1000 g");   // "5K6-Y8C-6YN"
befundcode.lies("5K6-8YC-6YN");
// { status: "repariert", code: "5K6-Y8C-6YN", grund: "Zeichen 4 und 5 waren vertauscht",
//   text: "Powerbank oder Akku, 100.000 mAh, 1000 g", befund: { status: "unmöglich", … } }
```

- Nummer = (Art · 7200 + a) · 7200 + b, danach wie jeder Patzercode.
- a und b haben drei gültige Ziffern: (Exponent 0 bis 7) · 900 + Mantisse (100 bis 999) − 100, Wert = Mantisse · 10^(Exponent − 2). Der Bereich reicht von 1 bis 99.900.000.

| Art | a | b | Art | a | b |
|---|---|---|---|---|---|
| 0 | Lumen | Watt | 5 | Watt | Fläche in cm² (Solar) |
| 1 | Lumen | mAh | 6 | Wh | Gramm (LiFePO4) |
| 2 | Lumen | Wh | 7 | Wh | Gramm (Blei) |
| 3 | mAh | Gramm | 8 | mAh | Wh |
| 4 | Wh | Gramm | 9 | Watt | Watt aus Fläche und Wirkungsgrad (Solar) |

## Grenzen

- **Kleine Lügen rutschen durch.** Ein Solarpanel mit 80 Watt lieferte in einem [Test](https://www.tueftler-und-heimwerker.de/faltbare-solarpanel-vergleich-test/) nur 51 Watt, möglich wären 80 aber.
- **Der Befundcode ist kein Beweis.** Er zeigt die Rechnung, nicht, was im Angebot stand. Jeder kann ihn erzeugen.
- **Jeder Befundcode ist auch ein gültiger Ortscode.** Deshalb „Befund“ oder „Ort“ davorschreiben.
- Der Text wird mit festen Suchmustern gelesen. Bilder, andere Schreibweisen und andere Produktarten versteht das Physik-Veto nicht.
- **Spezialzellen sind nicht berücksichtigt.** Für die Luftfahrt gibt es Lithium-Zellen mit [450 Wh/kg](https://ir.amprius.com/news-events/press-releases/detail/7/amprius-technologies-ships-first-commercially-available-450-whkg-1150-whl-batteries). Sie bekämen zu Unrecht „unmöglich“.
- Für neue Akkutypen (zum Beispiel LMFP oder Feststoff) müssen die Grenzen angepasst werden.
- Version 0.1: Bis Version 1.0 kann sich das Format noch ändern.

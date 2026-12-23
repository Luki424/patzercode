# Format des Patzercodes, Version 0.1

## Alphabet
`0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Der Wert eines Zeichens ist seine Position, von 0 bis 31.
Beim Einlesen gilt: Groß- und Kleinschreibung egal, `O` wird `0`, `I` und `L` werden `1`, `U` wird `V`. Leerzeichen, `-`, `–`, `_`, `.` und `/` werden entfernt. Jedes andere Zeichen gilt als unleserlich, genau wie `?`.

## Aufbau
Neun Werte `v1` bis `v9`: sechs Nutzzeichen, dann drei Prüfzeichen. Ausgabe als `XXX-XXX-XXX`.
Die Nummer von 0 bis 32^6 − 1 steht in den Nutzzeichen zur Basis 32, höchste Stelle zuerst.

## Rechenregeln
Gerechnet wird im Körper GF(32) mit dem Polynom x^5 + x^2 + 1. Addition ist XOR.

Jede Stelle hat drei Gewichte:

| Stelle | Gewichte |
|---|---|
| 1 | 30, 1, 16 |
| 2 | 1, 3, 15 |
| 3 | 22, 11, 6 |
| 4 | 2, 30, 19 |
| 5 | 16, 25, 24 |
| 6 | 19, 24, 15 |
| 7 | 1, 0, 0 |
| 8 | 0, 1, 0 |
| 9 | 0, 0, 1 |

Ein Code ist gültig, wenn für jede der drei Spalten die Summe aus Wert mal Gewicht null ergibt.

## Reparatur
Die drei Summen bilden das Fehlermuster. Die Gewichte sind so gewählt, dass jeder dieser Fehler ein eigenes Muster hat:

- ein falsches Zeichen
- Vertauschen von Stelle i und i+1, oder ein falsches Doppelzeichen dort
- Vertauschen von Stelle i und i+2
- `1a` und `a0` verwechselt, für a von 3 bis 9

Weil der Code linear ist, hängt das Muster nur vom Fehler ab und nicht vom Code. Deshalb gilt die Eindeutigkeit für alle Nummern.
Bei 8 oder 10 Zeichen wird jede mögliche Stelle ergänzt oder entfernt. Bis zu drei `?` werden durch die gültige Belegung ersetzt.
Gibt es keine oder mehrere Lösungen, lautet das Ergebnis `unklar`.

## Prüfwerte

| Nummer | Code |
|---|---|
| 4711 | `000-4K7-6JT` |
| 123456789 | `3NQ-K8N-75Y` |
| 987654321 | `XDW-T5H-874` |

# Format des Ortscodes, Version 0.1

Ein Ortscode ist ein Patzercode, dessen Nummer ein Feld auf der Karte bezeichnet. Koordinaten sind WGS 84 in Grad.

## Vom Ort zur Nummer
Gerechnet wird in ganzen Zahlen, damit jede Umsetzung dieselben Codes liefert. In C++ braucht das Produkt 64 Bit.

1. `b = runden(Breite × 10^7) − 472000000`, gültig von 0 bis 78999999
2. `l = runden(Länge × 10^7) − 58000000`, gültig von 0 bis 92999999
3. `zeile = abrunden(b × 32768 / 79000000)`
4. `spalte = abrunden(l × 32768 / 93000000)`
5. `Nummer = zeile × 32768 + spalte`

Zeile und Spalte haben je 15 Bit, also genau drei Zeichen: Gruppe 1 ist die Breite, Gruppe 2 die Länge, Gruppe 3 die Prüfung. Orte außerhalb des Gebiets werden abgelehnt.

## Von der Nummer zum Ort
Angegeben wird die Mitte des Feldes, gerundet auf 10^-7 Grad:

- `Breite = (472000000 + (zeile + 0,5) × 79000000 / 32768) / 10^7`
- `Länge = (58000000 + (spalte + 0,5) × 93000000 / 32768) / 10^7`

## Prüfwerte

| Ort | Breite, Länge | Nummer | Code | Feldmitte |
|---|---|---|---|---|
| Brandenburger Tor | 52.5163, 13.3777 | 722593867 | `NH3-T2B-SYX` | 52.5163712, 13.3776779 |
| Kölner Dom | 50.9413, 6.9583 | 508497905 | `F4Y-3ZH-CKD` | 50.9413376, 6.9583847 |
| Zugspitze | 47.4211, 10.9853 | 30066526 | `0WN-HTY-GZP` | 47.4211990, 10.9854141 |
| Südwestecke | 47.2, 5.8 | 0 | `000-000-000` | 47.2001205, 5.8001419 |
| Nordostecke | 55.0999999, 15.0999999 | 1073741823 | `ZZZ-ZZZ-3E9` | 55.0998795, 15.0998581 |

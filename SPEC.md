# Format des Patzercodes, Version 0.1

## Alphabet
`0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Der Wert eines Zeichens ist seine Position, von 0 bis 31.
Beim Einlesen gilt: Groß- und Kleinschreibung egal, `O` wird `0`, `I` und `L` werden `1`, `U` wird `V`. Leerzeichen, `-`, `_`, `.` und `/` werden entfernt.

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

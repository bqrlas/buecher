# Bücher

Kleine App für den Homescreen: ein Wort oder eine Frage eintippen und sehen, auf welcher Seite im Buch es steht.
Gesucht wird nur in den Inhaltsverzeichnissen, die App gibt keine Antworten. Sie läuft auch ohne Internet.

- `daten.js`: Inhaltsverzeichnisse (Titel und Seitenzahlen)
- `app.js`: Suche und Anzeige
- `stil.css`: Aussehen
- `sw.js`: Offline-Speicher. Nach jeder Änderung die Nummer hinter `buecher-` ändern, dann holt sich das Handy die neue Version von selbst.

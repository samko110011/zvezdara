# Zvezdara

Ein Browserspiel für Kinder von 6 bis 12 Jahren: Tiere verstehen, Tiere lieb haben und logisch denken.

Kinder beantworten Fragen mit fünf Antwortmöglichkeiten. Jede richtige Antwort zündet einen Stern an, zehn Sterne ergeben ein Tier-Sternbild.

## Spielregeln

- Eine Runde hat 10 Fragen: 3 Logik, 2 „Was passt nicht?“, 3 Tiere verstehen, 2 Tierwissen.
- Richtig beim ersten Versuch: 5 Punkte. Beim zweiten: 2 Punkte.
- Fehlende Sterne lassen sich am Ende noch anzünden.
- Drei Stufen: 6–7, 8–9 und 10–12 Jahre.
- Der Lautsprecher liest Frage und Antworten vor, wenn das Gerät eine Sprachausgabe hat.

## Starten

`index.html` im Browser öffnen. Es muss nichts installiert werden.

## Online stellen mit GitHub Pages

1. Alle Dateien in ein öffentliches Repository hochladen, `index.html` liegt ganz oben.
2. **Settings → Pages** öffnen.
3. Unter **Branch** `main` und `/ (root)` wählen und speichern.
4. Nach kurzer Zeit läuft das Spiel unter `https://DEIN-NAME.github.io/zvezdara/`.

## Eigene Fragen

Alle Fragen stehen in `js/fragen.js`, sortiert nach Stufe. Eine neue Zeile genügt:

```js
['🐱', 'Frage?', 'Richtige Antwort', ['Falsch 1', 'Falsch 2', 'Falsch 3', 'Falsch 4'], 'Erklärung'],
```

Bei „Was passt nicht?“ steht das unpassende Ding immer an letzter Stelle. Das Spiel mischt selbst.

## Datenschutz

Keine Anmeldung, keine Werbung, kein Tracking. Das Spiel lädt nichts von fremden Servern. Gesammelte Sternbilder speichert nur der eigene Browser.

## Schriften

Andika und Grandstander, beide unter der SIL Open Font License (Texte im Ordner `fonts`).

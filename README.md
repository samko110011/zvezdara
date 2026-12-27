# Zvezdara

Ein Browserspiel für Kinder von 6 bis 12 Jahren: Tiere verstehen, Tiere lieb haben und logisch denken.

Kinder beantworten Fragen mit fünf Antwortmöglichkeiten. Jede richtige Antwort zündet einen Stern an, zehn Sterne ergeben ein Tier-Sternbild.

## Spielregeln

- Eine Runde: 5 Tierfragen, dann die Schulpause mit 8 Fragen, dann noch 5 Tierfragen.
- Die letzten zwei Tierfragen sind Kniffelfragen aus der nächsthöheren Stufe.
- Richtig beim ersten Versuch: 5 Punkte, bei Kniffelfragen 10. Beim zweiten Versuch: 2 Punkte. Höchstens 100 Punkte.
- Fehlende Sterne lassen sich am Ende noch anzünden. Es gibt 12 Sternbilder zu sammeln.
- Drei Stufen: 6–7, 8–9 und 10–12 Jahre. In der Stufe 6–7 darf man die Schulpause auslassen.
- Eine angefangene Runde kann man später weiterspielen.
- Der Lautsprecher liest Frage und Antworten vor, wenn das Gerät eine Sprachausgabe hat.

## Schulpause

Fragen aus Deutsch, Mathe, HSU, Englisch, Musik und Kunst, angelehnt an den LehrplanPLUS Grundschule Bayern. Der Lehrplan gilt für die Klassen 3 und 4 gemeinsam. Die Matheaufgaben bleiben im Zahlenraum der 3. Klasse und bekommen immer neue Zahlen. Jedes Fach lässt sich auf der Startseite auch einzeln üben. Was beim ersten Versuch falsch war, kommt später wieder.

## Starten

`index.html` im Browser öffnen. Es muss nichts installiert werden.

## Online stellen mit GitHub Pages

1. Alle Dateien in ein öffentliches Repository hochladen, `index.html` liegt ganz oben.
2. **Settings → Pages** öffnen.
3. Unter **Branch** `main` und `/ (root)` wählen und speichern.
4. Nach kurzer Zeit läuft das Spiel unter `https://DEIN-NAME.github.io/zvezdara/`.

## Eigene Fragen

Die Tierfragen stehen in `js/fragen.js` und `js/fragen-extra.js`, die Schulfragen in `js/schule.js`. Eine neue Zeile genügt:

```js
['🐱', 'Frage?', 'Richtige Antwort', ['Falsch 1', 'Falsch 2', 'Falsch 3', 'Falsch 4'], 'Erklärung'],
```

Bei „Was passt nicht?“ steht das unpassende Ding immer an letzter Stelle. Das Spiel mischt selbst.

## Datenschutz

Keine Anmeldung, keine Werbung, kein Tracking. Das Spiel lädt nichts von fremden Servern. Sternbilder, die laufende Runde und die Übungsfragen speichert nur der eigene Browser.

## Schriften

Andika und Grandstander, beide unter der SIL Open Font License (Texte im Ordner `fonts`).

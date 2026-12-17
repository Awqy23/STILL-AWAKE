# STILL AWAKE

Ein kurzer, spielbarer 3D-Horrorprototyp auf Deutsch. Elias verbringt den Abend vor seinem zehnten Geburtstag bei seinen Großeltern. Der Handy-Akku ist fast leer. In der Küche neben der Abstellkammer ist noch eine Steckdose frei.

## Spielen

Das gesamte Projekt als ZIP herunterladen, entpacken und **index.html** in einem aktuellen Browser mit WebGL öffnen. Alle Dateien im gleichen Ordner lassen. Kein Konto, Server oder zusätzlicher Download erforderlich. Auf dem Handy im Querformat spielen.

Die Geschichte enthält Schreckmomente und kurz flackerndes Licht. Das Flackern lässt sich vor dem Start unter **Einstellungen** ausschalten.

| Aktion | Tastatur und Maus | Touch |
| --- | --- | --- |
| Gehen | WASD | Linker Stick |
| Rennen | Umschalt halten | Stick bis zum Rand ziehen |
| Blick | Maus frei bewegen | Rechts wischen |
| Benutzen | E | E |
| Springen im Handyspiel | Leertaste oder E | E |
| Taschenlampe | F | Licht |
| Pause | Esc oder P | Ⅱ |
| Vollbild | V oder Menü | Menü, sofern unterstützt |

Bei der Auswahl von **Spiel starten** oder **Fortsetzen** versucht das Spiel, den Mauszeiger einzufangen. Nach erfolgreicher Bindung bleibt die Maus im Spiel. Esc gibt sie wieder frei. Die Kamera folgt direkt der Mausbewegung. Die Position auf dem Bildschirm hat keinen Einfluss auf das Drehtempo. Blockiert die Vorschau die Bindung, reicht die Bewegung bis zum Fensterrand. Für endlose Drehungen die Datei direkt in Chrome oder Edge öffnen und „Spiel starten“ wählen. M versucht die feste Bindung erneut. Nur bei aktiver Bindung kann der Browser die Maus im Fenster halten. Für Vollbild die Datei direkt im Browser öffnen.

## Stand 0.3.2

Über **Kapitel testen** kannst du direkt einsteigen. Auf dem Band ist kurz eine zweite Stimme zu hören. Drück E, während sie spricht. Was du Oma anschließend erzählst, ändert das Telefonat. Unter Einstellungen kannst du den Dialogton abschalten. Geräte ohne WebGL verwenden eine vereinfachte 3D-Darstellung.



Die Autofahrt endet am Gartenzaun. Hilf Opa, bring die Einkäufe rein und sieh dir das Familienvideo an. Nach dem Abendessen führt das Ladekabel in die Küche. Ab dann solltest du genau hinhören. Die Aufnahmen vom Geburtstag verändern sich.

Das Spiel hat ein Handy-Minispiel, ein wechselndes Bilderrätsel, eine Verfolgung mit Verstecken und einem Ablenkungsmanöver, eine Flucht über die Straße und drei Enden. Nach dem Scheitern kannst du ab Mitternacht wiederholen. Keine dauerhaften Spielstände. Die Dialoge erscheinen als Text.

## Aufbau

- `house.js` erzeugt die Räume, Muster, Möbel, Beleuchtung und Kollisionsgrenzen.
- `software.js` zeichnet die Szene ohne WebGL mit reduzierter Beleuchtung.
- `echo.js` steuert Dialoge, Stimmen, Kapitel und Mausbindung.
- `cast.js` enthält Low-Poly-Figuren, Gesichtstexturen und Animationen.
- `yard.js` enthält Anfahrt, Außenbereich und die Aufgaben des Abends.
- `rewind.js` steuert das Bilderrätsel.
- `game.js` enthält die Geschichte, Interaktion, Bewegung, Wegfindung, Bedienung und Menüs.
- `sound.js` erzeugt die Geräusche und eine eigene Spieluhrmelodie per Web Audio. Das eingebettete Flüstern wurde aus einer synthetisch gesprochenen Silbenfolge mit Flite (SLT) gefiltert. Das Schrittgeräusch basiert auf `step.ogg` aus `@netforge/asset-library-files` 0.2.0 (Kenney Sound Packs, CC0 1.0).
- `three.min.js` ist Three.js r160. Lizenz in `THREE-LICENSE.txt`.

Eine eigenständige Offline-Datei kann mit `python3 build.py` erstellt werden. Dafür reichen Python 3 und die mitgelieferten Dateien.

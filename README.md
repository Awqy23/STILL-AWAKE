# STILL AWAKE

Ein kurzer, spielbarer 3D-Horrorprototyp auf Deutsch. Elias verbringt den Abend vor seinem zehnten Geburtstag bei seinen Großeltern. Der Handy-Akku ist fast leer. In der Küche neben der Abstellkammer ist noch eine Steckdose frei.

## Spielen

Das gesamte Projekt als ZIP herunterladen, entpacken und **index.html** in einem aktuellen Browser mit WebGL öffnen. Alle Dateien im gleichen Ordner lassen. Kein Konto, Server oder zusätzlicher Download erforderlich. Auf dem Handy im Querformat spielen.

Die Geschichte enthält Schreckmomente und kurz flackerndes Licht. Das Flackern lässt sich vor dem Start unter **Einstellungen** ausschalten.

| Aktion | Tastatur und Maus | Touch |
| --- | --- | --- |
| Gehen | WASD | Linker Stick |
| Rennen | Umschalt halten | Stick bis zum Rand ziehen |
| Blick | Maus, Ziehen oder Pfeiltasten | Rechts wischen |
| Benutzen | E | E |
| Springen im Handyspiel | Leertaste oder E | E |
| Taschenlampe | F | Licht |
| Pause | Esc oder P | Ⅱ |

## Stand 0.1

Ein zusammenhängender Abend mit Aufgaben, Handy-Minispiel, Begegnung, Verfolgung, Wiedereinstieg ab Mitternacht und drei kurzen Enden. Dialoge sind untertitelt. Keine dauerhaften Spielstände. Der Hauptschauplatz ist das Haus. Außenbereiche sind Kulisse.

## Aufbau

- `house.js` erzeugt die Räume, Muster, Figuren, Möbel, Beleuchtung und Kollisionsgrenzen.
- `game.js` enthält die Geschichte, Interaktion, Bewegung, Wegfindung, Bedienung und Menüs.
- `sound.js` erzeugt die Geräusche und eine eigene Spieluhrmelodie per Web Audio. Das eingebettete Flüstern wurde aus einer synthetisch gesprochenen Silbenfolge mit Flite (SLT) gefiltert.
- `three.min.js` ist Three.js r160. Lizenz in `THREE-LICENSE.txt`.

Eine eigenständige Offline-Datei kann mit `python3 build.py` erstellt werden. Dafür reichen Python 3 und die mitgelieferten Dateien.

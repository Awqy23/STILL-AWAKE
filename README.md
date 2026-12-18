# STILL AWAKE – 0.4.0

Ein eigenständiges Retro-Horrorspiel über einen Abend bei den Großeltern, inspiriert von einer persönlichen Erinnerung. Die Spielgeschichte und Namen sind fiktionalisiert.

## Spielen

Die eigenständige HTML-Datei öffnen oder dieses Repository entpacken und `index.html` direkt in Chrome oder Edge öffnen. Ein Desktopbrowser mit echter Mausbindung (Pointer Lock) ermöglicht endlose Drehungen. Eingebettete Vorschauen können diese Berechtigung verweigern. Wähle in diesem Fall „In eigenem Browserfenster spielen“. Wenn der Host auch neue Fenster blockiert, öffne das Spiel über die direkte URL oder lokale HTML-Datei.

Das Spiel wartet auf die bestätigte Mausbindung und pausiert beim Freigeben. Dadurch kann der Spieler nicht versehentlich mit einer ungebundenen Maus am Fensterrand hängen bleiben. Esc gibt die Maus frei. Auf Geräten mit Touch folgt die Kamera dem Wischen.

| Aktion | Steuerung |
| --- | --- |
| Gehen | WASD |
| Rennen | Umschalt |
| Umsehen | Maus |
| Interagieren | E |
| Taschenlampe | F |
| Handyspiel | Leertaste |
| Pause | Esc oder P |
| Vollbild | V oder Menü |

## Spielinhalt

Ein Familienvideo, ein unerklärlicher Stromausfall, die verschlossene Kammer, die Begegnung in der Küche und die Flucht zum Nachbarn bilden einen zusammenhängenden Handlungsbogen. Hinweise und Dialoge ändern sich abhängig von Entscheidungen. Es gibt drei Enden und eine Kapitelauswahl. Unter Einstellungen lassen sich Empfindlichkeit, Helligkeit, Ton und das Flackern anpassen.

## Dateien

- `house.js`, `yard.js`: Haus, Außenbereich und Tagesablauf.
- `cast.js`: eigene Low-Poly-Figuren und Animationen.
- `echo.js`: Dialoge, Stimmen, Mausbindung.
- `night.js`, `game.js`: Nachtszenen, Hinweise, Spielzustände und Verfolgung.
- `sound.js`: synthetische Klänge und eingebettete Audioeffekte. Die Schrittaufnahme stammt aus `@netforge/asset-library-files` (Kenney Sound Packs, CC0).
- `three.min.js`: Three.js r160, MIT. Siehe THREE-LICENSE.txt.
- `software.js`: vereinfachte CPU-Darstellung, falls WebGL nicht verfügbar ist.

Die eigenständige HTML-Datei lässt sich mit `python3 build.py` erzeugen.

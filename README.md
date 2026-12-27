# Atlas und Kairos

**[Atlas für Windows laden](https://goldgameryt.github.io/aether)**

Atlas ist ein Launcher für Minecraft: Java Edition. Er richtet das Spiel mit dem passenden Java und deinen Mods ein und hält sich und den
Client Kairos selbst aktuell.

Hier liegen nur die fertigen Fassungen. Was an freien Bausteinen darin steckt, steht in [lizenzen.txt](seite/lizenzen.txt).

Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.

## In English

**[Download Atlas for Windows](https://goldgameryt.github.io/aether)**

Aether Atlas, or Atlas for short, is a free launcher for Minecraft: Java Edition. It sets up the game with the right Java and your mods, and
keeps itself and the client Kairos up to date. You need an account that owns Minecraft: Java Edition. How the sign-in works and what happens
with your data: [About Aether Atlas](https://goldgameryt.github.io/aether/about).

Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.

## Eine neue Fassung hochladen

1. Rechts auf **Releases**, dann **Draft a new release**.
2. Unter **Choose a tag** einen neuen Namen eintippen, zum Beispiel `kairos-3.2.0`.
3. Die Datei ins Feld ziehen:
   - Kairos: das Jar, zum Beispiel `kairos-mc26.3-3.2.0.jar`. Im Namen muss die Version des Spiels stehen.
   - Atlas: `Atlas_0.6.0_x64-setup.exe` **und** `Atlas_0.6.0_x64-setup.exe.sig`.
4. Nur für Tester? Dann **Set as a pre-release** ankreuzen. Das bekommt nur, wer in Atlas die Beta-Versionen eingeschaltet hat.
5. **Publish release**. Nach etwa zwei Minuten bekommen es alle: Kairos vor dem nächsten Spielen. Atlas lädt sich beim nächsten Start neu und
   ist ab dem Start danach die neue Fassung.

Nimm nie dieselbe Nummer zweimal, auch nicht nach dem Löschen.

Aus einer Beta wird die Fassung für alle, wenn du den Haken bei **Set as a pre-release** wieder wegnimmst. Steht „beta“ in der Nummer selbst,
wie bei `3.2.0-beta.1`, bleibt sie eine Beta, und für alle braucht es eine neue Fassung `3.2.0`.
Ist etwas kaputt: das Release löschen. Kairos geht dann auf die Fassung davor zurück. Bei Atlas hilft nur eine neue Fassung mit höherer Nummer.

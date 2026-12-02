---
name: stream-clipper
description: Schneidet aus Livestreams oder fertigen Stream-Aufzeichnungen (VODs von Twitch, YouTube, Kick) automatisch virale Momente heraus und rendert hochkant Clips (9:16, Facecam oben, Gameplay unten, Untertitel, Hook-Text) samt Caption und Hashtags. Verwenden, wenn der Nutzer einen Stream-Link schickt und Clips, Highlights, Shorts, Reels oder TikToks daraus will, von „Stream clippen“, „Clipping-Kampagne“, „virale Momente finden“, „VOD clippen“ oder „Live-Clipper“ spricht.
---

# Stream Clipper

Macht aus einem Stream-Link fertige, hochkant Clips. Zwei Modi, ein gemeinsamer Kern:

- **Modus A – VOD** (Stream ist vorbei): ganze Aufzeichnung analysieren, viele Clips auf einmal.
- **Modus B – Live** (Stream läuft): fortlaufend in 1-Minuten-Stücken aufnehmen, rollierendes Fenster von 15 Minuten, Clips so schnell wie möglich ausgeben (frische Clips holen mehr Views).

Der Kern ist in beiden Modi gleich: **Transkript + Lautstärke-Spitzen + Chat-Tempo → Score 0–10 → Clip rendern**.

## Vor dem Start

1. **Rechte klären.** Nur Streams clippen, für die der Nutzer die Erlaubnis hat (eigener Stream, offizielle Clipping-Kampagne des Streamers, Plattform-Regeln). Wenn unklar: nachfragen.
2. **Werkzeuge prüfen** und fehlende installieren lassen (vorher kurz sagen, was installiert wird):
   - `yt-dlp` (Download von VOD/Live, auch Twitch & Kick)
   - `ffmpeg` (Audio-Extraktion, Lautstärke-Analyse, Schnitt, Rendering)
   - `chat-downloader` (Python, Chat-Replay von Twitch/YouTube)
   - `openai-whisper` oder `faster-whisper` (Transkription mit Zeitstempeln)
   - `opencv-python`, `Pillow` (Facecam erkennen, Hook-Text rendern)
3. Arbeitsordner anlegen: `clips/<streamer>_<datum>/` mit Unterordnern `raw/`, `analysis/`, `out/`.

## Schritt 1 – Link prüfen: Live oder VOD?

```bash
yt-dlp --print "%(is_live)s|%(live_status)s|%(duration)s|%(title)s" "<URL>"
```

`is_live == True` → **Modus B**, sonst **Modus A**.

## Schritt 2 – Audio holen (nicht das Video)

Für die Analyse reicht Audio, das ist viel schneller.

- **VOD:** `yt-dlp -f bestaudio -x --audio-format wav -o "raw/audio.%(ext)s" "<URL>"`
- **Live:** in 1-Minuten-Stücken aufnehmen, nur die letzten 15 behalten:
  ```bash
  ffmpeg -i "$(yt-dlp -g -f bestaudio <URL>)" -f segment -segment_time 60 -reset_timestamps 1 -c:a pcm_s16le raw/live_%05d.wav
  ```
  Stücke älter als 15 Minuten löschen, sobald sie analysiert sind.

## Schritt 3 – Transkribieren

Ganzes Audio (bzw. jedes neue Live-Stück) mit Whisper inkl. Wort-/Segment-Zeitstempeln transkribieren → `analysis/transcript.json`. Modell an Hardware anpassen (`small` auf CPU, `medium`/`large` auf GPU).

## Schritt 4 – Zwei Signale messen

**a) Laute Sekunden (Lautstärke-Spitzen)**
Lautheit pro Sekunde messen (z. B. `ffmpeg -af ebur128` oder RMS per Python) und mit dem Median des Streams vergleichen. Markieren, wo es deutlich lauter ist (Richtwert: **≥ +10 dB** über Median). Laut = der Streamer schreit, lacht, reagiert → Hinweis auf einen Moment.

**b) Chat-Tempo**
Chat-Replay laden (`chat_downloader <URL> --output analysis/chat.json`), Nachrichten pro **10-Sekunden-Fenster** zählen und durch den Durchschnitt des ganzen Streams teilen. Richtwert: **≥ 3x** normal = Chat explodiert.
Kein Chat verfügbar → nur mit Lautstärke + Transkript arbeiten und das dem Nutzer sagen.

## Schritt 5 – Kandidaten finden

Zeitpunkte, an denen **beide Signale** innerhalb von ±15 s zusammenfallen, sind starke Kandidaten; nur ein Signal = schwächer. Benachbarte Treffer zu einem Moment zusammenfassen.

## Schritt 6 – Bewerten (0–10)

Für jeden Kandidaten das Transkript rund um den Zeitpunkt lesen (ca. 60 s davor, 30 s danach) und **einen Score 0–10 plus eine Begründung in einer Zeile** vergeben. Keine Teilscores.

| Score | Bedeutung |
|------|-----------|
| 9–10 | Jeder, der scrollt, bleibt hängen und teilt. Sofortige Pointe, kein Kontext nötig. |
| 7–8.9 | Sehr wahrscheinlich viral, kurzer Kontext reicht. → **clippen** |
| 5–6.9 | Nur clippen, wenn wenig Besseres da ist. |
| 0–4.9 | Nicht clippen. |

Schwelle: **ab 7 (bzw. 7.5) wird geclippt.** Beispiel für eine Zeile:
`1:42:10 · +14 dB · Chat 5.2x · „No way, is that Vice City?!“ · 8.5 · Echte Überraschung, sofort verständlich`

Ergebnisse als Tabelle in `analysis/moments.md` speichern (Zeit, Lautheit, Chat-Faktor, Zitat, Score, Begründung).

## Schritt 7 – Clip rendern

Für jeden Moment ≥ Schwelle (oder die Top N, die der Nutzer will):

1. **Ausschnitt laden**, nur das nötige Stück Video:
   `yt-dlp --download-sections "*<start>-<ende>" -f "bv*+ba/b" -o raw/m<nr>.mp4 "<URL>"`
   Länge 20–60 s; mit dem Aufbau beginnen, mit der Pointe enden, nicht danach weiterlaufen lassen.
2. **Facecam finden** mit OpenCV (Gesichtserkennung über mehrere Frames, stabilste Box nehmen). Wenn unsicher: ein Standbild zeigen und den Nutzer die Ecke bestätigen lassen.
3. **Layout 1080×1920:** Facecam oben (ca. 40 %), Gameplay unten (ca. 60 %), per ffmpeg `crop`/`scale`/`vstack`.
4. **Untertitel** aus dem Whisper-Transkript des Ausschnitts einbrennen (groß, gut lesbar, mittig zwischen den Hälften).
5. **Hook-Text** in den ersten 2–3 Sekunden oben einblenden (kurz, neugierig machend, max. ~8 Wörter), gerendert mit Pillow oder ffmpeg `drawtext`.
6. Ausgabe nach `out/clip_<nr>_<score>.mp4`.

## Schritt 8 – Caption & Hashtags

Pro Clip eine `out/clip_<nr>.txt` mit: Titel/Caption (1–2 Zeilen), 5–10 passende Hashtags, Original-Zeitstempel, Score und Begründung. Credit an den Streamer, falls die Kampagne das verlangt.

## Schritt 9 – Übergeben

- **VOD:** Zusammenfassung mit allen gefundenen Momenten (auch die nicht gerenderten), gerenderte Clips, Pfade.
- **Live:** jeden fertigen Clip sofort melden, dann weiter aufnehmen. Schleife läuft, bis der Stream endet oder der Nutzer stoppt.

Nichts selbst posten. Hochladen auf TikTok/Reels/Shorts oder bei Kampagnen macht der Nutzer bzw. erst nach ausdrücklicher Freigabe.

## Häufige Probleme

- **Bild und Ton nicht synchron:** Ausschnitt mit `-ss` nach `-i` neu schneiden (genauer) statt davor.
- **Kein Chat-Replay:** nur Lautstärke + Transkript, Schwelle für den Score streng halten.
- **Dauerhaft lauter Streamer:** dB-Schwelle relativ zum gleitenden Median (z. B. 5 Minuten) statt zum Gesamtmedian rechnen.
- **Keine Facecam:** Gameplay mittig zuschneiden (Center-Crop 9:16), Untertitel unten.

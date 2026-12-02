---
name: clip-komplett
description: Gesamtablauf vom Stream-Link zu fertigen TikTok-/Reels-/Shorts-Clips (9:16) in einem Schritt, mit Pflichtangabe zum Layout „Mit Streamer Kamera“ (Streamer oben, Gameplay unten) oder „Ohne Streamer“ (nur Gameplay hochkant). Erkennt fertige Streams/VODs und laufende Livestreams und deutsche oder englische Sprache selbst. Verwenden, wenn der Nutzer „Mit Streamer Kamera“, „Ohne Streamer“, /clip-komplett, „Gesamtprozess“ oder „mach Clips aus diesem Stream/Video“ mit einem YouTube-, Twitch- oder Kick-Link schreibt. Dieser Skill hat Vorrang vor gta6-clipper und gta6-live-clipper, er steuert beide.
---

# Clip komplett

Ein Befehl, alles erledigt: Link rein, fertige Hochkant-Clips raus. Dieser Skill steuert die Werkzeuge der
Skills `gta6-clipper` (fertige Streams) und `gta6-live-clipper` (laufende Streams). Beide müssen installiert
und eingerichtet sein.

`V` = `~/.claude/skills/gta6-clipper`, `L` = `~/.claude/skills/gta6-live-clipper`.
Python immer über `"$V/.venv/Scripts/python.exe"`. Pfade in Anführungszeichen.

## 1. Pflichtangaben vom Nutzer (zuerst prüfen, sonst nichts starten)

| Angabe | Pflicht | Werte |
|---|---|---|
| Stream-Link(s) | **ja** | YouTube, Twitch, Kick |
| Kamera | **ja** | **Mit Streamer Kamera** = Streamer oben (halber Bildschirm), Gameplay unten · **Ohne Streamer** = nur Gameplay, Vollbild hochkant · **Beides** = beide Sätze |
| Anzahl Clips | nein | Standard 3 |
| Sprache | nein | wird erkannt, siehe Schritt 2 |

**Fehlt der Link oder die Kamera-Angabe, frag nach, bevor irgendetwas heruntergeladen wird.** Nie selbst
eine Kamera-Variante annehmen. Frage z. B. mit AskUserQuestion: „Mit Streamer Kamera oder ohne Streamer?“
(Optionen: Mit Streamer Kamera · Ohne Streamer · Beides).

Gleichwertige Formulierungen: „mit Gesicht / mit Facecam / mit Streamer“ = Mit Streamer Kamera.
„ohne Gesicht / nur Gameplay / ohne Facecam“ = Ohne Streamer.

## 2. Vorbereiten

1. **Setup prüfen:** Wenn `$V/.ready` fehlt, `powershell.exe -NoProfile -ExecutionPolicy Bypass -File "$V/scripts/setup.ps1"` (Timeout 600000) und dem Nutzer kurz sagen, was installiert wurde.
2. **Live oder fertig + Sprache:**
   `"$V/.venv/Scripts/python.exe" -m yt_dlp --no-warnings --print "%(live_status)s|%(duration)s|%(language)s|%(title)s" "<URL>"`
   - `is_live` → **Live-Weg** (Schritt 5). Sonst **VOD-Weg** (Schritt 3–4).
   - **Sprache:** aus `language` (z. B. `de-DE` → `de`, nur der Teil vor dem Bindestrich) und dem Titel ableiten. Nicht Englisch → für ALLE folgenden Befehle
     `GTA6_WHISPER_MODEL=small GTA6_WHISPER_LANG=<code>` voranstellen (Deutsch: `de`). Englisch → nichts setzen.
     Im Zweifel einmal nachfragen. Hooks, Titel und Captions in der Sprache des Streams schreiben.
3. Dem Nutzer in einer Zeile sagen, was jetzt passiert (Weg, Sprache, Kamera, Anzahl, grobe Dauer:
   Transkript dauert ca. 1/3 der Stream-Länge auf der CPU).

## 3. VOD-Weg: Transkript und Momente

1. `<ENV> "$V/.venv/Scripts/python.exe" "$V/scripts/gta6clip.py" prep "<URL>"` im Hintergrund starten
   (`run_in_background`), bei Altersbeschränkung/Kick `--cookies firefox`. Ausgabe nennt den Run-Ordner.
2. `$V/references/picking.md` lesen. Dann jede `chunks/chunk_NN.md` lesen und `picks/chunk_NN.json`
   schreiben (auch `[]`), genau nach picking.md. Grenzen der Momente an den Segmentzeiten ausrichten.
   Bei mehreren Streams: pro Stream ein Subagent (max. 4).
3. `status <run>` bis `chunks_left` leer ist.

## 4. VOD-Weg: Rendern nach Kamera-Angabe

| Kamera | Befehl | Ordner |
|---|---|---|
| Mit Streamer Kamera | `<ENV> python gta6clip.py render "<run>" --top N` | `<run>/clips` |
| Ohne Streamer | `<ENV> python gta6clip.py render "<run>" --top N --layout vertical --out clips_gameplay` | `<run>/clips_gameplay` |
| Beides | beide Befehle nacheinander | beide Ordner |

Danach **prüfen** (Pflicht): pro Clip ein Standbild ziehen (`ffmpeg -ss 10 -i clip.mp4 -frames:v 1 -vf scale=270:-1 f.jpg`,
mehrere mit `hstack` nebeneinander) und ansehen.
- **Mit Streamer Kamera:** Ist oben wirklich der Streamer? Steht im Log `gameplay` statt `facecam`, wurde die
  Kamera nicht gefunden (oft freigestellte Kamera ohne Rahmen): ein Bild aus dem Quellvideo ziehen, Kamera
  ausmessen, `"facecam_box": [x, y, w, h]` in den Pick schreiben, mp4 löschen, neu rendern.
- **Ohne Streamer:** Ist der Streamer wirklich nicht im Bild? Sonst `"crop_x": <linke Kante in Quell-Pixeln>`
  im Pick setzen und neu rendern.
- Falsche Wörter in Untertiteln, die der Nutzer meldet: `"word_fixes": {"gehört": "richtig"}` im Pick, neu rendern.

## 5. Live-Weg

Nach der Anleitung in `$L/SKILL.md` (start → Schleife next/picks/clip → stop), mit diesen Ergänzungen:
- `<ENV>` für die Sprache auch vor `start`, `next` und `clip` setzen.
- **Ohne Streamer:** in JEDEN Pick `"layout": "vertical"` schreiben. Mit Streamer Kamera: nichts extra.
- **Beides:** live nur eine Variante möglich. Nachfragen, welche zuerst, die andere danach aus dem
  aufgezeichneten Material nicht garantiert (Puffer rollt). Lieber nach Streamende als VOD clippen.

## 6. Bericht

Pro Stream: Länge → gefundene Momente → Clips. Je Clip: Titel, Zeitstempel, Länge, Layout, Dateipfad.
Ordner öffnen: `explorer.exe "<run>\clips"` bzw. `clips_gameplay` (Windows-Pfad mit Backslashes).
Erinnern: jeden Clip vor dem Posten ansehen, nur Streamer clippen, die das erlauben (oder offizielle
Clipping-Kampagnen). Nichts selbst posten.

## Beispiele für den Aufruf

- `Mit Streamer Kamera: https://www.youtube.com/watch?v=…`
- `Ohne Streamer, 5 Clips: https://www.twitch.tv/videos/…`
- `Beides, deutsch: https://www.youtube.com/watch?v=…`
- `/clip-komplett https://… ohne Streamer`

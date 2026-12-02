# Meine Claude-Code-Skills

Private Sicherung aller Skills aus `~/.claude/skills`.

## Auf dem Mac installieren

```bash
gh repo clone domehnt/claude-skills ~/claude-skills
cd ~/claude-skills && ./install.sh
```

Danach Claude Code neu starten.

## Plugins (nicht in diesem Repo, direkt in Claude Code installieren)

```
/plugin marketplace add obra/superpowers
/plugin install superpowers@superpowers-dev
```

## Hinweise

- `gta6-clipper`: `.venv`, Whisper-Modelle und `config.json` sind bewusst nicht enthalten (1,4 GB, Windows-spezifisch).
  Das Setup-Skript `scripts/setup.ps1` ist für Windows — auf dem Mac muss die Einrichtung (Python-venv, ffmpeg, Modelle) neu gemacht werden.

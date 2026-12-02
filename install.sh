#!/usr/bin/env bash
# Kopiert alle Skills nach ~/.claude/skills (vorhandene gleichnamige werden überschrieben)
set -e
cd "$(dirname "$0")"
mkdir -p ~/.claude/skills
cp -R skills/. ~/.claude/skills/
echo "Fertig: $(ls skills | wc -l | tr -d ' ') Skills nach ~/.claude/skills kopiert."

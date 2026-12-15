#!/usr/bin/env bash
# session-start.sh — hook SessionStart (al iniciar, al retomar, tras /clear y tras compactar). VEGU 3.0, propuesta 01.
# Entrega al Manager la sección "Ahora" de _persistence/state.md y el estado de git.
dir="${CLAUDE_PROJECT_DIR:-$PWD}"
f="$dir/_persistence/state.md"
[ -f "$f" ] || exit 0

echo "=== Dónde quedamos (hook de inicio; AGENTS.md §7) ==="
awk '/^## Ahora/{p=1; print; next} p && /^## /{exit} p' "$f" | head -20
echo
echo "Últimos commits:"
git -C "$dir" log --oneline -5 2>/dev/null || echo "(sin commits)"
echo
echo "Cambios sin commit:"
git -C "$dir" status --short 2>/dev/null | head -15
exit 0

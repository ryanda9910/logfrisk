# Install

## One line

```bash
# macOS / Linux / WSL
curl -fsSL https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.sh | bash
# Windows (PowerShell)
irm https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.ps1 | iex
```

Idempotent — re-run to update. Needs `curl` or `wget` (macOS/Linux); no other deps.

## Where it installs

| Agent | Location |
|---|---|
| **Claude Code** (native skill) | `~/.claude/skills/logfrisk/SKILL.md` |
| Codex | `~/.codex/logfrisk/logfrisk.md` |
| Cursor | `~/.cursor/logfrisk/logfrisk.md` |
| Gemini CLI | `~/.gemini/logfrisk/logfrisk.md` |
| opencode / Aider / Copilot CLI | manual (paste into the rules file) |

## Global vs project

- **Global** (default) — home agent dirs; applies to every repo.
- **Project** — add `-- --project` (sh) / `-project` (ps1) to also install into
  `./.claude/skills/logfrisk/SKILL.md` so the skill travels with the repo.

## Manual

```bash
mkdir -p ~/.claude/skills/logfrisk
cp skill/SKILL.md ~/.claude/skills/logfrisk/SKILL.md
```

## Uninstall

```bash
rm -rf ~/.claude/skills/logfrisk ~/.codex/logfrisk ~/.cursor/logfrisk ~/.gemini/logfrisk
```

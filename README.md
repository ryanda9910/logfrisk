<p align="center">
  <img src="assets/logo.svg" alt="logfrisk" width="96" height="96" />
</p>

<h1 align="center">logfrisk</h1>

<p align="center"><b>Frisk your logs for leaked secrets and PII before you ship.</b></p>

<p align="center">
  🇺🇸 English · <a href="README.id.md">🇮🇩 Bahasa Indonesia</a> · <a href="README.zh-CN.md">🇨🇳 简体中文</a>
</p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-34D399" />
  <img alt="skill" src="https://img.shields.io/badge/Claude%20Code-skill-34D399" />
  <img alt="harness" src="https://img.shields.io/badge/also-Codex%20·%20Cursor%20·%20Gemini%20·%20opencode-blue" />
  <img alt="install" src="https://img.shields.io/badge/install-one%20line-34D399" />
</p>

<p align="center">
  <img src="demo.gif" alt="logfrisk demo" width="760" />
</p>

A Claude Code **skill** (also works in Codex, Cursor, Gemini CLI, opencode) that
your agent runs on itself before it says a task is done. The moment its diff added
a log or print line, logfrisk frisks those lines for secrets and PII — bearer
tokens, API keys, passwords, emails, national IDs, card numbers, and the silent
killer: `console.log(req.body)` / `logger.info(user)` whole-object dumps that leak
everything the object will ever hold. It redacts what's safe, escalates what needs
your call, and refuses to sign off while a secret or someone's PII is still headed
for the logs. Logs land in stdout, files, and aggregators that are broadly
readable and long-retained — a leak there is a leak no database encryption catches.

## Before / After

**Without logfrisk** — the agent adds login logging, says "done", and ships a token
and a user's email to your log aggregator:

```js
logger.info(`login ${req.headers.authorization}`);  // bearer token → Datadog
console.log("user:", user);                          // email + passwordHash → stdout
logger.error(err);                                   // failed-query payload → Sentry
```

**With logfrisk** — it frisks the log lines first and won't call it done while a leak is open:

```
logfrisk — 1 file, 3 log lines
  ✗ critical  auth.ts:31  logs Authorization bearer token → removed, log { ok: true }   [fixed]
  ✗ high      auth.ts:33  console.log(user) dumps email + passwordHash → logs { userId } [fixed]
  ⚠ high      auth.ts:35  logger.error(err) on failed query may carry credentials — your call [escalated]
  ✓ rest clean (no other secrets, PII, or object dumps)
1 leak needs your decision before this is done.
```

## Real runs

Not a mockup. Actual logfrisk runs in Claude Code — it caught a bearer token, a
`console.log(user)` dump, and a raw-error leak in one diff, and stayed silent on a
clean one. Full verbatim output in **[CASES.md](CASES.md)**.

## Install

```bash
# macOS / Linux / WSL
curl -fsSL https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.sh | bash

# Windows (PowerShell)
irm https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.ps1 | iex
```

Finds every coding agent you have and installs the skill into each. ~10 seconds,
safe to re-run. `--project` also installs into the current repo's `.claude/`. No
key, no account, no dependency.

Manual: copy [`skill/SKILL.md`](skill/SKILL.md) into your agent's skills/rules dir
(Claude Code: `~/.claude/skills/logfrisk/SKILL.md`).

## Documentation

Full docs in **[docs/](docs/)** — [usage](docs/usage.md) · [reference](docs/checklist.md) ·
[install](docs/install.md) · [customizing](docs/customizing.md) · [FAQ](docs/faq.md) ·
[real runs](CASES.md) · [contributing](CONTRIBUTING.md).

## Works in

Claude Code (native skill), plus any agent that loads a rules/skill file — Codex,
Cursor, Gemini CLI, opencode, Aider, GitHub Copilot CLI.

## License

MIT.

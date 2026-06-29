# Customizing

logfrisk is one file of instructions: `skill/SKILL.md` (installed at
`~/.claude/skills/logfrisk/SKILL.md`). Edit it to change behavior — no build, no code.

## Add or remove behavior

Edit the numbered list under **The process** in `skill/SKILL.md`. Add a class your
stack cares about (e.g. "5. **Internal hostnames / infra detail** — don't log
private DNS names or pod ids"), or delete a class that doesn't apply. Keep each
item one or two lines with the action.

## Tune the strictness

The contract is **The hard rule** — by default logfrisk won't sign off while a
**critical or high** finding is open. To soften, change which severities block
(e.g. only `critical`); to harden, make `medium` block too. Edit the severity list
under **The process** to move a class up or down.

## Scope

By default it reads only the **log lines in your diff**. To widen (e.g. frisk every
log line in a changed file, not just changed lines) or narrow, edit **What it looks
at**. Wider scope is slower and noisier — the tight default is deliberate.

## Project-specific rules

Use `--project` install to commit a tuned `./.claude/skills/logfrisk/SKILL.md` so
your team shares the same behavior.

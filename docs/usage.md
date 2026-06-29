# Usage

## When it runs

- **Automatically** when you are about to report a coding task done and your diff added or changed a log/print statement.
- **On demand** via `/logfrisk`.

## What it looks at

Only the **logging statements in your diff** — the `console.*`, `print`,
`logger.*`/`log.*`, `fmt.Print*`, `puts`, `NSLog`, `System.out.print*` lines you
added or changed, plus their structured fields and any error reports
(`captureException`) on those lines. Not the whole repo, not non-logging code.
Secrets in non-log code are [patdown](https://github.com/ryanda9910/patdown)'s job.

## The output

```
logfrisk — 1 file, 3 log lines
  ✗ critical  auth.ts:31  logs Authorization bearer token → removed, log { ok: true }   [fixed]
  ✗ high      auth.ts:33  console.log(user) dumps email + passwordHash → logs { userId } [fixed]
  ⚠ high      auth.ts:35  logger.error(err) on failed query may carry credentials — your call [escalated]
  ✓ rest clean (no other secrets, PII, or object dumps)
1 leak needs your decision before this is done.
```

- **summary line** — files and log lines frisked.
- **✗ critical/high** — a leak logfrisk redacted/removed itself; `[fixed]` states what it did.
- **⚠ … [escalated]** — needs your call (load-bearing log, ambiguous PII, risky redaction).
- **✓ line** — what was clean, so you know it actually looked.
- **closing line** — what you must decide before the task is done.

## The rule

logfrisk does **not** report the task done while a **critical or high** finding in
your diff — a logged secret, logged direct PII, or a whole request/user/body dump —
is unaddressed (neither redacted nor explicitly accepted by you). Clean log lines:
it says so in one line and finishes.

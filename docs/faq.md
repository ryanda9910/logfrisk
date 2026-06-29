# FAQ

### What is this, exactly?

A skill (plain instructions) your coding agent follows. It adds no network calls,
no telemetry, no account — your code goes wherever your agent already sends it and
nowhere new.

### How is it different from a linter / CLI tool?

A linter pattern-matches the text `console.log(user)`; it can't tell whether `user`
holds an email and a password hash or just an id. logfrisk reasons in the same
context the agent just wrote the code in — it knows what the variable holds, what
the object is, and whether the field is PII — so it catches whole-object dumps and
"logging the variable that holds a token" that grep-style rules miss, and it skips
the safe `userId`/status/duration logs that make linters noisy.

### Will it slow me down?

Barely. It only ever reads the **log lines in your diff**, not the repo, and only
when your change actually added or touched logging. Clean log lines get a one-line
"all clear" and it's done.

### How is it different from patdown?

[patdown](https://github.com/ryanda9910/patdown) frisks the whole diff for security
holes (injection, SSRF, authz, secrets sitting in code). logfrisk is narrow and
deep on one leak the others under-cover: secrets and PII that end up in **log
output** — including the whole-object dumps a code-secrets scan walks right past.
Run both.

### Does it spam?

It's instructed not to: it only flags real signal and never invents problems.

### What languages / stacks?

Any. The leak classes (secrets, PII, object dumps, raw errors) are universal; the
examples here are JavaScript/TypeScript-flavored but the skill recognizes
`logger`/`log`/`print`/`println`/`fmt.Print*`/`puts`/`echo`/`NSLog`/`System.out`
across JS/TS, Python, Go, Java, Ruby, PHP, Rust, and others.

### Which agents?

Claude Code (native), plus Codex, Cursor, Gemini CLI, opencode, Aider, Copilot CLI.

### It missed / mis-flagged something.

Open an issue with the example and the output — the checklist is a living file.

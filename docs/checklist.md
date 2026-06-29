# Reference

What logfrisk does, in detail. Mirrors `skill/SKILL.md`.

<!-- For each thing the skill checks/does: a heading, a 1-2 line description, a
     concrete code example (good vs bad), and the fix it applies or recommends.
     If the skill has a severity model, put the table here. -->

## 1. Secrets & credentials

Tokens, API keys, passwords, private keys, `Authorization`/bearer headers, session
ids, OTPs, DB connection strings — in the logged string or in a logged variable.

```js
logger.info(`auth ${req.headers.authorization}`);   // bad: bearer token → logs
logger.info("auth ok", { userId });                  // fix: log the handle, not the secret
```
**Fix:** remove the secret, or redact it (`token=***`). Severity: **critical**.

## 2. Direct PII

Email, phone, full name, national ID (NIK/SSN), passport, card/PAN, CVV, full
address, user-tied IP, DOB, precise geolocation, health/financial detail.

```js
console.log(`reset for ${user.email}`);              // bad: email → logs
console.log(`reset for user ${user.id}`);            // fix: stable non-identifying id
```
**Fix:** log a non-identifying handle (`userId`, `last4`, email domain or hash).
Severity: **high**.

## 3. Whole-object dumps

The silent killer. `console.log(req.body)`, `logger.info(user)`,
`print(request.headers)`, `log.debug("%+v", config)`, `JSON.stringify(payload)`.
Clean today, leaks passwords/tokens/PII the moment the schema grows.

```js
console.log("user:", user);                          // bad: dumps email + passwordHash
logger.info("created", { userId: user.id });         // fix: the 2-3 fields you need
```
**Fix:** replace the dump with the specific fields needed to debug. Severity: **high**.

## 4. Caught-error leakage

`logger.error(err)` / `captureException(e)` where the error or stack carries the
failed query (with values), the request body, or the credential that failed.

```js
logger.error(err);                                   // bad: raw error + payload
logger.error("create failed", { type: err.name });  // fix: message + error type
```
**Fix:** log a stable message and the error *type*, not the raw error. Severity: **high**.

## 5. Level & exposure

A real secret/PII finding is critical/high at any level — but note `debug`/`trace`
(ships the moment prod log level flips) versus a leftover `console.log` to delete.

**Fix:** redact regardless of level; delete one-off debug logs. Severity: **low–medium**.

## Severity model

| Severity | Examples |
|---|---|
| **critical** | secret / credential / full PAN logged in clear |
| **high** | direct PII logged; whole request/user/body object dumped; raw caught error with payload |
| **medium** | partial PII, IP/user-agent without need, correlatable internal ids |
| **low** | leftover debug log, noisy dump to delete |

logfrisk does not report the task done while a **critical or high** finding in the
diff is unaddressed.

---

logfrisk reports real signal only — if it's fine, it isn't flagged.

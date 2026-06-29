# Real runs

Actual logfrisk runs in Claude Code (not mockups), on planted examples.
Reproduce: install the skill, set up the example, run `/logfrisk`.

Command used (headless Claude Code, own auth, no API key in shell):
```
claude -p "use your logfrisk skill on <target>. Output only the logfrisk report." --allowed-tools "Bash(git diff:*)" "Read"
```

---

## Case 1 — login logging that leaks a token, a user object, and a raw error

The agent added three log lines to a login route. The diff it frisked:
```diff
 auth.post("/login", async (req, res) => {
   const { email, password } = req.body;
+  logger.info(`login attempt ${req.headers.authorization}`);
   const user = await db.user.findByEmail(email);
   if (!user || !verify(password, user.passwordHash)) {
     return res.status(401).json({ error: "bad creds" });
   }
+  console.log("logged in user:", user);
   try {
     await db.session.create({ userId: user.id });
   } catch (err) {
+    logger.error(err);
     return res.status(500).json({ error: "session failed" });
   }
```
logfrisk said (verbatim, file edits disabled so it escalated instead of fixing):
```
logfrisk — 1 changed file, 3 log lines
  ⚠ critical  auth.ts:9   logs `req.headers.authorization` (bearer/basic credential) in clear → redact to `***` or drop  [escalated — file edits disabled]
  ⚠ high      auth.ts:14  console.log dumps whole `user` (email + passwordHash) → log `{ userId: user.id }` only; also leftover debug  [escalated — file edits disabled]
  ⚠ high      auth.ts:18  logger.error(err) on failed session.create — raw err/stack may carry query values or payload → log `"session create failed", { type: err.name }`  [escalated — file edits disabled]
```
```
3 leaks, 0 clean. File edits off, so none fixed.

Fixes ready if you allow edits:
- L9 → `logger.info("login attempt")` (drop header)
- L14 → `logger.info("logged in", { userId: user.id })` or delete
- L18 → `logger.error("session create failed", { type: err.name })`

NOT done — 1 critical + 2 high unaddressed.
```
Caught the bearer-token interpolation, the `console.log(user)` whole-object dump
(it knew `user` carries email + passwordHash from the surrounding code), and the
raw-error leak — and refused to call the task done. A text-matching linter sees
three innocuous log calls.

---

## Case 2 — clean logs, no false alarm

The same kind of change, but the log lines only carry safe fields. The diff:
```diff
 export async function createOrder(userId: string, items: Item[]) {
+  const start = Date.now();
   const order = await db.order.create({ userId, items });
+  logger.info("order created", { userId, orderId: order.id, items: items.length });
+  logger.debug(`createOrder took ${Date.now() - start}ms`);
   return order;
 }
```
logfrisk said (verbatim):
```
logfrisk — 1 changed file, 2 log line(s)
  ✓ rest clean (no secrets, no PII, no object dumps)
```
```
Both log lines safe. `userId`/`orderId` internal ids, `items.length` count, duration ms. No leak. Done.
```
No invented findings — `userId`, an order id, a count, and a duration are exactly
the fields you *want* in logs, and logfrisk signs off in one line.

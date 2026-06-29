/**
 * Self-driving demo for the README recording (VHS). Key-free and deterministic —
 * replays a representative logfrisk run. Keep the report content faithful to the
 * real runs in CASES.md. Run: node examples/demo.mjs
 */
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const C = {
  reset: "\x1b[0m", dim: "\x1b[2m", b: "\x1b[1m",
  green: "\x1b[38;5;42m", red: "\x1b[38;5;203m", yellow: "\x1b[38;5;221m",
  grey: "\x1b[90m", cyan: "\x1b[36m", plus: "\x1b[38;5;42m",
};
async function line(s = "", d = 55) { process.stdout.write(s + "\n"); await sleep(d); }
// stream char-by-char WITHOUT wrapping each char (that shreds ANSI escapes)
async function type(s, speed = 12) { for (const ch of s) { process.stdout.write(ch); await sleep(speed); } process.stdout.write(C.reset + "\n"); }

async function main() {
  await line(`${C.green}${C.b}  logfrisk${C.reset} ${C.dim}— frisk your logs before they leak${C.reset}\n`, 400);

  // 1) show the logging the agent just wrote
  await type(`${C.cyan}$${C.reset} git diff ${C.dim}# you just added login logging${C.reset}`, 20);
  await sleep(150);
  await line(`${C.plus}+ logger.info(\`login \${req.headers.authorization}\`);${C.reset}`, 50);
  await line(`${C.plus}+ console.log("user:", user);${C.reset}`, 50);
  await line(`${C.plus}+ logger.error(err);${C.reset}`, 50);
  await line();

  // 2) run the skill
  await type(`${C.cyan}$${C.reset} ${C.b}/logfrisk${C.reset}`, 24);
  await sleep(300);
  await line(`${C.dim}  frisking 3 log lines…${C.reset}`, 700);
  await line();

  // 3) the report (faithful to CASES.md)
  await line(`${C.b}logfrisk${C.reset} ${C.dim}— 1 file, 3 log lines${C.reset}`, 250);
  await line(`  ${C.red}✗ critical${C.reset}  auth.ts:31  logs Authorization bearer token ${C.green}→ removed, log { ok: true }${C.reset}  ${C.green}[fixed]${C.reset}`, 320);
  await line(`  ${C.red}✗ high${C.reset}      auth.ts:33  console.log(user) dumps email + passwordHash ${C.green}→ logs { userId }${C.reset}  ${C.green}[fixed]${C.reset}`, 320);
  await line(`  ${C.yellow}⚠ high${C.reset}      auth.ts:35  logger.error(err) on failed query may carry credentials — your call  ${C.yellow}[escalated]${C.reset}`, 320);
  await line(`  ${C.green}✓${C.reset} rest clean (no other secrets, PII, or object dumps)`, 250);
  await line(`${C.b}1 leak needs your decision before this is done.${C.reset}`, 200);
  await line();
  await sleep(400);
  await line(`${C.green}  github.com/ryanda9910/logfrisk${C.reset}`, 100);
  await line();
}
main();

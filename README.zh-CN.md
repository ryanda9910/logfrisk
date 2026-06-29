<p align="center">
  <img src="assets/logo.svg" alt="logfrisk" width="96" height="96" />
</p>

<h1 align="center">logfrisk</h1>

<p align="center"><b>上线前，先搜查你的日志，揪出泄露的密钥和个人信息。</b></p>

<p align="center">
  <a href="README.md">🇺🇸 English</a> · <a href="README.id.md">🇮🇩 Bahasa Indonesia</a> · 🇨🇳 简体中文
</p>

<p align="center">
  <img src="demo.gif" alt="logfrisk 演示" width="760" />
</p>

一个 Claude Code **技能**（同样适用于 Codex、Cursor、Gemini CLI、opencode），让你的
agent 在宣布任务完成前先搜查自己。一旦它的 diff 新增了日志或 print 语句，logfrisk
就搜查这些行里的密钥和个人信息——bearer token、API key、密码、邮箱、身份证号、卡号，
以及那个沉默的杀手：`console.log(req.body)` / `logger.info(user)` 这类整对象转储，会把
对象将来承载的一切都泄露出去。安全的它直接脱敏，需要你拍板的它上报，并且只要还有密钥或
个人信息要进日志，它就不会签字说"完成"。日志会落到 stdout、文件和聚合平台（Datadog、
CloudWatch、Sentry），它们读取面广、留存久——在那里泄露，数据库加密也救不了。

## 前 / 后对比

**没有 logfrisk** —— agent 加上登录日志、说"完成"，然后把 token 和用户邮箱一起送进聚合平台：

```js
logger.info(`login ${req.headers.authorization}`);  // bearer token → Datadog
console.log("user:", user);                          // 邮箱 + passwordHash → stdout
logger.error(err);                                   // 失败查询的载荷 → Sentry
```

**有了 logfrisk** —— 先搜查日志行，只要还有泄露就不算完成：

```
logfrisk — 1 个文件，3 行日志
  ✗ critical  auth.ts:31  记录了 Authorization bearer token → 删除，改记 { ok: true }   [fixed]
  ✗ high      auth.ts:33  console.log(user) 转储了邮箱 + passwordHash → 只记 { userId } [fixed]
  ⚠ high      auth.ts:35  查询失败时 logger.error(err) 可能带出凭据 —— 由你决定 [escalated]
  ✓ 其余干净（无其他密钥、个人信息或对象转储）
1 处泄露需要你拍板，之后才算完成。
```

## 安装

```bash
# macOS / Linux / WSL
curl -fsSL https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.sh | bash

# Windows (PowerShell)
irm https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.ps1 | iex
```

它会找出你装的每个编码 agent，把技能装进每一个。约 10 秒，可重复运行。无需密钥、无需账号、无依赖。

## 许可证

MIT。

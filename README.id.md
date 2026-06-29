<p align="center">
  <img src="assets/logo.svg" alt="logfrisk" width="96" height="96" />
</p>

<h1 align="center">logfrisk</h1>

<p align="center"><b>Geledah log kamu dari kebocoran secret dan data pribadi sebelum rilis.</b></p>

<p align="center">
  <a href="README.md">🇺🇸 English</a> · 🇮🇩 Bahasa Indonesia · <a href="README.zh-CN.md">🇨🇳 简体中文</a>
</p>

<p align="center">
  <img src="demo.gif" alt="demo logfrisk" width="760" />
</p>

**Skill** Claude Code (jalan juga di Codex, Cursor, Gemini CLI, opencode) yang
dijalankan agent ke dirinya sendiri sebelum bilang tugas selesai. Begitu diff-nya
menambah baris log atau print, logfrisk menggeledah baris itu dari secret dan data
pribadi — bearer token, API key, password, email, NIK, nomor kartu, dan si
pembunuh diam-diam: `console.log(req.body)` / `logger.info(user)` yang membuang
seluruh objek dan membocorkan semua isinya. Yang aman diredaksi, yang butuh
keputusan kamu dieskalasi, dan agent tidak akan bilang "selesai" selagi ada secret
atau data pribadi yang masih menuju log. Log mendarat di stdout, file, dan
aggregator (Datadog, CloudWatch, Sentry) yang luas dibaca dan lama disimpan —
bocor di sana tidak tertolong enkripsi database.

## Sebelum / Sesudah

**Tanpa logfrisk** — agent menambah logging login, bilang "selesai", lalu token dan
email user ikut terkirim ke aggregator:

```js
logger.info(`login ${req.headers.authorization}`);  // bearer token → Datadog
console.log("user:", user);                          // email + passwordHash → stdout
logger.error(err);                                   // payload query gagal → Sentry
```

**Dengan logfrisk** — baris log digeledah dulu, dan tak akan dianggap selesai selagi
ada kebocoran:

```
logfrisk — 1 file, 3 baris log
  ✗ critical  auth.ts:31  log Authorization bearer token → dihapus, log { ok: true }   [fixed]
  ✗ high      auth.ts:33  console.log(user) buang email + passwordHash → log { userId } [fixed]
  ⚠ high      auth.ts:35  logger.error(err) saat query gagal bisa bawa kredensial — keputusanmu [escalated]
  ✓ sisanya bersih (tak ada secret, data pribadi, atau dump objek lain)
1 kebocoran butuh keputusanmu sebelum ini selesai.
```

## Pasang

```bash
# macOS / Linux / WSL
curl -fsSL https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.sh | bash

# Windows (PowerShell)
irm https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.ps1 | iex
```

Cari semua coding agent yang kamu punya lalu pasang skill-nya. ~10 detik, aman
dijalankan ulang. Tanpa key, tanpa akun, tanpa dependency.

## Lisensi

MIT.

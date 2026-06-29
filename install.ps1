# logfrisk — frisk your logs before they leak (Windows installer). Safe to re-run.
#   irm https://raw.githubusercontent.com/ryanda9910/logfrisk/main/install.ps1 | iex
$ErrorActionPreference = "Stop"
$RAW  = "https://raw.githubusercontent.com/ryanda9910/logfrisk/main/skill/SKILL.md"
$NAME = "logfrisk"

Write-Host "logfrisk - installing the log-leak frisk skill"
$skill = (Invoke-WebRequest -UseBasicParsing -Uri $RAW).Content
if (-not $skill) { throw "could not download SKILL.md" }

$installed = $false

# Claude Code - native skill
$claude = Join-Path $HOME ".claude\skills\$NAME"
New-Item -ItemType Directory -Force -Path $claude | Out-Null
Set-Content -Path (Join-Path $claude "SKILL.md") -Value $skill -NoNewline
Write-Host "  + Claude Code   $claude\SKILL.md"
$installed = $true

# Project-local (opt-in: pass -project)
if ($args -contains "-project") {
  $proj = ".claude\skills\$NAME"
  New-Item -ItemType Directory -Force -Path $proj | Out-Null
  Set-Content -Path (Join-Path $proj "SKILL.md") -Value $skill -NoNewline
  Write-Host "  + This project  $proj\SKILL.md"
}

# Other agents that read a rules/AGENTS file
foreach ($d in @(".codex", ".cursor", ".gemini")) {
  $dir = Join-Path $HOME $d
  if (Test-Path $dir) {
    $sub = Join-Path $dir "logfrisk"
    New-Item -ItemType Directory -Force -Path $sub | Out-Null
    Set-Content -Path (Join-Path $sub "logfrisk.md") -Value $skill -NoNewline
    Write-Host "  + $d         $sub\logfrisk.md"
    $installed = $true
  }
}

Write-Host ""
if ($installed) {
  Write-Host "  Done. Your agent will frisk its own log lines before saying ""done""."
  Write-Host "  Force a check anytime with:  /logfrisk"
}

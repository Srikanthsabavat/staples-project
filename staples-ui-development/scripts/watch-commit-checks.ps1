param(
  [string]$LogPath = (Join-Path $PSScriptRoot '../.tmp/commit-checks.log'),
  [string]$ReadyPath,
  [switch]$NoPause
)

$ErrorActionPreference = 'Stop'
$reader = $null
$result = 1
Write-Host 'Commit check progress' -ForegroundColor Cyan
Write-Host 'Checking staged files and related tests. This window shows the latest run only.'
Write-Host 'Failed checks block the commit; closing this window does not stop the checks.'
Write-Host ''

if ($ReadyPath) {
  $ready = @{
    processId = $PID
    inputRedirected = [Console]::IsInputRedirected
    outputRedirected = [Console]::IsOutputRedirected
  } | ConvertTo-Json
  [System.IO.File]::WriteAllText("$ReadyPath.tmp", $ready)
  [System.IO.File]::Move("$ReadyPath.tmp", $ReadyPath)
}

try {
  while (-not (Test-Path -LiteralPath $LogPath)) {
    Start-Sleep -Milliseconds 250
  }
  $stream = [System.IO.File]::Open($LogPath, 'Open', 'Read', 'ReadWrite')
  $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::UTF8)
  $finished = $false
  while (-not $finished) {
    if ($stream.Length -lt $stream.Position) {
      $reader.DiscardBufferedData()
      $stream.Position = 0
    }
    while ($null -ne ($line = $reader.ReadLine())) {
      Write-Host $line
      # Only the outer runner's exit result completes the checks. An individual
      # lint/test task passing does not mean the entire hook has passed.
      if ($line -match '^\[check\] (Passed|Failed) after \d+s(?: \([^)]+\))?$') {
        $result = if ($Matches[1] -eq 'Passed') { 0 } else { 1 }
        $finished = $true
        break
      }
    }
    if (-not $finished) { Start-Sleep -Milliseconds 250 }
  }
} finally {
  if ($null -ne $reader) { $reader.Dispose() }
}

if ($result -eq 0) {
  Write-Host "`nCOMMIT CHECKS PASSED. Git can continue the commit." -ForegroundColor Green
} else {
  Write-Host "`nCOMMIT CHECKS FAILED. The commit was not created. Fix the failure above, then run git commit again." -ForegroundColor Red
}
if (-not $NoPause) {
  Write-Host 'Press Enter or Escape to close this viewer...'
  # The Git client can leave the key used to start a commit in this window's
  # input buffer. Discard it so a failure remains visible until the developer
  # intentionally dismisses the viewer.
  try {
    $Host.UI.RawUI.FlushInputBuffer()
    do {
      $key = $Host.UI.RawUI.ReadKey('NoEcho,IncludeKeyDown')
    } while ($key.VirtualKeyCode -notin 13, 27)
  } catch {
    # Read-Host is a reliable fallback for consoles without RawUI key support.
    $null = Read-Host 'Press Enter to close this viewer'
  }
}
exit $result

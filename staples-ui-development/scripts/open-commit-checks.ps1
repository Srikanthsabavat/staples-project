param(
  [Parameter(Mandatory = $true)][string]$LogPath,
  [Parameter(Mandatory = $true)][string]$ReadyPath
)

$ErrorActionPreference = 'Stop'
$viewerScript = Join-Path $PSScriptRoot 'watch-commit-checks.ps1'
$arguments = '-NoProfile -File "{0}" -LogPath "{1}" -ReadyPath "{2}"' -f $viewerScript, $LogPath, $ReadyPath
# Start-Process gives the visible viewer its own interactive console handles.
# The hook's hidden/redirected handles must not be inherited by that window.
$viewer = Start-Process -FilePath (Join-Path $PSHOME 'powershell.exe') -ArgumentList $arguments -WindowStyle Normal -PassThru
$deadline = [DateTime]::UtcNow.AddSeconds(10)
while (-not (Test-Path -LiteralPath $ReadyPath)) {
  if ($viewer.HasExited) { throw "Progress viewer exited during startup (code $($viewer.ExitCode))." }
  if ([DateTime]::UtcNow -ge $deadline) { throw 'Progress viewer did not confirm startup within 10 seconds.' }
  Start-Sleep -Milliseconds 100
}
$ready = Get-Content -LiteralPath $ReadyPath -Raw | ConvertFrom-Json
if ($ready.inputRedirected -or $ready.outputRedirected) {
  throw 'Progress viewer started without an interactive console.'
}
Write-Output "Progress viewer ready (PID $($ready.processId); interactive console confirmed)."

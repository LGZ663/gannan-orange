$ErrorActionPreference = "Stop"

$launcherRoot = $PSScriptRoot
$pidFile = Join-Path $launcherRoot ".server.pid"

if (Test-Path $pidFile) {
    $serverPid = [int](Get-Content $pidFile -Raw)
    $process = Get-Process -Id $serverPid -ErrorAction SilentlyContinue
    if ($process) {
        Stop-Process -Id $serverPid -Force
    }
    Remove-Item $pidFile -Force
}

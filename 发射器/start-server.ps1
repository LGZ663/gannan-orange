$ErrorActionPreference = "Stop"

$launcherRoot = $PSScriptRoot
$projectRoot = Split-Path -Parent $launcherRoot
$python = @(
    "C:\Users\林国洲\AppData\Local\Programs\Python\Python312\python.exe",
    "$env:LOCALAPPDATA\Programs\Python\Python312\python.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
$pidFile = Join-Path $launcherRoot ".server.pid"
$addressFile = Join-Path $launcherRoot "LAN-ADDRESS.txt"
$port = 8080

if (-not (Test-Path $python)) {
    throw "找不到 Python：$python"
}

$firewallRule = Get-NetFirewallRule -DisplayName "赣南脐橙网站 8080" -ErrorAction SilentlyContinue
if (-not $firewallRule) {
    try {
        New-NetFirewallRule `
            -DisplayName "赣南脐橙网站 8080" `
            -Direction Inbound `
            -Protocol TCP `
            -LocalPort $port `
            -Action Allow `
            -Profile Private,Domain `
            -ErrorAction Stop | Out-Null
    }
    catch {
        $command = 'netsh advfirewall firewall add rule name="赣南脐橙网站 8080" dir=in action=allow protocol=TCP localport=8080 profile=private,domain'
        Start-Process -FilePath "powershell.exe" `
            -ArgumentList "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", "`"$command`"" `
            -Verb RunAs `
            -Wait
    }
}

$existingPid = $null
if (Test-Path $pidFile) {
    $existingPid = [int](Get-Content $pidFile -Raw -ErrorAction SilentlyContinue)
}

if ($existingPid) {
    $existingProcess = Get-Process -Id $existingPid -ErrorAction SilentlyContinue
    if ($existingProcess) {
        $running = $true
    }
    else {
        Remove-Item $pidFile -Force -ErrorAction SilentlyContinue
        $running = $false
    }
}
else {
    $running = $false
}

if (-not $running) {
    $arguments = @(
        "-m",
        "http.server",
        "$port",
        "--bind",
        "0.0.0.0",
        "--directory",
        "`"$projectRoot`""
    )

    $process = Start-Process -FilePath $python `
        -ArgumentList $arguments `
        -WindowStyle Hidden `
        -PassThru

    Set-Content -Path $pidFile -Value $process.Id -NoNewline
    Start-Sleep -Milliseconds 800
}

$addresses = Get-NetIPAddress -AddressFamily IPv4 -InterfaceAlias "WLAN" -ErrorAction SilentlyContinue |
    Where-Object {
        $_.IPAddress -notmatch "^127\." -and
        $_.IPAddress -notmatch "^169\.254\." -and
        $_.IPAddress -notmatch "^0\.0\.0\.0$"
    } |
    Sort-Object InterfaceMetric |
    Select-Object -ExpandProperty IPAddress -Unique

$lanLines = @(
    "赣南脐橙网站",
    ("本机网址：http://127.0.0.1:{0}/" -f $port)
)
foreach ($address in $addresses) {
    $lanLines += ("手机网址：http://{0}:{1}/" -f $address, $port)
}
$lanLines += ""
$lanLines += "Phone and computer must use the same Wi-Fi."
$lanText = [string]::Join([Environment]::NewLine, $lanLines)
[System.IO.File]::WriteAllText($addressFile, $lanText, [System.Text.UTF8Encoding]::new($false))

$localUrl = 'http://127.0.0.1:' + [string]$port + '/'
Start-Process $localUrl
$desktopAddress = Join-Path ([Environment]::GetFolderPath("Desktop")) "LAN-ADDRESS.txt"
Copy-Item -Path $addressFile -Destination $desktopAddress -Force

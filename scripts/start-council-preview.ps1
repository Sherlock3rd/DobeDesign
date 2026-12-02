$ErrorActionPreference = 'Stop'
$previewRoot = Split-Path -Parent $PSScriptRoot
$previewUrl = 'http://127.0.0.1:8788/docs/reference-briefings/gang-council-voting-minigames/playtest/index.html'
$listener = Get-NetTCPConnection -LocalPort 8788 -State Listen -ErrorAction SilentlyContinue
if ($listener) {
    $response = Invoke-WebRequest -Uri $previewUrl -UseBasicParsing -TimeoutSec 5
    if ($response.Content -notmatch 'council-v4.js') { throw 'Port 8788 belongs to a different service. No process was stopped.' }
    Write-Output "Already running: $previewUrl"
    return
}
$previewPython = (& py -3 -c 'import sys; print(sys.executable)').Trim()
if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $previewPython)) { throw 'Python 3 is unavailable.' }
$previewLogDir = Join-Path $previewRoot 'session/preview'
New-Item -ItemType Directory -Path $previewLogDir -Force | Out-Null
$previewStamp = Get-Date -Format 'yyyyMMdd-HHmmss-fff'
$previewOut = Join-Path $previewLogDir "$previewStamp.stdout.log"
$previewErr = Join-Path $previewLogDir "$previewStamp.stderr.log"
$previewProcess = Start-Process -FilePath $previewPython -ArgumentList @('-u','-m','http.server','8788','--bind','127.0.0.1') -WorkingDirectory $previewRoot -WindowStyle Hidden -RedirectStandardOutput $previewOut -RedirectStandardError $previewErr -PassThru
for ($attempt=0; $attempt -lt 20; $attempt++) {
    try {
        $response = Invoke-WebRequest -Uri $previewUrl -UseBasicParsing -TimeoutSec 2
        if ($response.StatusCode -eq 200 -and $response.Content -match 'council-v4.js') {
            Write-Output "Ready: $previewUrl"
            Write-Output "PID: $($previewProcess.Id)"
            Write-Output "Log: $previewErr"
            return
        }
    } catch { }
    $previewProcess.Refresh()
    if ($previewProcess.HasExited) { throw "Preview process exited; inspect $previewErr" }
    Start-Sleep -Milliseconds 250
}
throw "Preview did not become ready; inspect $previewErr"

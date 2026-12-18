$ErrorActionPreference = 'Stop'
$port = 4173
$existing = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if ($existing) { Start-Process "http://127.0.0.1:$port"; exit }
Start-Process -FilePath 'powershell.exe' -ArgumentList @('-NoProfile','-ExecutionPolicy','Bypass','-File',"`"$PSScriptRoot\server.ps1`"",'-Port',$port) -WorkingDirectory $PSScriptRoot -WindowStyle Hidden
for ($i=0; $i -lt 30; $i++) {
  try { $health=Invoke-RestMethod -Uri "http://127.0.0.1:$port/api/health" -TimeoutSec 1; if ($health.ok) { Start-Process "http://127.0.0.1:$port"; exit } } catch { Start-Sleep -Milliseconds 300 }
}
throw 'The portal server did not start. Run server.ps1 in PowerShell to inspect the startup error.'

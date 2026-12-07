# Packages the app for upload to cPanel.
# Usage: powershell -File deploy/cpanel/package.ps1
$ErrorActionPreference = "Stop"

$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$out = Join-Path $PSScriptRoot "jola-school-cpanel.zip"

if (Test-Path $out) { Remove-Item $out -Force }

Push-Location $root
try {
    tar -a -c -f $out `
        --exclude=node_modules `
        --exclude=.next `
        --exclude=.git `
        --exclude=.env `
        --exclude=env.local `
        --exclude=tsconfig.tsbuildinfo `
        --exclude=deploy/cpanel/jola-school-cpanel.zip `
        .
    if ($LASTEXITCODE -ne 0) { throw "tar failed with exit code $LASTEXITCODE" }
}
finally {
    Pop-Location
}

$size = [math]::Round((Get-Item $out).Length / 1MB, 1)
Write-Host "Created $out ($size MB)"
Write-Host "Upload it with cPanel File Manager and extract into ~/jola-app"
Write-Host "Then set .env on the server (it is intentionally not included)."

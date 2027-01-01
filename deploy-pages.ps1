# APEX 40 — Script 1-click cap nhat du lieu live, build & deploy len GitHub Pages
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "[1/3] Cap nhat du lieu thi truong & cao tai lieu moi nhat..." -ForegroundColor Yellow
& "$root\backend\.venv\Scripts\python.exe" "$root\backend\export_static_data.py" --scrape

Write-Host "[2/3] Build Frontend Production..." -ForegroundColor Yellow
Push-Location "$root\frontend"
npm run build
Pop-Location

Write-Host "[3/3] Deploy dist len nhanh gh-pages (https://hiep-bi.github.io/apex40-trading-platform/)..." -ForegroundColor Green
$tmp = Join-Path $env:TEMP "apex40-gh-pages"
if (Test-Path $tmp) { Remove-Item -Recurse -Force $tmp }
Copy-Item -Recurse "$root\frontend\dist" $tmp
New-Item -ItemType File -Path (Join-Path $tmp ".nojekyll") -Force | Out-Null
Push-Location $tmp
git init
git checkout -b gh-pages
git config user.name "Hiep-Bi"
git config user.email "Hiep-Bi@users.noreply.github.com"
git add -A
git commit -m "deploy: update APEX 40 live platform"
git remote add origin https://github.com/Hiep-Bi/apex40-trading-platform.git
git -c credential.helper= -c credential.https://github.com.helper= -c "credential.https://github.com.helper=!gh auth git-credential" push -f origin gh-pages
Pop-Location
Remove-Item -Recurse -Force $tmp
Write-Host "DONE! Mo ngay: https://hiep-bi.github.io/apex40-trading-platform/" -ForegroundColor Cyan

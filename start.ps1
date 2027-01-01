# APEX 40 — Script khởi chạy nhanh cả Backend (FastAPI) & Frontend (Vite)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "  APEX 40 — HOC VIEN TRADING & DAU TU TOAN DIEN  " -ForegroundColor Green
Write-Host "==================================================" -ForegroundColor Cyan

Write-Host "[1/2] Dang khoi dong Backend FastAPI (http://127.0.0.1:8000)..." -ForegroundColor Yellow
Start-Process -FilePath "$root\backend\.venv\Scripts\python.exe" `
  -ArgumentList "-m", "uvicorn", "main:app", "--host", "127.0.0.1", "--port", "8000" `
  -WorkingDirectory "$root\backend"

Start-Sleep -Seconds 2

Write-Host "[2/2] Dang khoi dong Frontend React + TradingView (http://localhost:5173)..." -ForegroundColor Yellow
Write-Host "Mo trinh duyet tai: http://localhost:5173" -ForegroundColor Green
Set-Location "$root\frontend"
npm run dev

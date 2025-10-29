# PowerShell setup script for Windows
# Installs frontend/backend deps, copies .env, and seeds the database

$ErrorActionPreference = 'Stop'

Write-Host "Installing backend dependencies..." -ForegroundColor Cyan
Push-Location "$PSScriptRoot/../backend"
if (-Not (Test-Path ".env") -and (Test-Path ".env.example")) {
  Copy-Item ".env.example" ".env"
}
& npm install | Write-Host

Write-Host "Installing frontend dependencies..." -ForegroundColor Cyan
Pop-Location
Push-Location "$PSScriptRoot/../frontend"
& npm install | Write-Host
Pop-Location

Write-Host "Seeding database (make sure MongoDB is running on localhost:27017)..." -ForegroundColor Cyan
Push-Location "$PSScriptRoot/../backend"
try {
  & npm run seed
  Write-Host "Seed completed." -ForegroundColor Green
} catch {
  Write-Warning "Seeding failed. Ensure MongoDB is running and MONGODB_URI is reachable."
}
Pop-Location

Write-Host "All set. Start the backend and frontend in two terminals:" -ForegroundColor Cyan
Write-Host "  Backend: cd backend; npm run dev"
Write-Host "  Frontend: cd frontend; npm run dev"

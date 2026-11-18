Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "      ANANTRANG (अनंतरंग) - Artisan Direct Marketplace" -ForegroundColor Yellow
Write-Host "      'From the city of weavers to your home'" -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

$env:Path = "C:\Users\anany\AppData\Local\Programs\node;$env:Path"

Write-Host "Environment:" -ForegroundColor Green
node -v
npm -v
Write-Host ""

Write-Host "Starting Vite development server..." -ForegroundColor Cyan
npm run dev -- --open

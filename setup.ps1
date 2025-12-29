
# TwinSaathi Quick Setup Script
# Run this from the MetaMate-main directory

Write-Host "=== TwinSaathi Setup ===" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "Backend") -or -not (Test-Path "Frontend")) {
    Write-Host "ERROR: Please run this script from the MetaMate-main directory" -ForegroundColor Red
    exit 1
}

# Step 1: Install Backend Dependencies
Write-Host "[1/4] Installing Backend dependencies..." -ForegroundColor Yellow
Set-Location Backend
npm install @google/generative-ai
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install backend dependencies" -ForegroundColor Red
    Set-Location ..
    exit 1
}
Set-Location ..
Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
Write-Host ""

# Step 2: Check for Gemini API Key
Write-Host "[2/4] Checking Gemini API Key configuration..." -ForegroundColor Yellow
$envPath = "Backend\.env"
$envContent = Get-Content $envPath -Raw

if ($envContent -match "GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE" -or $envContent -notmatch "GEMINI_API_KEY=") {
    Write-Host "⚠ WARNING: Gemini API Key not configured!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please follow these steps:" -ForegroundColor Yellow
    Write-Host "1. Go to: https://aistudio.google.com/apikey" -ForegroundColor White
    Write-Host "2. Create or copy your Gemini API key" -ForegroundColor White
    Write-Host "3. Open Backend\.env and replace YOUR_GEMINI_API_KEY_HERE with your actual key" -ForegroundColor White
    Write-Host ""
    $continue = Read-Host "Press ENTER when done (or type 'skip' to continue anyway)"
    if ($continue -ne "skip") {
        $envContent = Get-Content $envPath -Raw
        if ($envContent -match "GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE") {
            Write-Host "API Key still not configured. Please update it before using the chatbot." -ForegroundColor Yellow
        } else {
            Write-Host "✓ API Key appears to be configured" -ForegroundColor Green
        }
    }
} else {
    Write-Host "✓ Gemini API Key is configured" -ForegroundColor Green
}
Write-Host ""

# Step 3: Summary
Write-Host "[3/4] Setup Summary:" -ForegroundColor Yellow
Write-Host "✓ Backend dependencies installed" -ForegroundColor Green
Write-Host "✓ ChatbotModal component created in Frontend" -ForegroundColor Green
Write-Host "✓ FrontPage updated to open chatbot in modal" -ForegroundColor Green
Write-Host "✓ SignupPage updated (no API key field)" -ForegroundColor Green
Write-Host "✓ Backend routes updated to use centralized API key" -ForegroundColor Green
Write-Host ""

# Step 4: Instructions to run
Write-Host "[4/4] How to run the application:" -ForegroundColor Yellow
Write-Host ""
Write-Host "Open TWO separate PowerShell terminals:" -ForegroundColor Cyan
Write-Host ""
Write-Host "Terminal 1 - Backend:" -ForegroundColor White
Write-Host "  cd d:\Projects\MetaMate-main\Backend" -ForegroundColor Gray
Write-Host "  npm start" -ForegroundColor Gray
Write-Host ""
Write-Host "Terminal 2 - Frontend:" -ForegroundColor White
Write-Host "  cd d:\Projects\MetaMate-main\Frontend" -ForegroundColor Gray
Write-Host "  npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "Then open your browser to the Frontend URL (typically http://localhost:5173)" -ForegroundColor Cyan
Write-Host "Click the TwinSaathi bot button in the bottom-right to open the chatbot!" -ForegroundColor Cyan
Write-Host ""
Write-Host "=== Setup Complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "For detailed documentation, see INTEGRATION_GUIDE.md" -ForegroundColor Yellow

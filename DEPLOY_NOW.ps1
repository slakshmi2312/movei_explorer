# PowerShell script to deploy Movie Explorer
# This will deploy both frontend and backend

Write-Host "=== Movie Explorer Deployment ===" -ForegroundColor Cyan
Write-Host ""

# Step 1: Build Frontend
Write-Host "Step 1: Building frontend..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Build failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Frontend built successfully!" -ForegroundColor Green
Write-Host ""

# Step 2: Deploy Frontend to Vercel
Write-Host "Step 2: Deploying frontend to Vercel..." -ForegroundColor Yellow
Write-Host "You'll need to login to Vercel if not already logged in." -ForegroundColor White
Write-Host ""

# Check if vercel is installed
$vercelInstalled = Get-Command vercel -ErrorAction SilentlyContinue

if (-not $vercelInstalled) {
    Write-Host "Installing Vercel CLI..." -ForegroundColor Yellow
    npm install -g vercel
}

Write-Host "Starting Vercel deployment..." -ForegroundColor Yellow
Write-Host "Follow the prompts:" -ForegroundColor White
Write-Host "  - Login with your Vercel account (or create one)" -ForegroundColor Gray
Write-Host "  - Project name: movie-explorer (or any name)" -ForegroundColor Gray
Write-Host "  - Directory: . (current)" -ForegroundColor Gray
Write-Host ""

vercel --prod

Write-Host ""
Write-Host "=== Frontend Deployment Complete ===" -ForegroundColor Green
Write-Host ""
Write-Host "Step 3: Backend Deployment" -ForegroundColor Yellow
Write-Host ""
Write-Host "To deploy backend:" -ForegroundColor White
Write-Host "1. Go to: https://render.com" -ForegroundColor Cyan
Write-Host "2. Sign up/Login" -ForegroundColor White
Write-Host "3. Click 'New +' → 'Web Service'" -ForegroundColor White
Write-Host "4. Upload the 'backend' folder" -ForegroundColor White
Write-Host "5. Set these settings:" -ForegroundColor White
Write-Host "   - Build Command: npm install" -ForegroundColor Gray
Write-Host "   - Start Command: npm start" -ForegroundColor Gray
Write-Host "   - Environment: Node" -ForegroundColor Gray
Write-Host "6. Add Environment Variables (from backend/.env)" -ForegroundColor White
Write-Host "7. Click 'Create Web Service'" -ForegroundColor White
Write-Host ""
Write-Host "After backend is deployed, update API URLs in:" -ForegroundColor Yellow
Write-Host "  - src/pages/Login.jsx" -ForegroundColor White
Write-Host "  - src/pages/Register.jsx" -ForegroundColor White
Write-Host ""
Write-Host "Then redeploy frontend: vercel --prod" -ForegroundColor Yellow

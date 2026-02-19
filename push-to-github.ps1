# PowerShell script to push to GitHub
# This script will help you authenticate and push your code

Write-Host "=== GitHub Push Script ===" -ForegroundColor Cyan
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path ".git")) {
    Write-Host "Error: Not a git repository. Please run this from the project root." -ForegroundColor Red
    exit 1
}

Write-Host "Repository: https://github.com/slakshmi2312/movei_explorer.git" -ForegroundColor Green
Write-Host "Branch: main" -ForegroundColor Green
Write-Host ""

# Check git status
Write-Host "Checking git status..." -ForegroundColor Yellow
git status --short

Write-Host ""
Write-Host "To push to GitHub, you need to authenticate." -ForegroundColor Yellow
Write-Host ""

$choice = Read-Host "Do you have a GitHub Personal Access Token? (y/n)"

if ($choice -eq 'y' -or $choice -eq 'Y') {
    Write-Host ""
    Write-Host "When prompted:" -ForegroundColor Yellow
    Write-Host "  Username: slakshmi2312" -ForegroundColor White
    Write-Host "  Password: Paste your Personal Access Token" -ForegroundColor White
    Write-Host ""
    Write-Host "Pushing to GitHub..." -ForegroundColor Green
    Write-Host ""
    
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Success! Your code has been pushed to GitHub!" -ForegroundColor Green
        Write-Host "View it at: https://github.com/slakshmi2312/movei_explorer" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "❌ Push failed. Please check your credentials and try again." -ForegroundColor Red
        Write-Host ""
        Write-Host "To get a Personal Access Token:" -ForegroundColor Yellow
        Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor White
        Write-Host "2. Click 'Generate new token (classic)'" -ForegroundColor White
        Write-Host "3. Select 'repo' scope" -ForegroundColor White
        Write-Host "4. Generate and copy the token" -ForegroundColor White
        Write-Host "5. Run this script again" -ForegroundColor White
    }
} else {
    Write-Host ""
    Write-Host "📝 Steps to get a Personal Access Token:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor White
    Write-Host "2. Click 'Generate new token (classic)'" -ForegroundColor White
    Write-Host "3. Give it a name (e.g., 'Movie Explorer Project')" -ForegroundColor White
    Write-Host "4. Select 'repo' scope (full control)" -ForegroundColor White
    Write-Host "5. Click 'Generate token'" -ForegroundColor White
    Write-Host "6. Copy the token (you won't see it again!)" -ForegroundColor White
    Write-Host ""
    Write-Host "Then run this script again and choose 'y' when asked about the token." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Alternative: Use GitHub Desktop app for easier authentication." -ForegroundColor Yellow
    Write-Host "Download: https://desktop.github.com/" -ForegroundColor Cyan
}

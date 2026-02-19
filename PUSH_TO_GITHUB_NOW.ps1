# PowerShell script to push to GitHub with authentication
Write-Host "=== Push to GitHub ===" -ForegroundColor Cyan
Write-Host ""

# Check git status
Write-Host "Checking repository status..." -ForegroundColor Yellow
git status --short

Write-Host ""
Write-Host "Repository: https://github.com/slakshmi2312/movei_explorer.git" -ForegroundColor Green
Write-Host "Branch: main" -ForegroundColor Green
Write-Host ""

# Check if we have commits to push
$commitsAhead = git rev-list --count origin/main..main 2>$null
if ($commitsAhead -gt 0) {
    Write-Host "Commits ready to push: $commitsAhead" -ForegroundColor Green
} else {
    Write-Host "Checking if repository needs initial push..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "To push, you need a GitHub Personal Access Token." -ForegroundColor Yellow
Write-Host ""

$hasToken = Read-Host "Do you have a Personal Access Token ready? (y/n)"

if ($hasToken -eq 'y' -or $hasToken -eq 'Y') {
    Write-Host ""
    Write-Host "Attempting to push..." -ForegroundColor Green
    Write-Host ""
    Write-Host "When prompted:" -ForegroundColor Yellow
    Write-Host "  Username: slakshmi2312" -ForegroundColor White
    Write-Host "  Password: [Paste your Personal Access Token]" -ForegroundColor White
    Write-Host ""
    
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ SUCCESS! Your code has been pushed to GitHub!" -ForegroundColor Green
        Write-Host "View it at: https://github.com/slakshmi2312/movei_explorer" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "❌ Push failed. Possible reasons:" -ForegroundColor Red
        Write-Host "  - Invalid token" -ForegroundColor Yellow
        Write-Host "  - Token doesn't have 'repo' scope" -ForegroundColor Yellow
        Write-Host "  - Network issues" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Get a new token: https://github.com/settings/tokens" -ForegroundColor Cyan
    }
} else {
    Write-Host ""
    Write-Host "📝 Get a Personal Access Token:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor White
    Write-Host "2. Click 'Generate new token (classic)'" -ForegroundColor White
    Write-Host "3. Name: Movie Explorer Project" -ForegroundColor White
    Write-Host "4. Select scope: repo (full control)" -ForegroundColor White
    Write-Host "5. Click 'Generate token'" -ForegroundColor White
    Write-Host "6. Copy the token (starts with ghp_)" -ForegroundColor White
    Write-Host ""
    Write-Host "Then run this script again and choose 'y'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Or use GitHub Desktop (easier):" -ForegroundColor Yellow
    Write-Host "Download: https://desktop.github.com/" -ForegroundColor Cyan
}

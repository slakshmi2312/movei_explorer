# Script to authenticate and push to GitHub
Write-Host "=== GitHub Push Authentication ===" -ForegroundColor Cyan
Write-Host ""

# Check if git is configured
$userName = git config --global user.name
$userEmail = git config --global user.email

if (-not $userName -or -not $userEmail) {
    Write-Host "Git user information not configured. Setting up..." -ForegroundColor Yellow
    $name = Read-Host "Enter your name (for git commits)"
    $email = Read-Host "Enter your email (for git commits)"
    git config --global user.name $name
    git config --global user.email $email
    Write-Host "Git user configured!" -ForegroundColor Green
    Write-Host ""
}

Write-Host "To push to GitHub, you need to authenticate." -ForegroundColor Yellow
Write-Host ""
Write-Host "Option 1: Use Personal Access Token (Recommended)" -ForegroundColor Cyan
Write-Host "1. Go to: https://github.com/settings/tokens" -ForegroundColor White
Write-Host "2. Click 'Generate new token (classic)'" -ForegroundColor White
Write-Host "3. Give it a name (e.g., 'Movie Explorer Project')" -ForegroundColor White
Write-Host "4. Select 'repo' scope" -ForegroundColor White
Write-Host "5. Click 'Generate token'" -ForegroundColor White
Write-Host "6. Copy the token (you won't see it again!)" -ForegroundColor White
Write-Host ""
Write-Host "Option 2: Use GitHub Desktop (Easiest)" -ForegroundColor Cyan
Write-Host "Download GitHub Desktop and it will handle authentication automatically." -ForegroundColor White
Write-Host ""

$choice = Read-Host "Do you have a Personal Access Token ready? (y/n)"

if ($choice -eq 'y' -or $choice -eq 'Y') {
    Write-Host ""
    Write-Host "When prompted:" -ForegroundColor Yellow
    Write-Host "  Username: Enter your GitHub username" -ForegroundColor White
    Write-Host "  Password: Paste your Personal Access Token (not your GitHub password)" -ForegroundColor White
    Write-Host ""
    Write-Host "Pushing to GitHub..." -ForegroundColor Green
    git push -u origin main
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "Success! Your code has been pushed to GitHub!" -ForegroundColor Green
        Write-Host "View it at: https://github.com/slakshmi232004/movei_explorer" -ForegroundColor Cyan
    } else {
        Write-Host ""
        Write-Host "Push failed. Please check your credentials and try again." -ForegroundColor Red
    }
} else {
    Write-Host ""
    Write-Host "Please get a Personal Access Token first, then run this script again." -ForegroundColor Yellow
    Write-Host "Or use GitHub Desktop for easier authentication." -ForegroundColor Yellow
}

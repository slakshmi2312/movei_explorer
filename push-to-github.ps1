# Complete script to push Movie Explorer to GitHub
Write-Host "=== Pushing Movie Explorer to GitHub ===" -ForegroundColor Cyan
Write-Host ""

# Step 1: Remove git lock file if it exists
Write-Host "Step 1: Checking for git lock file..." -ForegroundColor Yellow
if (Test-Path ".git\index.lock") {
    Write-Host "Removing git lock file..." -ForegroundColor Yellow
    # Try to close any processes that might be locking it
    Get-Process | Where-Object {$_.ProcessName -like "*git*" -or $_.ProcessName -like "*code*" -or $_.ProcessName -like "*cursor*"} | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 3
    Remove-Item ".git\index.lock" -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

# Step 2: Stage all changes
Write-Host "Step 2: Staging all changes..." -ForegroundColor Yellow
git add -A
if ($LASTEXITCODE -ne 0) {
    Write-Host "Error: Failed to stage changes" -ForegroundColor Red
    exit 1
}

# Step 3: Check if there are changes to commit
$status = git status --short
if ([string]::IsNullOrWhiteSpace($status)) {
    Write-Host "No changes to commit. Checking if already pushed..." -ForegroundColor Yellow
    $branchStatus = git status -sb
    if ($branchStatus -match "ahead") {
        Write-Host "You have commits that need to be pushed. Proceeding to push..." -ForegroundColor Yellow
    } else {
        Write-Host "Everything is up to date!" -ForegroundColor Green
        exit 0
    }
} else {
    # Step 4: Commit changes
    Write-Host "Step 3: Committing changes..." -ForegroundColor Yellow
    git commit -m "Initial commit: Movie Explorer project"
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Error: Failed to commit changes" -ForegroundColor Red
        exit 1
    }
    Write-Host "Changes committed successfully!" -ForegroundColor Green
}

Write-Host ""
Write-Host "Step 4: Pushing to GitHub..." -ForegroundColor Yellow
Write-Host "You will be prompted for credentials:" -ForegroundColor Cyan
Write-Host "  Username: slakshmi2312" -ForegroundColor White
Write-Host "  Password: Use your Personal Access Token (NOT your GitHub password)" -ForegroundColor White
Write-Host ""
Write-Host "If you don't have a token, get one at: https://github.com/settings/tokens" -ForegroundColor Yellow
Write-Host ""

# Step 5: Push to GitHub
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Success! Your code has been pushed to GitHub!" -ForegroundColor Green
    Write-Host "View it at: https://github.com/slakshmi2312/movei_explorer" -ForegroundColor Cyan
} else {
    Write-Host ""
    Write-Host "❌ Push failed. Common issues:" -ForegroundColor Red
    Write-Host "  1. Authentication failed - Make sure you're using a Personal Access Token" -ForegroundColor Yellow
    Write-Host "  2. Token expired - Generate a new token at https://github.com/settings/tokens" -ForegroundColor Yellow
    Write-Host "  3. Network issues - Check your internet connection" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To get a Personal Access Token:" -ForegroundColor Cyan
    Write-Host "  1. Go to: https://github.com/settings/tokens" -ForegroundColor White
    Write-Host "  2. Click 'Generate new token (classic)'" -ForegroundColor White
    Write-Host "  3. Select 'repo' scope" -ForegroundColor White
    Write-Host "  4. Generate and copy the token" -ForegroundColor White
    Write-Host "  5. Run this script again" -ForegroundColor White
}

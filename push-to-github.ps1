# PowerShell script to push project to GitHub
# Run this script after ensuring OneDrive is not syncing or the lock file is released

Write-Host "Initializing git repository..." -ForegroundColor Green

# Remove lock file if it exists
if (Test-Path .git\config.lock) {
    Write-Host "Removing lock file..." -ForegroundColor Yellow
    Remove-Item -Force .git\config.lock -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 2
}

# Initialize git if not already initialized
if (-not (Test-Path .git)) {
    git init
}

# Add remote if it doesn't exist
$remoteExists = git remote get-url origin 2>$null
if (-not $remoteExists) {
    Write-Host "Adding remote repository..." -ForegroundColor Green
    git remote add origin https://github.com/slakshmi232004/movei_explorer.git
} else {
    Write-Host "Remote already exists, updating..." -ForegroundColor Yellow
    git remote set-url origin https://github.com/slakshmi232004/movei_explorer.git
}

# Add all files
Write-Host "Adding files..." -ForegroundColor Green
git add .

# Commit changes
Write-Host "Committing changes..." -ForegroundColor Green
git commit -m "Initial commit: Netflix-style movie explorer with TMDB integration"

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Green
git branch -M main
git push -u origin main

Write-Host "Done! Your project has been pushed to GitHub." -ForegroundColor Green

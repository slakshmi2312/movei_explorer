# Instructions to Push to GitHub

Due to OneDrive file locking, you may need to run the git commands manually. Here are the steps:

## Option 1: Use the PowerShell Script

1. Close OneDrive temporarily (or wait for it to finish syncing)
2. Open PowerShell in the project directory
3. Run: `.\push-to-github.ps1`

## Option 2: Manual Git Commands

If the script doesn't work, run these commands manually:

```powershell
# Navigate to project directory
cd "c:\Users\S lakshmi\OneDrive\Desktop\movei_explorer"

# Remove lock file if it exists (you may need to close OneDrive first)
Remove-Item -Force .git\config.lock -ErrorAction SilentlyContinue

# Initialize git (if not already done)
git init

# Add remote repository
git remote add origin https://github.com/slakshmi232004/movei_explorer.git
# OR if remote exists, update it:
# git remote set-url origin https://github.com/slakshmi232004/movei_explorer.git

# Add all files
git add .

# Commit
git commit -m "Initial commit: Netflix-style movie explorer with TMDB integration"

# Set main branch and push
git branch -M main
git push -u origin main
```

## Troubleshooting

If you get permission errors:
1. Close OneDrive sync temporarily
2. Close any programs that might be accessing the .git folder
3. Try running PowerShell as Administrator
4. Wait a few seconds and try again

If you get authentication errors:
- You may need to set up GitHub credentials
- Use: `git config --global user.name "Your Name"`
- Use: `git config --global user.email "your.email@example.com"`
- For HTTPS, you may need a Personal Access Token instead of password

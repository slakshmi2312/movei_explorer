# How to Push to GitHub - Step by Step

## 🔍 Current Status

✅ Code is committed locally  
❌ Code is NOT pushed to GitHub yet (authentication required)

## 🚀 Method 1: Personal Access Token (Recommended)

### Step 1: Create Personal Access Token

1. **Go to GitHub Settings:**
   - Visit: https://github.com/settings/tokens
   - Or: GitHub → Your Profile → Settings → Developer settings → Personal access tokens → Tokens (classic)

2. **Generate New Token:**
   - Click "Generate new token (classic)"
   - Name: `Movie Explorer Project`
   - Expiration: Choose 90 days or No expiration
   - **Select scope:** Check `repo` (this gives full control of private repositories)
   - Click "Generate token" at the bottom

3. **Copy the Token:**
   - ⚠️ **IMPORTANT:** Copy the token immediately! You won't see it again.
   - It looks like: `ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

### Step 2: Push Using Token

Open PowerShell in your project folder and run:

```powershell
cd "c:\Users\S lakshmi\OneDrive\Desktop\movei_explorer"
git push -u origin main
```

**When prompted:**
- **Username:** `slakshmi2312`
- **Password:** Paste your Personal Access Token (NOT your GitHub password!)

### Step 3: Verify

After successful push, check:
- https://github.com/slakshmi2312/movei_explorer

You should see all your files!

---

## 🖥️ Method 2: GitHub Desktop (Easiest)

### Step 1: Download GitHub Desktop

1. Go to: https://desktop.github.com/
2. Download and install GitHub Desktop
3. Sign in with your GitHub account (`slakshmi2312`)

### Step 2: Add Repository

1. Open GitHub Desktop
2. Click "File" → "Add Local Repository"
3. Browse to: `c:\Users\S lakshmi\OneDrive\Desktop\movei_explorer`
4. Click "Add repository"

### Step 3: Publish

1. You'll see all your commits
2. Click "Publish repository" button (top right)
3. Make sure repository name is: `movei_explorer`
4. Click "Publish repository"
5. Done! ✅

---

## 🔑 Method 3: Configure Git Credentials (Windows)

### Step 1: Store Credentials

```powershell
git config --global credential.helper wincred
```

### Step 2: Push

```powershell
git push -u origin main
```

**First time:**
- Username: `slakshmi2312`
- Password: Your Personal Access Token

**After that:** Credentials will be saved and you won't need to enter them again.

---

## ✅ Verify Push Success

After pushing, you should see:

```
Enumerating objects: XX, done.
Counting objects: 100% (XX/XX), done.
Delta compression using up to X threads
Compressing objects: 100% (XX/XX), done.
Writing objects: 100% (XX/XX), done.
To https://github.com/slakshmi2312/movei_explorer.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

Then check: https://github.com/slakshmi2312/movei_explorer

---

## 🆘 Troubleshooting

### "Authentication failed"
- Make sure you're using a **Personal Access Token**, not your GitHub password
- Verify token has `repo` scope selected
- Check token hasn't expired

### "Repository not found"
- Verify repository exists: https://github.com/slakshmi2312/movei_explorer
- Check you're logged into the correct GitHub account
- Ensure you have write access to the repository

### "Permission denied"
- Token might not have correct permissions
- Generate a new token with `repo` scope
- Make sure you're using the correct username

---

## 📝 Quick Command Reference

```powershell
# Check status
git status

# Check remote
git remote -v

# Push to GitHub
git push -u origin main

# If push fails, try with verbose output
git push -u origin main --verbose
```

---

## 🎯 Recommended: Use GitHub Desktop

For easiest experience, use **GitHub Desktop** - it handles all authentication automatically!

Download: https://desktop.github.com/

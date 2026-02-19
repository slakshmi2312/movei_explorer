# 🚀 Deployment Instructions - Run These Commands

## Quick Deploy (Choose One Method)

### Method 1: Run Deployment Script (Easiest)

**Windows PowerShell:**
```powershell
.\DEPLOY_NOW.ps1
```

**Windows Command Prompt:**
```cmd
deploy-vercel.bat
```

---

### Method 2: Manual Deployment Steps

#### Frontend Deployment (Vercel)

```bash
# 1. Build frontend
npm run build

# 2. Deploy to Vercel
vercel --prod
```

**When prompted:**
- Login to Vercel (create account if needed)
- Project name: `movie-explorer`
- Directory: `.` (current)
- Override settings: `No`

**You'll get a URL like:** `https://movie-explorer.vercel.app`

#### Backend Deployment (Render)

1. **Go to:** https://render.com
2. **Sign up/Login**
3. **Click "New +" → "Web Service"**
4. **Upload `backend` folder** (zip it first, or use Git)
5. **Configure:**
   - Name: `movie-explorer-backend`
   - Environment: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. **Add Environment Variables:**
   ```
   DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
   DB_USER=avnadmin
   DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
   DB_NAME=defaultdb
   DB_PORT=14184
   PORT=5000
   SSL_REJECT_UNAUTHORIZED=false
   ```
7. **Click "Create Web Service"**
8. **Wait for deployment** (2-5 minutes)
9. **Copy backend URL:** `https://movie-explorer-backend.onrender.com`

#### Update Frontend API URLs

After backend is deployed, update these files:

**`src/pages/Login.jsx`:**
```javascript
// Change line ~28 from:
const response = await axios.post('http://localhost:5000/api/auth/login', formData);

// To:
const response = await axios.post('https://your-backend-url.onrender.com/api/auth/login', formData);
```

**`src/pages/Register.jsx`:**
```javascript
// Change line ~52 from:
const response = await axios.post('http://localhost:5000/api/auth/register', registrationData);

// To:
const response = await axios.post('https://your-backend-url.onrender.com/api/auth/register', registrationData);
```

**Then rebuild and redeploy frontend:**
```bash
npm run build
vercel --prod
```

---

## ✅ Verify Deployment

1. **Check Backend:** Visit `https://your-backend-url.onrender.com/api/health`
   - Should return: `{"status":"OK","message":"Backend server is running"}`

2. **Check Frontend:** Visit your Vercel URL
   - Try registering a new account
   - Check browser console for errors

---

## 🎯 All Done!

Your app is now live:
- **Frontend:** `https://your-app.vercel.app`
- **Backend:** `https://your-backend.onrender.com`

# 🚀 Start Deployment Here

## ✅ What's Ready

- ✅ Frontend built successfully (`dist/` folder)
- ✅ Backend ready for deployment (`backend/` folder)
- ✅ All configuration files created
- ✅ Deployment scripts ready

## 🎯 Complete Deployment in 3 Steps

### Step 1: Deploy Frontend (5 minutes)

**Run this command:**
```powershell
vercel login
vercel --prod
```

**Or use the batch file:**
```cmd
deploy-vercel.bat
```

**Follow prompts:**
- Login with Vercel account (create one at https://vercel.com if needed)
- Project name: `movie-explorer`
- Directory: `.` (press Enter)
- Override settings: `No`

**You'll get:** `https://movie-explorer.vercel.app` (or similar)

---

### Step 2: Deploy Backend (10 minutes)

1. **Go to:** https://render.com
2. **Sign up/Login** (free account)
3. **Click "New +" → "Web Service"**
4. **Choose "Deploy manually"** or upload `backend` folder
5. **Configure:**
   - **Name:** `movie-explorer-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free
6. **Add Environment Variables:**
   Click "Environment" and add these:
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
8. **Wait 2-5 minutes** for deployment
9. **Copy your backend URL:** `https://movie-explorer-backend.onrender.com`

---

### Step 3: Connect Frontend to Backend

After backend is deployed, update API URLs:

**Edit `src/pages/Login.jsx` (line ~28):**
```javascript
// Change from:
const response = await axios.post('http://localhost:5000/api/auth/login', formData);

// To (use your Render backend URL):
const response = await axios.post('https://movie-explorer-backend.onrender.com/api/auth/login', formData);
```

**Edit `src/pages/Register.jsx` (line ~52):**
```javascript
// Change from:
const response = await axios.post('http://localhost:5000/api/auth/register', registrationData);

// To (use your Render backend URL):
const response = await axios.post('https://movie-explorer-backend.onrender.com/api/auth/register', registrationData);
```

**Then rebuild and redeploy:**
```bash
npm run build
vercel --prod
```

---

## ✅ Done!

Your app is now live:
- **Frontend:** Your Vercel URL
- **Backend:** Your Render URL
- **Database:** Already on Aiven ✅

---

## 🆘 Need Help?

- **Vercel Docs:** https://vercel.com/docs
- **Render Docs:** https://render.com/docs
- **Check deployment status:** Look at your Vercel/Render dashboards

# Quick Deploy Guide - No GitHub Required

## 🚀 Fastest Way: Vercel (Frontend) + Render (Backend)

### Step 1: Deploy Frontend to Vercel (5 minutes)

#### Option A: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy (from project root)
vercel --prod
```

Follow the prompts:
- Set up and deploy? **Yes**
- Which scope? **Your account**
- Link to existing project? **No**
- Project name? **movie-explorer** (or any name)
- Directory? **./** (current directory)
- Override settings? **No**

**Done!** You'll get a URL like: `https://movie-explorer.vercel.app`

#### Option B: Using Vercel Website

1. Go to: https://vercel.com
2. Sign up/Login
3. Click "Add New" → "Project"
4. Click "Browse" and select your project folder
5. Framework Preset: **Vite**
6. Root Directory: **./** (leave default)
7. Build Command: `npm run build`
8. Output Directory: `dist`
9. Click "Deploy"

---

### Step 2: Deploy Backend to Render (10 minutes)

1. **Go to Render:** https://render.com
2. **Sign up/Login** (use GitHub, Google, or email)
3. **Click "New +" → "Web Service"**
4. **Choose deployment method:**

   **Method A: Manual Upload**
   - Click "Deploy manually"
   - Upload your `backend` folder (zip it first)
   - Or use Render CLI

   **Method B: Render CLI** (if you have Git)
   ```bash
   npm install -g render-cli
   render login
   render deploy backend
   ```

5. **Configure Settings:**
   - **Name:** `movie-explorer-backend`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free (or paid)

6. **Add Environment Variables:**
   Click "Environment" tab and add:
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
9. **Copy your backend URL:** `https://movie-explorer-backend.onrender.com`

---

### Step 3: Update Frontend API URLs

After backend is deployed, update frontend to use the backend URL:

**Edit `src/pages/Login.jsx`:**
```javascript
// Change this line:
const response = await axios.post('http://localhost:5000/api/auth/login', formData);

// To:
const response = await axios.post('https://your-backend-url.onrender.com/api/auth/login', formData);
```

**Edit `src/pages/Register.jsx`:**
```javascript
// Change this line:
const response = await axios.post('http://localhost:5000/api/auth/register', registrationData);

// To:
const response = await axios.post('https://your-backend-url.onrender.com/api/auth/register', registrationData);
```

**Then redeploy frontend:**
```bash
vercel --prod
```

---

## 🎯 Alternative: Deploy Both on Render

### Frontend (Static Site)

1. **Build frontend:**
   ```bash
   npm run build
   ```

2. **Go to Render:** https://render.com
3. **New + → Static Site**
4. **Upload `dist` folder** (zip it)
5. **Deploy!**

### Backend (Web Service)

Follow Step 2 above.

---

## 📱 Alternative: Netlify (Frontend) + Railway (Backend)

### Frontend on Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### Backend on Railway

1. Go to: https://railway.app
2. New Project → Deploy from GitHub (or use CLI)
3. Or upload `backend` folder manually
4. Add environment variables
5. Deploy!

---

## 🔧 Update CORS for Production

After deploying, update `backend/server.js`:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',  // Local development
    'https://your-frontend-url.vercel.app'  // Your deployed frontend
  ],
  credentials: true
}));
```

Or set environment variable:
```
FRONTEND_URL=https://your-frontend-url.vercel.app
```

---

## ✅ Verify Deployment

1. **Check Backend:**
   - Visit: `https://your-backend-url.onrender.com/api/health`
   - Should return: `{"status":"OK","message":"Backend server is running"}`

2. **Check Frontend:**
   - Visit your Vercel URL
   - Try registering a new account
   - Check browser console for errors

---

## 🆘 Troubleshooting

### Backend not connecting to database
- Verify environment variables are set correctly
- Check Render logs for errors
- Test database connection: `cd backend && npm run test-db`

### Frontend can't reach backend
- Check CORS settings
- Verify backend URL is correct
- Check browser console for CORS errors

### Build fails
- Check Node.js version (should be 16+)
- Verify all dependencies are in package.json
- Check build logs for specific errors

---

## 💰 Free Tier Limits

**Vercel:**
- ✅ Free forever
- ✅ Unlimited deployments
- ✅ Custom domains

**Render:**
- ✅ Free tier available
- ⚠️ Spins down after 15 min inactivity (first request may be slow)
- ✅ $7/month for always-on

**Netlify:**
- ✅ Free tier available
- ✅ 100GB bandwidth/month

---

## 🎉 You're Done!

After deployment:
- Frontend: `https://your-app.vercel.app`
- Backend: `https://your-backend.onrender.com`
- Database: Already on Aiven (no changes needed)

Your app is now live! 🚀

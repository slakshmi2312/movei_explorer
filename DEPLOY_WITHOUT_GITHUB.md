# Deploy Movie Explorer Without GitHub

## 🚀 Deployment Options

You can deploy your project directly without pushing to GitHub. Here are the best options:

---

## Option 1: Vercel (Frontend) + Render (Backend) - RECOMMENDED

### Frontend on Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy Frontend:**
   ```bash
   # In project root
   vercel
   ```
   - Follow prompts
   - Select your project
   - Vercel will detect it's a Vite app
   - Deploy!

3. **Update API URLs:**
   After deployment, update `src/pages/Login.jsx` and `src/pages/Register.jsx`:
   ```javascript
   // Change from:
   'http://localhost:5000/api/auth/login'
   // To your backend URL:
   'https://your-backend-url.onrender.com/api/auth/login'
   ```

### Backend on Render

1. **Go to Render:** https://render.com
2. **Sign up/Login**
3. **Create New Web Service:**
   - Connect: Choose "Public Git repository" → Skip (we'll deploy manually)
   - Or use: "Deploy manually"
4. **Upload Backend:**
   - Upload `backend` folder
   - Set build command: `npm install`
   - Set start command: `npm start`
   - Add environment variables:
     ```
     DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
     DB_USER=avnadmin
     DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
     DB_NAME=defaultdb
     DB_PORT=14184
     PORT=5000
     SSL_REJECT_UNAUTHORIZED=false
     ```
5. **Deploy!**

---

## Option 2: Netlify (Frontend) + Railway (Backend)

### Frontend on Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build Frontend:**
   ```bash
   npm run build
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=dist
   ```
   - Follow prompts to login
   - Deploy!

### Backend on Railway

1. **Go to Railway:** https://railway.app
2. **Sign up/Login**
3. **New Project → Deploy from GitHub** (or use Railway CLI)
4. **Or use Railway CLI:**
   ```bash
   npm install -g @railway/cli
   railway login
   railway init
   railway up
   ```

---

## Option 3: Render (Both Frontend & Backend)

### Deploy Both on Render

1. **Frontend:**
   - Create new Static Site
   - Upload `dist` folder (after `npm run build`)
   - Deploy

2. **Backend:**
   - Create new Web Service
   - Upload `backend` folder
   - Set environment variables
   - Deploy

---

## Option 4: VPS/Server Deployment (Full Control)

### Requirements:
- VPS (DigitalOcean, AWS EC2, Linode, etc.)
- Node.js installed
- PM2 for process management

### Steps:

1. **Upload Files:**
   ```bash
   # Use SCP, FTP, or Git
   scp -r movei_explorer user@your-server:/var/www/
   ```

2. **Install Dependencies:**
   ```bash
   ssh user@your-server
   cd /var/www/movei_explorer
   npm install
   cd backend
   npm install
   ```

3. **Set Environment Variables:**
   ```bash
   cd backend
   nano .env
   # Add your database credentials
   ```

4. **Install PM2:**
   ```bash
   npm install -g pm2
   ```

5. **Start Backend:**
   ```bash
   cd backend
   pm2 start server.js --name movie-explorer-backend
   pm2 save
   pm2 startup
   ```

6. **Build & Serve Frontend:**
   ```bash
   cd /var/www/movei_explorer
   npm run build
   # Use nginx or serve with PM2
   pm2 serve dist 3000 --name movie-explorer-frontend --spa
   ```

---

## Option 5: Deploy to Heroku

### Frontend (Heroku Static Buildpack)

1. **Install Heroku CLI:**
   ```bash
   # Download from: https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Create `static.json` in root:**
   ```json
   {
     "root": "dist",
     "clean_urls": true,
     "routes": {
       "/**": "index.html"
     }
   }
   ```

3. **Deploy:**
   ```bash
   heroku create your-app-name
   heroku buildpacks:set https://github.com/heroku/heroku-buildpack-static
   npm run build
   git init
   git add .
   git commit -m "Deploy"
   git push heroku main
   ```

### Backend (Heroku)

1. **Create `Procfile` in backend folder:**
   ```
   web: node server.js
   ```

2. **Deploy:**
   ```bash
   cd backend
   heroku create your-backend-name
   heroku config:set DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
   heroku config:set DB_USER=avnadmin
   heroku config:set DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
   heroku config:set DB_NAME=defaultdb
   heroku config:set DB_PORT=14184
   git init
   git add .
   git commit -m "Deploy backend"
   git push heroku main
   ```

---

## 🔧 Quick Deploy Script

Create `deploy.sh`:

```bash
#!/bin/bash

# Build frontend
echo "Building frontend..."
npm run build

# Deploy frontend to Vercel
echo "Deploying frontend..."
vercel --prod

# Deploy backend to Render (using Render CLI or manual)
echo "Backend deployment instructions:"
echo "1. Go to https://render.com"
echo "2. Create new Web Service"
echo "3. Upload backend folder"
echo "4. Add environment variables"
echo "5. Deploy"
```

---

## 📝 Important Notes

### 1. Update API URLs

After deploying backend, update frontend API URLs:

**In `src/pages/Login.jsx` and `src/pages/Register.jsx`:**

```javascript
// Change from:
const API_URL = 'http://localhost:5000';

// To your deployed backend URL:
const API_URL = 'https://your-backend-url.onrender.com';
```

### 2. CORS Configuration

Make sure backend `server.js` allows your frontend domain:

```javascript
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-frontend-url.vercel.app'],
  credentials: true
}));
```

### 3. Environment Variables

Always set these in your hosting platform:
- `DB_HOST`
- `DB_USER`
- `DB_PASSWORD`
- `DB_NAME`
- `DB_PORT`
- `PORT`

---

## 🎯 Recommended: Vercel + Render

**Why:**
- ✅ Free tier available
- ✅ Easy deployment
- ✅ Automatic SSL
- ✅ Good performance
- ✅ No GitHub required

**Steps:**
1. Deploy frontend to Vercel (5 minutes)
2. Deploy backend to Render (10 minutes)
3. Update API URLs in frontend
4. Done! 🎉

---

## 🆘 Need Help?

Each platform has excellent documentation:
- Vercel: https://vercel.com/docs
- Render: https://render.com/docs
- Netlify: https://docs.netlify.com
- Railway: https://docs.railway.app

# Quick Start Guide

## 🚀 Fast Setup (3 Steps)

### 1. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Start Application

```bash
# Start both frontend and backend
npm run dev:all
```

### 3. Access Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

## ✅ Verify Setup

1. Check backend is running:
   ```bash
   curl http://localhost:5000/api/health
   ```
   Should return: `{"status":"OK","message":"Backend server is running","port":5000}`

2. Open browser to http://localhost:5173
3. Try registering a new account
4. Login and browse movies

## 📋 Complete Command List

```bash
# === INSTALLATION ===
npm install                    # Install frontend deps
cd backend && npm install      # Install backend deps

# === DEVELOPMENT ===
npm run dev:all                # Start both servers (recommended)
npm run dev                    # Start frontend only
cd backend && npm start        # Start backend only

# === PRODUCTION ===
npm run build                  # Build frontend for production
```

## 🔧 Troubleshooting Commands

```bash
# Check if ports are in use
netstat -ano | findstr :5000   # Windows
lsof -i :5000                  # Mac/Linux

# Check Node version
node --version                 # Should be v16+

# Check if backend .env exists
cat backend/.env               # Should show DB credentials

# Test database connection (from backend folder)
cd backend
node -e "import('./db.js')"
```

## 📁 File Locations

- Backend server: `backend/server.js`
- Database config: `backend/db.js`
- Auth routes: `backend/routes/auth.js`
- Environment: `backend/.env`
- Frontend entry: `src/main.jsx`
- Login page: `src/pages/Login.jsx`
- Register page: `src/pages/Register.jsx`

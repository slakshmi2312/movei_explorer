# How to Run Movie Explorer Project

## 🚀 Quick Start (Easiest Method)

### Step 1: Install Dependencies

Open terminal in the project root folder and run:

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Start Both Servers

Run this single command to start both frontend and backend:

```bash
npm run dev:all
```

This will start:
- ✅ Backend server on `http://localhost:5000`
- ✅ Frontend app on `http://localhost:5173`

### Step 3: Open Browser

Open your browser and go to:
**http://localhost:5173**

---

## 📋 Alternative: Run Servers Separately

If you prefer to run them in separate terminals:

### Terminal 1 - Backend Server

```bash
cd backend
npm start
```

You should see:
```
🚀 Backend server running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api/auth
✅ Database connected successfully
📊 Connected to: mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com:14184
✅ Users table ready
```

### Terminal 2 - Frontend App

```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

---

## ✅ Verify Everything is Working

### 1. Check Backend Health

Open browser or use curl:
```
http://localhost:5000/api/health
```

Should return:
```json
{
  "status": "OK",
  "message": "Backend server is running",
  "port": 5000
}
```

### 2. Test Frontend

Go to: **http://localhost:5173**

You should see the login page.

### 3. Test Database Connection

```bash
cd backend
npm run test-db
```

Should show: `✅ Connection successful!`

---

## 🎯 Using the Application

### 1. Register a New Account

1. Go to: http://localhost:5173/register
2. Fill in the form:
   - Username (any username)
   - Email (valid email format)
   - Phone (optional)
   - Password (any password)
   - Confirm Password
3. Click "Create Account"
4. You'll be redirected to the movie explorer

### 2. Login

1. Go to: http://localhost:5173/login
2. Enter your username and password
3. Click "Sign In"
4. You'll be redirected to the movie explorer

### 3. Browse Movies

After login, you can:
- Browse trending movies
- See top rated movies
- Explore different genres
- View movie details on hover

---

## 🐛 Troubleshooting

### Backend Won't Start

**Error: Database connection failed**

1. Check if `.env` file exists in `backend/` folder
2. Verify database credentials are correct
3. Test connection: `cd backend && npm run test-db`

**Error: Port 5000 already in use**

Change port in `backend/.env`:
```env
PORT=5001
```

Then update frontend API URLs in:
- `src/pages/Login.jsx` (change port 5000 to 5001)
- `src/pages/Register.jsx` (change port 5000 to 5001)

### Frontend Won't Start

**Error: Port 5173 already in use**

Vite will automatically use the next available port (5174, 5175, etc.)

**Error: Cannot connect to backend**

1. Make sure backend is running on port 5000
2. Check browser console for errors
3. Verify API URLs in Login.jsx and Register.jsx

### Database Connection Issues

Run the test script:
```bash
cd backend
npm run test-db
```

Check the error message and follow the troubleshooting steps shown.

---

## 📝 Complete Command Reference

```bash
# === INSTALLATION ===
npm install                    # Install frontend dependencies
cd backend && npm install      # Install backend dependencies

# === DEVELOPMENT ===
npm run dev:all               # Start both servers (RECOMMENDED)
npm run dev                   # Start frontend only
cd backend && npm start       # Start backend only

# === TESTING ===
cd backend && npm run test-db  # Test database connection

# === PRODUCTION ===
npm run build                 # Build frontend for production
```

---

## 🎉 Success Indicators

When everything is working correctly, you should see:

**Backend Terminal:**
```
🚀 Backend server running on http://localhost:5000
📡 API endpoints available at http://localhost:5000/api/auth
✅ Database connected successfully
📊 Connected to: mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com:14184
✅ Users table ready
```

**Frontend Terminal:**
```
VITE v5.x.x  ready in xxx ms
➜  Local:   http://localhost:5173/
```

**Browser:**
- Login/Register page loads correctly
- Can create account successfully
- Can login successfully
- Movie explorer page shows after login

---

## 💡 Tips

1. **Keep both terminals open** - Backend and frontend need to run simultaneously
2. **Check terminal output** - Error messages will help identify issues
3. **Use browser console** - Press F12 to see frontend errors
4. **Test database first** - Run `npm run test-db` if having connection issues

---

## 🆘 Still Having Issues?

1. Check `backend/TROUBLESHOOTING.md` for detailed solutions
2. Verify `.env` file exists in `backend/` folder
3. Ensure Node.js version is 16 or higher: `node --version`
4. Check if ports 5000 and 5173 are available

# Setup Instructions - Movie Explorer

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Aiven MySQL database access

## Step-by-Step Setup

### 1. Install Root Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 3. Verify Environment Variables

The `.env` file is already created in `backend/.env` with your database credentials. Verify it contains:

```
DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
DB_NAME=defaultdb
DB_PORT=3306
PORT=5000
```

### 4. Start the Application

#### Option A: Run Both Frontend and Backend Together

```bash
npm run dev:all
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:5173`

#### Option B: Run Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 5. Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

## Testing the Application

1. **Register a new account:**
   - Go to http://localhost:5173/register
   - Fill in: Username, Email, Phone (optional), Password
   - Click "Create Account"

2. **Login:**
   - Go to http://localhost:5173/login
   - Enter Username and Password
   - Click "Sign In"

3. **Browse Movies:**
   - After login, you'll be redirected to the movie explorer
   - Browse trending, popular, and genre-based movies

## Troubleshooting

### Backend Not Starting
- Check if port 5000 is available
- Verify `.env` file exists in `backend/` folder
- Check database credentials are correct
- Ensure MySQL database is running on Aiven

### Frontend Not Connecting to Backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure both servers are running

### Database Connection Error
- Verify Aiven MySQL instance is running
- Check database credentials in `backend/.env`
- Ensure network allows connection to Aiven

### Port Already in Use
- Change `PORT` in `backend/.env` to a different port
- Update API URLs in frontend files if port changed

## Project Commands

```bash
# Install all dependencies
npm install
cd backend && npm install && cd ..

# Start backend only
cd backend && npm start

# Start frontend only
npm run dev

# Start both (recommended)
npm run dev:all

# Build for production
npm run build
```

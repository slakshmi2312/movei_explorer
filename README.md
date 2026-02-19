# Movie Explorer - Full Stack Application

A Netflix-inspired movie explorer application with user authentication, built with React frontend and Node.js/Express backend.

## 🚀 Features

- 🎬 Netflix-style UI with beautiful movie browsing
- 🔐 User Registration & Login with MySQL database
- 🔒 Protected routes requiring authentication
- 📺 Multiple movie categories (Trending, Top Rated, Popular, etc.)
- 🎭 Hero section with featured movie
- 📱 Responsive design
- 💾 Secure password hashing with bcrypt

## 📁 Project Structure

```
movie-explorer/
├── backend/                 # Backend server
│   ├── .env               # Database credentials (auto-created)
│   ├── package.json       # Backend dependencies
│   ├── server.js          # Express server
│   ├── db.js              # Database connection & setup
│   └── routes/
│       └── auth.js        # Auth routes (register/login)
│
├── src/                    # Frontend React app
│   ├── components/        # React components
│   ├── pages/             # Login & Register pages
│   ├── services/          # API services
│   └── App.jsx            # Main app component
│
└── package.json           # Root package.json
```

## 🛠️ Installation & Setup

### Step 1: Install Dependencies

```bash
# Install root dependencies (frontend)
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Environment Variables

The `.env` file is already created in `backend/.env` with your Aiven MySQL credentials:

```env
DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
DB_NAME=defaultdb
DB_PORT=3306
PORT=5000
```

### Step 3: Start the Application

#### Option A: Run Both Together (Recommended)

```bash
npm run dev:all
```

This starts:
- Backend on `http://localhost:5000`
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

## 📡 API Endpoints

### Backend (Port 5000)

- **POST** `/api/auth/register`
  ```json
  {
    "username": "john_doe",
    "email": "john@example.com",
    "phone": "1234567890",
    "password": "password123"
  }
  ```

- **POST** `/api/auth/login`
  ```json
  {
    "username": "john_doe",
    "password": "password123"
  }
  ```

- **GET** `/api/health` - Health check endpoint

## 🗄️ Database Schema

The `users` table is automatically created on first connection:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🔐 Authentication Flow

1. **Registration:** User creates account → Data stored in MySQL → Password hashed with bcrypt
2. **Login:** User enters credentials → Verified against database → Session stored in localStorage
3. **Protected Routes:** Check localStorage for authentication → Redirect to login if not authenticated

## 🎯 Usage

1. **Register:** Go to `/register` and create an account
2. **Login:** Go to `/login` and sign in
3. **Browse Movies:** After login, access the movie explorer homepage
4. **Logout:** Click logout button in navbar

## 📦 Technologies Used

### Frontend
- React 18
- React Router DOM
- Vite
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express
- MySQL2
- bcryptjs
- CORS
- dotenv

### Database
- Aiven MySQL (Cloud-hosted)

## 🐛 Troubleshooting

### Backend won't start
- Check if port 5000 is available
- Verify `.env` file exists in `backend/` folder
- Check database credentials

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check browser console for errors
- Verify CORS is enabled

### Database connection error
- Verify Aiven MySQL instance is running
- Check credentials in `backend/.env`
- Ensure network allows connection to Aiven

## 📝 Available Scripts

```bash
# Frontend development
npm run dev

# Backend development
cd backend && npm start

# Run both together
npm run dev:all

# Build for production
npm run build
```

## 🔒 Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- Protected routes with authentication check
- Secure database connection with SSL
- Environment variables for sensitive data

## 📄 License

This project is open source and available for personal use.

# Setup Guide - Movie Explorer

## Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Database Password

1. Go to your Aiven dashboard
2. Find your MySQL service
3. Click "Show" next to the password field to reveal it
4. Copy the password

### Step 3: Create .env File

Create a `.env` file in the root directory with:
```
DB_PASSWORD=your_aiven_password_here
PORT=3001
```

**Important:** Replace `your_aiven_password_here` with your actual Aiven MySQL password.

### Step 4: Start the Application

Run both frontend and backend:
```bash
npm run dev:all
```

Or run them separately:

**Terminal 1 (Backend):**
```bash
npm run server
```

**Terminal 2 (Frontend):**
```bash
npm run dev
```

### Step 5: Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## First Time Setup

1. **Register a new account:**
   - Go to http://localhost:5173/register
   - Fill in:
     - User ID (unique identifier)
     - Username (your display name)
     - Email
     - Phone Number (optional)
     - Password (min 6 characters)
   - Click "Create Account"

2. **Login:**
   - Go to http://localhost:5173/login
   - Enter your User ID and Password
   - Click "Sign In"

3. **Browse Movies:**
   - After login, you'll see the Netflix-style movie explorer
   - Browse trending, popular, and genre-based movies

## Troubleshooting

### Database Connection Error
- Make sure `.env` file exists and has `DB_PASSWORD` set
- Verify your Aiven MySQL instance is running
- Check that the host, port, and database name are correct

### Port Already in Use
- Change `PORT` in `.env` to a different port (e.g., 3002)
- Update API URLs in `src/pages/Login.jsx` and `src/pages/Register.jsx` if you change the port

### Module Not Found Errors
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then run `npm install`

### CORS Errors
- Make sure backend server is running on port 3001
- Check that frontend is making requests to `http://localhost:3001`

## Database Schema

The application automatically creates a `users` table with:
- `id` - Auto-increment primary key
- `user_id` - Unique user identifier
- `username` - Display name
- `email` - Unique email address
- `phone_number` - Optional phone number
- `password` - Hashed password (bcrypt)
- `created_at` - Registration timestamp
- `updated_at` - Last update timestamp

## Security Notes

- Passwords are hashed using bcrypt before storage
- Never commit `.env` file to version control
- Use environment variables for sensitive data
- SSL connection is required for database

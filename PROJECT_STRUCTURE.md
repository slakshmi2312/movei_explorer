# Movie Explorer - Project Structure

## Folder Structure

```
movie-explorer/
├── backend/                    # Backend server folder
│   ├── .env                   # Environment variables (DB credentials)
│   ├── package.json           # Backend dependencies
│   ├── server.js              # Main server file
│   ├── db.js                  # Database connection & table creation
│   └── routes/
│       └── auth.js            # Authentication routes (register/login)
│
├── src/                       # Frontend React application
│   ├── components/            # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── MovieRow.jsx
│   │   └── ProtectedRoute.jsx
│   ├── pages/                 # Page components
│   │   ├── Login.jsx          # Login page
│   │   └── Register.jsx       # Registration page
│   ├── services/              # API services
│   │   └── tmdb.js           # TMDB API integration
│   ├── config/               # Configuration files
│   │   └── api.js            # API configuration
│   ├── App.jsx               # Main app component
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
│
├── package.json              # Root package.json (frontend)
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
├── index.html                # HTML entry point
└── README.md                 # Project documentation
```

## Database Schema

### users table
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

## API Endpoints

### Backend (Port 5000)

- **POST** `/api/auth/register`
  - Body: `{ username, email, phone, password }`
  - Response: `{ success: true, message, user }`

- **POST** `/api/auth/login`
  - Body: `{ username, password }`
  - Response: `{ success: true, message, user }`

- **GET** `/api/health`
  - Health check endpoint

## Environment Variables

### backend/.env
```
DB_HOST=mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com
DB_USER=avnadmin
DB_PASSWORD=AVNS_GpbmmzqC-0sku2EBj4e
DB_NAME=defaultdb
DB_PORT=3306
PORT=5000
```

## Authentication Flow

1. User registers → Data stored in MySQL database
2. User logs in → Credentials verified → Session stored in localStorage
3. Protected routes check localStorage for authentication
4. If not authenticated → Redirect to login page

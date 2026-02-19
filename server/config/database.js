import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database configuration from Aiven
const dbConfig = {
  host: 'mysql-38d40bfd-slakshmi-92c7.b.aivencloud.com',
  port: 14184,
  user: 'avnadmin',
  password: process.env.DB_PASSWORD || '', // Will be set via environment variable
  database: 'defaultdb',
  ssl: {
    rejectUnauthorized: true,
    // If you have a CA certificate file, uncomment and provide the path:
    // ca: fs.readFileSync(path.join(__dirname, '../certs/ca.pem')),
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
};

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test connection
pool.getConnection()
  .then((connection) => {
    console.log('Database connected successfully');
    connection.release();
    
    // Create users table if it doesn't exist
    createUsersTable();
  })
  .catch((error) => {
    console.error('Database connection error:', error.message);
    console.error('Please make sure DB_PASSWORD is set in .env file');
  });

// Create users table
async function createUsersTable() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id VARCHAR(50) UNIQUE NOT NULL,
      username VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone_number VARCHAR(20),
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_user_id (user_id),
      INDEX idx_email (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  try {
    const [result] = await pool.execute(createTableQuery);
    console.log('Users table ready');
  } catch (error) {
    console.error('Error creating users table:', error);
  }
}

export default pool;

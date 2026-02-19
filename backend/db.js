import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

// Database configuration for Aiven MySQL
// Aiven requires SSL connections
const dbConfig = {
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT) || 14184,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    // Aiven MySQL requires SSL but may not need strict certificate validation
    rejectUnauthorized: process.env.SSL_REJECT_UNAUTHORIZED !== 'false',
  },
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  connectTimeout: 60000,
};

// Log configuration (without password)
console.log('🔧 Database Configuration:');
console.log('  Host:', dbConfig.host);
console.log('  Port:', dbConfig.port);
console.log('  User:', dbConfig.user);
console.log('  Database:', dbConfig.database);
console.log('  SSL:', dbConfig.ssl ? 'Enabled' : 'Disabled');
console.log('');

// Create connection pool
const pool = mysql.createPool(dbConfig);

// Test connection and create table
async function initializeDatabase() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    console.log(`📊 Connected to: ${process.env.DB_HOST}:${process.env.DB_PORT}`);
    connection.release();
    
    // Create users table if it doesn't exist
    await createUsersTable();
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    console.error('Error code:', error.code);
    console.error('\n🔍 Troubleshooting steps:');
    console.error('1. Check if DB_HOST is correct:', process.env.DB_HOST);
    console.error('2. Check if DB_PORT is correct:', process.env.DB_PORT);
    console.error('3. Verify DB_USER:', process.env.DB_USER);
    console.error('4. Verify DB_NAME:', process.env.DB_NAME);
    console.error('5. Check if DB_PASSWORD is set correctly');
    console.error('6. Ensure Aiven MySQL instance is running');
    console.error('7. Check network/firewall settings\n');
  }
}

// Initialize database connection
initializeDatabase();

// Create users table
async function createUsersTable() {
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) UNIQUE NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      phone VARCHAR(20),
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_username (username),
      INDEX idx_email (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `;

  try {
    await pool.execute(createTableQuery);
    console.log('✅ Users table ready');
  } catch (error) {
    console.error('❌ Error creating users table:', error.message);
  }
}

export default pool;

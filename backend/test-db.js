// Test database connection script
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

async function testConnection() {
  console.log('🔍 Testing database connection...\n');
  
  console.log('Configuration:');
  console.log('  Host:', process.env.DB_HOST);
  console.log('  Port:', process.env.DB_PORT);
  console.log('  User:', process.env.DB_USER);
  console.log('  Database:', process.env.DB_NAME);
  console.log('  Password:', process.env.DB_PASSWORD ? '***' : 'NOT SET');
  console.log('');

  const dbConfig = {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT) || 14184,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
      rejectUnauthorized: process.env.SSL_REJECT_UNAUTHORIZED !== 'false',
    },
    connectTimeout: 60000,
  };
  
  console.log('SSL Config:', dbConfig.ssl);
  console.log('');

  try {
    console.log('Attempting connection...');
    const connection = await mysql.createConnection(dbConfig);
    console.log('✅ Connection successful!');
    
    // Test query
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('✅ Query test successful:', rows);
    
    // Check if users table exists
    const [tables] = await connection.execute(
      "SHOW TABLES LIKE 'users'"
    );
    if (tables.length > 0) {
      console.log('✅ Users table exists');
    } else {
      console.log('⚠️  Users table does not exist (will be created on server start)');
    }
    
    await connection.end();
    console.log('\n✅ All tests passed!');
  } catch (error) {
    console.error('\n❌ Connection failed!');
    console.error('Error:', error.message);
    console.error('Error code:', error.code);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('\n💡 Possible issues:');
      console.error('  - Wrong port number');
      console.error('  - Database server is not running');
      console.error('  - Firewall blocking connection');
    } else if (error.code === 'ER_ACCESS_DENIED') {
      console.error('\n💡 Possible issues:');
      console.error('  - Wrong username or password');
      console.error('  - User does not have access to database');
    } else if (error.code === 'ENOTFOUND') {
      console.error('\n💡 Possible issues:');
      console.error('  - Wrong hostname');
      console.error('  - DNS resolution failed');
    } else if (error.message.includes('SSL')) {
      console.error('\n💡 SSL connection issue');
      console.error('  - Aiven requires SSL connections');
    }
  }
}

testConnection();

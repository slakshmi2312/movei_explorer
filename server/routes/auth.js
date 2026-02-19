import express from 'express';
import bcrypt from 'bcryptjs';
import pool from '../config/database.js';

const router = express.Router();

// Registration endpoint
router.post('/register', async (req, res) => {
  try {
    const { user_id, username, email, phone_number, password } = req.body;

    // Validation - only check that required fields are provided (no format restrictions)
    if (!user_id || user_id.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'User ID is required' 
      });
    }
    if (!username || username.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Username is required' 
      });
    }
    if (!email || email.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Email is required' 
      });
    }
    // Basic email format check
    if (!email.includes('@') || !email.includes('.')) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please enter a valid email address' 
      });
    }
    if (!password || password.trim() === '') {
      return res.status(400).json({ 
        success: false, 
        message: 'Password is required' 
      });
    }
    
    // Phone number validation (if provided)
    if (phone_number && phone_number.trim() !== '') {
      // Basic phone validation - you can add more specific validation here
      // For now, just ensure it's not empty if provided
    }

    // Check if user_id or email already exists
    const [existingUsers] = await pool.execute(
      'SELECT user_id, email FROM users WHERE user_id = ? OR email = ?',
      [user_id, email]
    );

    if (existingUsers.length > 0) {
      const existing = existingUsers[0];
      if (existing.user_id === user_id) {
        return res.status(400).json({ 
          success: false, 
          message: 'User ID already exists' 
        });
      }
      if (existing.email === email) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already registered' 
        });
      }
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert user into database
    const [result] = await pool.execute(
      'INSERT INTO users (user_id, username, email, phone_number, password) VALUES (?, ?, ?, ?, ?)',
      [user_id, username, email, phone_number || null, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: result.insertId,
        user_id,
        username,
        email,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle specific database errors
    if (error.code === 'ER_DUP_ENTRY') {
      if (error.sqlMessage.includes('user_id')) {
        return res.status(400).json({
          success: false,
          message: 'User ID already exists. Please choose a different one.',
        });
      }
      if (error.sqlMessage.includes('email')) {
        return res.status(400).json({
          success: false,
          message: 'Email already registered. Please use a different email.',
        });
      }
    }
    
    // More detailed error message
    let errorMessage = 'Error registering user. Please try again.';
    if (error.message) {
      if (error.message.includes('ECONNREFUSED') || error.message.includes('connect')) {
        errorMessage = 'Database connection failed. Please check your database configuration and ensure DB_PASSWORD is set in .env file.';
      } else if (error.message.includes('ER_ACCESS_DENIED')) {
        errorMessage = 'Database access denied. Please check your database credentials.';
      } else {
        errorMessage = `Registration error: ${error.message}`;
      }
    }
    
    res.status(500).json({
      success: false,
      message: errorMessage,
      error: process.env.NODE_ENV === 'development' ? error.message : undefined,
    });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { user_id, password } = req.body;

    // Validation
    if (!user_id || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide user_id and password',
      });
    }

    // Find user by user_id
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE user_id = ?',
      [user_id]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid user_id or password',
      });
    }

    const user = users[0];

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid user_id or password',
      });
    }

    // Return user data (excluding password)
    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        user_id: user.user_id,
        username: user.username,
        email: user.email,
        phone_number: user.phone_number,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during login',
      error: error.message,
    });
  }
});

export default router;

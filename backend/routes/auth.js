import express from 'express';
import bcrypt from 'bcryptjs';
import pool from '../db.js';

const router = express.Router();

// Registration endpoint
router.post('/register', async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    // Validation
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

    // Check if username or email already exists
    const [existingUsers] = await pool.execute(
      'SELECT username, email FROM users WHERE username = ? OR email = ?',
      [username, email]
    );

    if (existingUsers.length > 0) {
      const existing = existingUsers[0];
      if (existing.username === username) {
        return res.status(400).json({ 
          success: false, 
          message: 'Username already exists. Please choose a different one.' 
        });
      }
      if (existing.email === email) {
        return res.status(400).json({ 
          success: false, 
          message: 'Email already registered. Please use a different email.' 
        });
      }
    }

    // Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Insert user into database
    const [result] = await pool.execute(
      'INSERT INTO users (username, email, phone, password) VALUES (?, ?, ?, ?)',
      [username, email, phone || null, hashedPassword]
    );

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: result.insertId,
        username,
        email,
        phone: phone || null,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    
    // Handle specific database errors
    if (error.code === 'ER_DUP_ENTRY') {
      if (error.sqlMessage.includes('username')) {
        return res.status(400).json({
          success: false,
          message: 'Username already exists. Please choose a different one.',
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
        errorMessage = 'Database connection failed. Please check your database configuration.';
      } else if (error.message.includes('ER_ACCESS_DENIED')) {
        errorMessage = 'Database access denied. Please check your database credentials.';
      } else {
        errorMessage = `Registration error: ${error.message}`;
      }
    }
    
    res.status(500).json({
      success: false,
      message: errorMessage,
    });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validation
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide username and password',
      });
    }

    // Find user by username
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );

    if (users.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    const user = users[0];

    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    // Return user data (excluding password)
    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Error during login. Please try again.',
      error: error.message,
    });
  }
});

export default router;

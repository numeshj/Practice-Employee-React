const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { pool, testConnection, initializeDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 4000; // fixed default port

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
const startServer = async () => {
  const isConnected = await testConnection();
  if (isConnected) {
    await initializeDatabase();
  }

  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📊 Database: ${isConnected ? 'Connected' : 'Disconnected'}`);
    console.log(`\n📋 API Endpoints:`);
  console.log(`GET    /api/employees`);
    console.log(`GET    /api/employees/:id`);
    console.log(`POST   /api/employees`);
    console.log(`PUT    /api/employees/:id`);
    console.log(`DELETE /api/employees/:id`);
    console.log(`GET    /api/health`);
  console.log(`POST   /api/auth/login`);
  console.log(`GET    /api/auth/me`);
  console.log(`POST   /api/auth/register`);
  });
};

startServer().catch(console.error);

// Routes

// GET /api/employees - Get all employees
app.get('/api/employees', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT id, name, email, username, position, created_at, updated_at FROM employees ORDER BY id');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching employees:', error);
    res.status(500).json({ message: 'Failed to fetch employees' });
  }
});

// GET /api/employees/:id - Get a specific employee
app.get('/api/employees/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
  const [rows] = await pool.execute('SELECT id, name, email, username, position, created_at, updated_at FROM employees WHERE id = ?', [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error fetching employee:', error);
    res.status(500).json({ message: 'Failed to fetch employee' });
  }
});

// Helpers
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';
const signToken = (user) => jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '2h' });

// Helper to shape user payload
const shapeUser = (row) => ({ id: row.id, username: row.username, name: row.name, email: row.email, position: row.position });

// POST /api/employees - Create a new employee
app.post('/api/employees', async (req, res) => {
  try {
    const { name, email, username, password, position } = req.body;

    if (!name || !email || !username || !password || !position) {
      return res.status(400).json({ message: 'Name, email, username, password, and position are required' });
    }

    // Uniqueness checks
    const [emailExisting] = await pool.execute('SELECT id FROM employees WHERE email = ?', [email]);
    if (emailExisting.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const [userExisting] = await pool.execute('SELECT id FROM employees WHERE username = ?', [username]);
    if (userExisting.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

  // Hash password with bcrypt
  const passwordHash = await bcrypt.hash(password, 10);

    const [result] = await pool.execute(
      'INSERT INTO employees (name, email, username, password_hash, position) VALUES (?, ?, ?, ?, ?)',
      [name, email, username, passwordHash, position]
    );

    const [newEmployee] = await pool.execute('SELECT id, name, email, username, position, created_at, updated_at FROM employees WHERE id = ?', [result.insertId]);
    res.status(201).json(newEmployee[0]);
  } catch (error) {
    console.error('Error creating employee:', error);
    res.status(500).json({ message: 'Failed to create employee' });
  }
});

// POST /api/auth/register - create a new user (employee) & return token
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, username, password, position } = req.body;
    if (!name || !email || !username || !password || !position) {
      return res.status(400).json({ message: 'Name, email, username, password and position are required' });
    }
    // Uniqueness checks
    const [emailExisting] = await pool.execute('SELECT id FROM employees WHERE email = ?', [email]);
    if (emailExisting.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const [userExisting] = await pool.execute('SELECT id FROM employees WHERE username = ?', [username]);
    if (userExisting.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO employees (name, email, username, password_hash, position) VALUES (?, ?, ?, ?, ?)',
      [name, email, username, passwordHash, position]
    );
    const [rows] = await pool.execute('SELECT id, username, name, email, position FROM employees WHERE id = ?', [result.insertId]);
    const user = rows[0];
    const token = signToken(user);
    res.status(201).json({ token, user: shapeUser(user) });
  } catch (e) {
    console.error('Registration error', e);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// PUT /api/employees/:id - Update an employee
app.put('/api/employees/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email, username, password, position } = req.body;

    if (!name || !email || !username || !position) {
      return res.status(400).json({ message: 'Name, email, username, and position are required' });
    }

    const [existing] = await pool.execute('SELECT id FROM employees WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const [emailCheck] = await pool.execute('SELECT id FROM employees WHERE email = ? AND id != ?', [email, id]);
    if (emailCheck.length > 0) {
      return res.status(400).json({ message: 'Email already exists' });
    }
    const [userCheck] = await pool.execute('SELECT id FROM employees WHERE username = ? AND id != ?', [username, id]);
    if (userCheck.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    let passwordPart = '';
    const params = [name, email, username, position, id];
    if (password) {
      const passwordHash = await bcrypt.hash(password, 10);
      passwordPart = ', password_hash = ?';
      params.splice(4, 0, passwordHash); // insert before id
    }

    await pool.execute(
      `UPDATE employees SET name = ?, email = ?, username = ?, position = ?${passwordPart} WHERE id = ?`,
      params
    );

    const [updatedEmployee] = await pool.execute('SELECT id, name, email, username, position, created_at, updated_at FROM employees WHERE id = ?', [id]);
    res.json(updatedEmployee[0]);
  } catch (error) {
    console.error('Error updating employee:', error);
    res.status(500).json({ message: 'Failed to update employee' });
  }
});

// DELETE /api/employees/:id - Delete an employee
app.delete('/api/employees/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    // Check if employee exists
    const [existing] = await pool.execute('SELECT * FROM employees WHERE id = ?', [id]);
    if (existing.length === 0) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    // Delete employee
    await pool.execute('DELETE FROM employees WHERE id = ?', [id]);

    res.json({
      message: 'Employee deleted successfully',
      employee: existing[0]
    });
  } catch (error) {
    console.error('Error deleting employee:', error);
    res.status(500).json({ message: 'Failed to delete employee' });
  }
});

// POST /api/auth/login - authenticate by username & password
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }
    const [rows] = await pool.execute('SELECT id, username, password_hash, name, email, position FROM employees WHERE username = ?', [username]);
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const user = rows[0];
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
  const token = signToken(user);
  res.json({ token, user: shapeUser(user) });
  } catch (e) {
    console.error('Login error', e);
    res.status(500).json({ message: 'Login failed' });
  }
});

// POST /api/auth/register - public registration
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, username, password, position } = req.body;
    if (!name || !email || !username || !password || !position) {
      return res.status(400).json({ message: 'All fields required' });
    }
    const [emailExisting] = await pool.execute('SELECT id FROM employees WHERE email = ?', [email]);
    if (emailExisting.length) return res.status(400).json({ message: 'Email already in use' });
    const [userExisting] = await pool.execute('SELECT id FROM employees WHERE username = ?', [username]);
    if (userExisting.length) return res.status(400).json({ message: 'Username already in use' });
    const passwordHash = await bcrypt.hash(password, 10);
    const [result] = await pool.execute(
      'INSERT INTO employees (name, email, username, password_hash, position) VALUES (?, ?, ?, ?, ?)',
      [name, email, username, passwordHash, position]
    );
    const [rows] = await pool.execute('SELECT id, name, email, username, position, created_at, updated_at FROM employees WHERE id = ?', [result.insertId]);
    const user = rows[0];
    const token = signToken(user);
    res.status(201).json({ token, user });
  } catch (e) {
    console.error('Register error', e);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// GET /api/auth/me - get current user from token
app.get('/api/auth/me', async (req, res) => {
  try {
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'Missing token' });
    let payload;
    try {
      payload = jwt.verify(token, JWT_SECRET);
    } catch (e) {
      return res.status(401).json({ message: 'Invalid token' });
    }
    const [rows] = await pool.execute('SELECT id, username, name, email, position, created_at, updated_at FROM employees WHERE id = ?', [payload.id]);
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (e) {
    console.error('Auth me error', e);
    res.status(500).json({ message: 'Failed to get user' });
  }
});

// Health check endpoint
app.get('/api/health', async (req, res) => {
  try {
    // Test database connection
    await pool.execute('SELECT 1');
    res.json({
      status: 'OK',
      message: 'Server and database are running',
      database: 'Connected'
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: 'Database connection failed',
      database: 'Disconnected'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const express = require('express');
const cors = require('cors');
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

    // Simple hash placeholder (DO NOT use in production; use bcrypt instead)
    const crypto = require('crypto');
    const passwordHash = crypto.createHash('sha256').update(password).digest('hex');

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
      const crypto = require('crypto');
      const passwordHash = crypto.createHash('sha256').update(password).digest('hex');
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

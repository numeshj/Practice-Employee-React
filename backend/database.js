const mysql = require('mysql2/promise');

const DB_NAME = 'practice-employee'; // contains hyphen, always wrap in backticks when used in SQL

// Base config without database (needed to create DB if missing)
const baseConfig = {
  host: 'localhost',
  user: 'root',
  password: '228646',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool; // will be assigned after ensuring DB exists

// Ensure database exists (create if missing) then create pool bound to it
const ensureDatabase = async () => {
  const tmp = await mysql.createConnection({ ...baseConfig });
  try {
    await tmp.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✅ Database '${DB_NAME}' ready`);
  } finally {
    await tmp.end();
  }
  pool = mysql.createPool({ ...baseConfig, database: DB_NAME });
};

// Test database connection
const testConnection = async () => {
  try {
    if (!pool) await ensureDatabase();
    const connection = await pool.getConnection();
    console.log('✅ Database connected successfully');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    return false;
  }
};

// Initialize database and tables
const initializeDatabase = async () => {
  try {
    if (!pool) await ensureDatabase();
    const connection = await pool.getConnection();

    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS employees (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        username VARCHAR(100) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        position VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_employees_email (email),
        INDEX idx_employees_username (username)
      ) ENGINE=InnoDB
    `;

    await connection.execute(createTableQuery);
    console.log('✅ Employees table created/verified');

    // Ensure new columns exist if table was created previously (migration-lite)
    const [existingCols] = await connection.execute(`
      SELECT COLUMN_NAME FROM information_schema.COLUMNS
      WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'employees'
    `, [DB_NAME]);
    const colNames = existingCols.map(c => c.COLUMN_NAME);
    const alterStatements = [];
    const needUsername = !colNames.includes('username');
    const needPasswordHash = !colNames.includes('password_hash');
    if (needUsername) {
      await connection.execute(`ALTER TABLE employees ADD COLUMN username VARCHAR(100) NULL AFTER email`);
      console.log('✅ Added nullable username column');
      // Fill usernames from email prefix
      const [allRows] = await connection.execute('SELECT id, email FROM employees');
      for (const r of allRows) {
        const base = r.email.split('@')[0].substring(0, 20) || 'user';
        // ensure uniqueness
        let candidate = base;
        let counter = 1;
        // check existing chosen usernames in DB
        // (Simplistic approach; collisions minimal for small dataset)
        let [exists] = await connection.execute('SELECT id FROM employees WHERE username = ?', [candidate]);
        while (exists.length) {
          candidate = `${base}${counter++}`;
          [exists] = await connection.execute('SELECT id FROM employees WHERE username = ?', [candidate]);
        }
        await connection.execute('UPDATE employees SET username = ? WHERE id = ?', [candidate, r.id]);
      }
      await connection.execute('ALTER TABLE employees MODIFY username VARCHAR(100) NOT NULL UNIQUE');
      console.log('✅ Backfilled and constrained username column');
    }
    if (needPasswordHash) {
      await connection.execute(`ALTER TABLE employees ADD COLUMN password_hash VARCHAR(255) NULL AFTER username`);
      console.log('✅ Added nullable password_hash column');
      const defaultHash = '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK';
      await connection.execute('UPDATE employees SET password_hash = ? WHERE password_hash IS NULL', [defaultHash]);
      await connection.execute('ALTER TABLE employees MODIFY password_hash VARCHAR(255) NOT NULL');
      console.log('✅ Backfilled and constrained password_hash column');
    }

    const [rows] = await connection.execute('SELECT COUNT(*) as count FROM employees');
    // Pre-hashed bcrypt password for 'Password123!' (10 rounds)
    const defaultSeedPasswordHash = '$2b$10$2mYp6z8VnVnQ1l7Fz5cCLeYJqvYwWv5zP7W6wQbY8M9QvfiYkPTXK';

    if (rows[0].count === 0) {
      await connection.query(
        'INSERT INTO employees (name, email, username, password_hash, position) VALUES ?',[ [
          ['John Doe', 'john@example.com', 'john', defaultSeedPasswordHash, 'Developer'],
          ['Jane Smith', 'jane@example.com', 'jane', defaultSeedPasswordHash, 'Designer'],
          ['Bob Johnson', 'bob@example.com', 'bob', defaultSeedPasswordHash, 'Manager']
        ] ]
      );
      console.log('✅ Seeded initial 3 employees');
    }

    // Top up to 50 demo employees if fewer exist
    if (rows[0].count < 50) {
      const target = 50;
      const additionalEmployees = [
        ['John Doe', 'john.doe@example.com', 'john.doe', 'Developer'],
        ['Jane Smith', 'jane.smith@example.com', 'jane.smith', 'Designer'],
        ['Robert Johnson', 'robert.johnson@example.com', 'robert', 'Manager'],
        ['Emily Davis', 'emily.davis@example.com', 'emily', 'QA Engineer'],
        ['Michael Wilson', 'michael.wilson@example.com', 'michael', 'Developer'],
        ['Sarah Brown', 'sarah.brown@example.com', 'sarah', 'UI/UX Designer'],
        ['David Jones', 'david.jones@example.com', 'david', 'Product Owner'],
        ['Laura Garcia', 'laura.garcia@example.com', 'laura', 'Scrum Master'],
        ['Daniel Martinez', 'daniel.martinez@example.com', 'daniel', 'Developer'],
        ['Olivia Hernandez', 'olivia.hernandez@example.com', 'olivia', 'Business Analyst'],
        ['James Lopez', 'james.lopez@example.com', 'james', 'Developer'],
        ['Sophia Gonzalez', 'sophia.gonzalez@example.com', 'sophia', 'QA Engineer'],
        ['Christopher Perez', 'christopher.perez@example.com', 'chrisp', 'DevOps Engineer'],
        ['Isabella Thompson', 'isabella.thompson@example.com', 'isabella', 'Designer'],
        ['Matthew White', 'matthew.white@example.com', 'matthew', 'Developer'],
        ['Ava Lee', 'ava.lee@example.com', 'ava', 'QA Engineer'],
        ['Ethan Walker', 'ethan.walker@example.com', 'ethan', 'Developer'],
        ['Mia Hall', 'mia.hall@example.com', 'mia', 'Support Engineer'],
        ['Alexander Allen', 'alexander.allen@example.com', 'alexander', 'Developer'],
        ['Charlotte Young', 'charlotte.young@example.com', 'charlotte', 'Designer'],
        ['Henry King', 'henry.king@example.com', 'henry', 'Developer'],
        ['Amelia Wright', 'amelia.wright@example.com', 'amelia', 'Business Analyst'],
        ['Logan Scott', 'logan.scott@example.com', 'logan', 'Developer'],
        ['Harper Green', 'harper.green@example.com', 'harper', 'QA Engineer'],
        ['Jackson Baker', 'jackson.baker@example.com', 'jackson', 'Developer'],
        ['Evelyn Nelson', 'evelyn.nelson@example.com', 'evelyn', 'Designer'],
        ['Sebastian Carter', 'sebastian.carter@example.com', 'sebastian', 'DevOps Engineer'],
        ['Abigail Mitchell', 'abigail.mitchell@example.com', 'abigail', 'QA Engineer'],
        ['Aiden Perez', 'aiden.perez@example.com', 'aiden', 'Support Engineer'],
        ['Ella Roberts', 'ella.roberts@example.com', 'ella', 'Designer'],
        ['Luke Turner', 'luke.turner@example.com', 'luke', 'Developer'],
        ['Grace Phillips', 'grace.phillips@example.com', 'grace', 'Business Analyst'],
        ['Wyatt Campbell', 'wyatt.campbell@example.com', 'wyatt', 'Developer'],
        ['Chloe Parker', 'chloe.parker@example.com', 'chloe', 'UI/UX Designer'],
        ['Jack Evans', 'jack.evans@example.com', 'jacke', 'Developer'],
        ['Victoria Edwards', 'victoria.edwards@example.com', 'victoria', 'QA Engineer'],
        ['Owen Collins', 'owen.collins@example.com', 'owen', 'Support Engineer'],
        ['Natalie Stewart', 'natalie.stewart@example.com', 'natalie', 'Business Analyst'],
        ['Dylan Sanchez', 'dylan.sanchez@example.com', 'dylan', 'Developer'],
        ['Lily Morris', 'lily.morris@example.com', 'lily', 'Designer'],
        ['Gabriel Rogers', 'gabriel.rogers@example.com', 'gabriel', 'DevOps Engineer'],
        ['Hannah Reed', 'hannah.reed@example.com', 'hannah', 'QA Engineer'],
        ['Carter Cook', 'carter.cook@example.com', 'carter', 'Developer'],
        ['Addison Morgan', 'addison.morgan@example.com', 'addison', 'Support Engineer'],
        ['Julian Bell', 'julian.bell@example.com', 'julian', 'Developer'],
        ['Scarlett Murphy', 'scarlett.murphy@example.com', 'scarlett', 'UI/UX Designer'],
        ['Levi Bailey', 'levi.bailey@example.com', 'levi', 'Developer'],
        ['Zoey Rivera', 'zoey.rivera@example.com', 'zoey', 'Business Analyst'],
        ['Isaac Cooper', 'isaac.cooper@example.com', 'isaac', 'Developer'],
        ['Penelope Richardson', 'penelope.richardson@example.com', 'penelope', 'QA Engineer'],
        ['Hudson Cox', 'hudson.cox@example.com', 'hudson', 'Support Engineer'],
        ['Nora Howard', 'nora.howard@example.com', 'nora', 'Designer'],
        ['Lincoln Ward', 'lincoln.ward@example.com', 'lincoln', 'Developer'],
        ['Riley Torres', 'riley.torres@example.com', 'riley', 'Scrum Master'],
        ['Elijah Peterson', 'elijah.peterson@example.com', 'elijah', 'Developer']
      ];

      let inserted = 0;
      for (const [name, email, username, position] of additionalEmployees) {
        // Skip if we already reached target
        if (rows[0].count + inserted >= target) break;
        const [exists] = await connection.execute('SELECT id FROM employees WHERE email = ?', [email]);
        if (exists.length) continue;
        try {
          await connection.execute(
            'INSERT INTO employees (name, email, username, password_hash, position) VALUES (?, ?, ?, ?, ?)',
            [name, email, username, defaultSeedPasswordHash, position]
          );
          inserted++;
        } catch (e) {
          // ignore uniqueness collisions, continue
        }
      }
      if (inserted > 0) {
        console.log(`✅ Top-up seeding added ${inserted} employees (now aiming for ${target})`);
      }
    }

    connection.release();
  } catch (error) {
    console.error('❌ Database initialization failed:', error.message);
  }
};

module.exports = { pool: new Proxy({}, { get: (_, prop) => { if (!pool) throw new Error('Pool not initialized yet: call testConnection/initializeDatabase first'); return pool[prop]; } }), testConnection, initializeDatabase };

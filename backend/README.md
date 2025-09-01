# Employee Management System - Backend

A Node.js/Express backend API for managing employee data with MySQL database.

## Features

- ✅ RESTful API for employee CRUD operations
- ✅ MySQL database integration
- ✅ CORS enabled for frontend integration
- ✅ Input validation
- ✅ Error handling
- ✅ Automatic database initialization

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v5.7 or higher)
- MySQL database named `practice-employee`

## Database Setup

### Option 1: Automatic Setup (Recommended)
The application will automatically create the database and tables when you start the server. Just make sure MySQL is running.

### Option 2: Manual Setup
If you prefer to set up the database manually:

1. **Create the database:**
   ```sql
   CREATE DATABASE practice-employee;
   ```

2. **Run the setup script:**
   - Open MySQL command line or a MySQL client (like phpMyAdmin)
   - Run the contents of `database-setup.sql`

## MySQL Configuration

The database connection is configured in `database.js`:

```javascript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '228646',
  port: 3306,
  database: 'practice-employee'
};
```

**Note:** Make sure your MySQL server is running and the credentials match your setup.

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```

For development with auto-restart:
```bash
npm install -g nodemon
npm run dev
```

## API Endpoints

### Base URL: `http://localhost:4000/api`

### Employees

#### GET /employees
Get all employees
```bash
GET /api/employees
```

#### GET /employees/:id
Get a specific employee by ID
```bash
GET /api/employees/1
```

#### POST /employees
Create a new employee
```bash
POST /api/employees
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "position": "Developer"
}
```

#### PUT /employees/:id
Update an existing employee
```bash
PUT /api/employees/1
Content-Type: application/json

{
  "name": "John Smith",
  "email": "johnsmith@example.com",
  "position": "Senior Developer"
}
```

#### DELETE /employees/:id
Delete an employee
```bash
DELETE /api/employees/1
```

### Health Check

#### GET /health
Check if the server is running
```bash
GET /api/health
```

## Response Formats

### Success Response
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "position": "Developer"
}
```

### Error Response
```json
{
  "message": "Employee not found"
}
```

## Validation Rules

- All fields (name, email, position) are required
- Email must be unique across all employees
- Email format validation is handled by the frontend

## Data Storage

Currently uses in-memory storage. For production, consider:
- MongoDB with Mongoose
- PostgreSQL with Sequelize
- MySQL with TypeORM
- SQLite for development

## Connecting to Frontend

The backend is configured with CORS to accept requests from the React frontend. Make sure both servers are running:

- Backend: `http://localhost:4000`
- Frontend: `http://localhost:3000`

## Development

The server will restart automatically when files change if using `npm run dev` with nodemon installed.

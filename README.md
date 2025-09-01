# Employee Management System

A full-stack employee management application with React frontend and Node.js/Express backend.

## Project Structure

```
employee-react/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── SearchBar.js
│   │   │   ├── ViewToggle.js
│   │   │   ├── EmployeeCard.js
│   │   │   ├── EmployeeList.js
│   │   │   └── Modal.js
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
└── backend/           # Node.js API server
    ├── index.js
    ├── package.json
    └── README.md
```

## Features

### Frontend (React)
- ✅ Employee CRUD operations (Create, Read, Update, Delete)
- ✅ Modal-based forms for add/edit/view
- ✅ Search functionality
- ✅ List/Grid view toggle
- ✅ Dark/Light mode toggle
- ✅ Responsive design
- ✅ API integration with backend

### Backend (Node.js/Express)
- ✅ RESTful API endpoints
- ✅ CORS enabled for frontend integration
- ✅ Input validation
- ✅ Error handling
- ✅ In-memory data storage

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Setup

1. **Clone or navigate to the project directory**
   ```bash
   cd employee-react
   ```

2. **Start the Backend Server**
   ```bash
   cd backend
   npm install
   npm start
   ```
   Backend will run on: `http://localhost:5000`

3. **Start the Frontend Application** (in a new terminal)
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Frontend will run on: `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/health` | Health check |

## Usage

1. Open your browser and go to `http://localhost:3000`
2. You'll see the employee management interface
3. Use the "Add Employee" button to create new employees
4. Click on employee cards to view, edit, or delete them
5. Use the search bar to filter employees
6. Toggle between list and grid views
7. Switch between light and dark modes

## Technologies Used

### Frontend
- React 18
- Axios (for API calls)
- CSS3 (with CSS Variables for theming)
- Modern JavaScript (ES6+)

### Backend
- Node.js
- Express.js 4.x
- CORS middleware
- In-memory data storage

## Development

### Frontend Development
```bash
cd frontend
npm run build    # Build for production
npm test         # Run tests
```

### Backend Development
```bash
cd backend
npm run dev      # Run with nodemon (if installed)
```

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication
- [ ] File upload for employee photos
- [ ] Advanced search and filtering
- [ ] Pagination
- [ ] Unit tests
- [ ] Docker containerization

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

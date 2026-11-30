# Vidya Setu - Project Structure

Complete file structure of the MERN stack application.

## Backend Structure

```
backend/
├── models/
│   ├── User.js              # User model (Student/Faculty/Admin)
│   ├── Subject.js           # Subject model
│   ├── Attendance.js        # Attendance model
│   ├── Assignment.js        # Assignment model
│   └── Marks.js             # Marks model
├── routes/
│   ├── auth.js              # Authentication routes (login, get user)
│   ├── users.js             # User CRUD (Admin only)
│   ├── subjects.js          # Subject CRUD (Admin)
│   ├── attendance.js        # Attendance management (Faculty)
│   ├── assignments.js       # Assignment management (Faculty)
│   └── marks.js             # Marks management (Faculty)
├── middleware/
│   └── auth.js              # JWT authentication & role-based access
├── scripts/
│   └── createAdmin.js       # Script to create initial admin user
├── server.js                # Express server entry point
├── package.json             # Backend dependencies
├── .gitignore              # Git ignore rules
└── README.md               # Backend documentation
```

## Frontend Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── ProtectedRoute.js           # Route protection component
│   │   ├── Navbar.js                   # Navigation bar
│   │   ├── student/
│   │   │   ├── StudentAttendance.js    # Student attendance view
│   │   │   ├── StudentAssignments.js   # Student assignments view
│   │   │   ├── StudentMarks.js         # Student marks view with warnings
│   │   │   └── StudyTips.js            # Study tips component
│   │   ├── faculty/
│   │   │   ├── FacultyAttendance.js    # Mark attendance component
│   │   │   ├── FacultyAssignments.js   # Manage assignments component
│   │   │   └── FacultyMarks.js         # Enter marks component
│   │   └── admin/
│   │       ├── ManageUsers.js          # User management component
│   │       └── ManageSubjects.js       # Subject management component
│   ├── contexts/
│   │   └── AuthContext.js              # Authentication context
│   ├── pages/
│   │   ├── Login.js                    # Login page
│   │   ├── StudentDashboard.js         # Student dashboard
│   │   ├── FacultyDashboard.js         # Faculty dashboard
│   │   └── AdminDashboard.js           # Admin dashboard
│   ├── utils/
│   │   └── api.js                      # Axios API client
│   ├── App.js                          # Main app component with routing
│   ├── index.js                        # React entry point
│   └── index.css                       # Global styles with Tailwind
├── package.json                        # Frontend dependencies
├── tailwind.config.js                  # Tailwind configuration
├── postcss.config.js                   # PostCSS configuration
├── .gitignore                          # Git ignore rules
└── README.md                           # Frontend documentation
```

## Root Files

```
├── README.md              # Main project documentation
├── PROJECT_STRUCTURE.md   # This file
└── .gitignore            # Root git ignore
```

## Key Features by Role

### Student Dashboard
- View attendance percentage per subject
- View all assignments
- View IA marks with below-average warnings
- Study tips and resources

### Faculty Dashboard
- Mark attendance for students (bulk)
- Create and manage assignments
- Enter IA marks for students

### Admin Dashboard
- Add/Edit/Delete users (Student, Faculty, Admin)
- Add/Edit/Delete subjects
- Assign faculty to subjects

## Database Collections

1. **users** - All users (students, faculty, admins)
2. **subjects** - All subjects with assigned faculty
3. **attendances** - Attendance records
4. **assignments** - Assignment records
5. **marks** - Marks/IA records

## API Endpoints Summary

### Authentication
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users (Admin)
- `GET /api/users` - Get all users
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create subject (Admin)
- `PUT /api/subjects/:id` - Update subject (Admin)
- `DELETE /api/subjects/:id` - Delete subject (Admin)

### Attendance
- `GET /api/attendance/student/:id/stats` - Get attendance stats
- `POST /api/attendance` - Mark attendance (Faculty)
- `POST /api/attendance/bulk` - Bulk mark attendance (Faculty)

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment (Faculty)
- `PUT /api/assignments/:id` - Update assignment (Faculty)
- `DELETE /api/assignments/:id` - Delete assignment (Faculty)

### Marks
- `GET /api/marks/student/:id` - Get student marks
- `GET /api/marks/subject/:id` - Get subject marks (Faculty)
- `POST /api/marks` - Enter marks (Faculty)
- `GET /api/marks/subject/:id/average` - Get subject average

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vidyasetu
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

### Frontend (.env) - Optional
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Getting Started

1. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Create .env file
   npm run create-admin  # Create initial admin user
   npm run dev
   ```

2. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm start
   ```

3. **Login**
   - Email: admin@vidyasetu.com
   - Password: admin123
   - (Change password after first login!)

For detailed instructions, see the main README.md file.


# Vidya Setu - Educational Management System

A complete MERN stack mini-project for managing students, faculty, and academic data including attendance, assignments, and marks.

## Features

### Student Dashboard
- View attendance percentage for each subject
- View Internal Assessment (IA) marks
- View all assignments given by faculty
- Warning message if marks are below subject average
- AI Study Tips section with helpful resources

### Faculty Dashboard
- Mark attendance for students by subject
- Create and manage assignments
- Enter IA marks for students

### Admin Dashboard
- Add/Edit/Delete students, faculty, and admin users
- Add/Edit/Delete subjects
- Assign faculty to subjects

## Tech Stack

- **Frontend**: React 18, Tailwind CSS, React Router
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
Vidyasetu/
├── backend/
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── middleware/      # Auth middleware
│   ├── server.js        # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── contexts/    # React contexts
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utility functions
│   │   └── App.js
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (MongoDB Compass or MongoDB server)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vidyasetu
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

4. Start the backend server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will start on `http://localhost:3000`

### Database Setup

1. Make sure MongoDB is running on your system
2. Open MongoDB Compass and connect to `mongodb://localhost:27017`
3. The application will automatically create the `vidyasetu` database
4. Create an admin user manually in MongoDB or use the Admin dashboard after initial setup

## Initial Admin User Setup

You can create the first admin user using the provided script:

1. Navigate to the backend directory:
```bash
cd backend
```

2. Run the admin creation script:
```bash
npm run create-admin
```

This will create an admin user with:
- Email: `admin@vidyasetu.com`
- Password: `admin123`

**⚠️ Important: Change the password after first login!**

Alternatively, you can create the admin user manually through MongoDB Compass or use the Admin dashboard after creating a user through the API.

## API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Login
```
POST /api/auth/login
Body: {
  "email": "user@example.com",
  "password": "password123"
}
Response: {
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "Student|Faculty|Admin"
  }
}
```

#### Get Current User
```
GET /api/auth/me
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

### User Management (Admin Only)

#### Get All Users
```
GET /api/users
GET /api/users?role=Student
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

#### Create User
```
POST /api/users
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123",
  "role": "Student|Faculty|Admin"
}
```

#### Update User
```
PUT /api/users/:id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "name": "Updated Name",
  "email": "updated@example.com",
  "role": "Student"
}
```

#### Delete User
```
DELETE /api/users/:id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

### Subject Management

#### Get All Subjects
```
GET /api/subjects
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

#### Create Subject (Admin Only)
```
POST /api/subjects
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "subjectName": "Mathematics",
  "code": "MATH101",
  "assignedFaculty": ["faculty_id_1", "faculty_id_2"]
}
```

#### Update Subject (Admin Only)
```
PUT /api/subjects/:id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "subjectName": "Updated Name",
  "code": "MATH102",
  "assignedFaculty": ["faculty_id_1"]
}
```

#### Delete Subject (Admin Only)
```
DELETE /api/subjects/:id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

### Attendance Management

#### Get Student Attendance Stats
```
GET /api/attendance/student/:studentId/stats
GET /api/attendance/student/:studentId/stats?subjectId=subject_id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

#### Mark Attendance (Faculty Only)
```
POST /api/attendance
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "studentId": "student_id",
  "subjectId": "subject_id",
  "date": "2024-01-15",
  "status": "Present|Absent"
}
```

#### Mark Bulk Attendance (Faculty Only)
```
POST /api/attendance/bulk
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "subjectId": "subject_id",
  "date": "2024-01-15",
  "attendanceList": [
    {
      "studentId": "student_id_1",
      "status": "Present"
    },
    {
      "studentId": "student_id_2",
      "status": "Absent"
    }
  ]
}
```

### Assignment Management

#### Get All Assignments
```
GET /api/assignments
GET /api/assignments?subjectId=subject_id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

#### Create Assignment (Faculty Only)
```
POST /api/assignments
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "title": "Assignment 1",
  "description": "Complete the following exercises",
  "subjectId": "subject_id",
  "dueDate": "2024-01-30"
}
```

#### Update Assignment (Faculty Only)
```
PUT /api/assignments/:id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "title": "Updated Title",
  "description": "Updated description",
  "dueDate": "2024-02-01"
}
```

#### Delete Assignment (Faculty Only)
```
DELETE /api/assignments/:id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

### Marks Management

#### Get Student Marks
```
GET /api/marks/student/:studentId
GET /api/marks/student/:studentId?subjectId=subject_id
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

#### Get Subject Marks (Faculty Only)
```
GET /api/marks/subject/:subjectId
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
```

#### Enter/Update Marks (Faculty Only)
```
POST /api/marks
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Body: {
  "studentId": "student_id",
  "subjectId": "subject_id",
  "marks": 85,
  "maxMarks": 100,
  "assessmentType": "IA"
}
```

#### Get Subject Average
```
GET /api/marks/subject/:subjectId/average
Headers: {
  "Authorization": "Bearer jwt_token_here"
}
Response: {
  "average": 75.5,
  "count": 30
}
```

## Database Models

### User
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (required, enum: ['Student', 'Faculty', 'Admin'])
}
```

### Subject
```javascript
{
  subjectName: String (required),
  code: String (required, unique),
  assignedFaculty: [ObjectId] (references User)
}
```

### Attendance
```javascript
{
  studentId: ObjectId (required, references User),
  subjectId: ObjectId (required, references Subject),
  date: Date (required),
  status: String (required, enum: ['Present', 'Absent'])
}
```

### Assignment
```javascript
{
  title: String (required),
  description: String,
  subjectId: ObjectId (required, references Subject),
  createdBy: ObjectId (required, references User),
  dueDate: Date
}
```

### Marks
```javascript
{
  studentId: ObjectId (required, references User),
  subjectId: ObjectId (required, references Subject),
  marks: Number (required, min: 0),
  maxMarks: Number (required, min: 1),
  assessmentType: String (default: 'IA')
}
```

## Usage

1. Start MongoDB server
2. Start the backend server (`npm run dev` in backend folder)
3. Start the frontend server (`npm start` in frontend folder)
4. Open `http://localhost:3000` in your browser
5. Login with your credentials

## Role-Based Access

- **Student**: Can view their own attendance, marks, assignments, and study tips
- **Faculty**: Can mark attendance, create assignments, and enter marks for their assigned subjects
- **Admin**: Can manage users and subjects, assign faculty to subjects

## Notes

- All API endpoints require authentication except login
- JWT tokens are valid for 7 days
- Faculty can only manage data for subjects they are assigned to
- Students can only view their own data
- The warning message appears when a student's marks percentage is below the subject average

## License

This project is for educational purposes.

#   V i d y a S e t u  
 
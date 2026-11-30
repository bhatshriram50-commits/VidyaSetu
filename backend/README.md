# Vidya Setu - Backend API

Backend server for Vidya Setu Educational Management System.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/vidyasetu
JWT_SECRET=your_jwt_secret_key_here_change_in_production
```

3. Start server:
```bash
# Development mode (with nodemon)
npm run dev

# Production mode
npm start
```

## API Endpoints

See main README.md for complete API documentation.

## Models

- User (Student/Faculty/Admin)
- Subject
- Attendance
- Assignment
- Marks

## Authentication

All endpoints (except `/api/auth/login`) require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```


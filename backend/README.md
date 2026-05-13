# EduPortal Backend - Module 2

Secure authentication and user management backend for the EduPortal student portal.

## Features

- ✅ Secure user registration with 3-step validation
- ✅ Secure login with JWT authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected routes with middleware
- ✅ MongoDB database integration
- ✅ CORS enabled for frontend communication
- ✅ Comprehensive error handling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Environment**: dotenv

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduportal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

## Running the Server

### Development (with auto-reload):
```bash
npm run dev
```

### Production:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### Authentication Routes

#### Register User
- **POST** `/api/auth/register`
- **Body**:
```json
{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "dob": "2000-01-15",
  "gender": "male",
  "address": "123 Main St, City",
  "school_name": "High School Name",
  "graduation_year": 2020,
  "gpa": 3.8,
  "field_of_study": "engineering",
  "achievements": "Scholarship winner",
  "username": "johndoe",
  "password": "SecurePassword123",
  "newsletter": true
}
```
- **Response**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

#### Login User
- **POST** `/api/auth/login`
- **Body**:
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```
- **Response**:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "username": "johndoe"
  }
}
```

#### Get Current User (Protected)
- **GET** `/api/auth/me`
- **Headers**: `Authorization: Bearer <token>`
- **Response**:
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "username": "johndoe",
    "gender": "male",
    "dob": "2000-01-15T00:00:00.000Z",
    "address": "123 Main St, City",
    "school_name": "High School Name",
    "graduation_year": 2020,
    "gpa": 3.8,
    "field_of_study": "engineering",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

#### Logout
- **POST** `/api/auth/logout`
- **Response**:
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

## Database Schema

### User Model

```javascript
{
  // Personal Information (Step 1)
  first_name: String (required, min: 2 chars),
  last_name: String (required, min: 2 chars),
  email: String (required, unique, valid email),
  dob: Date (required),
  gender: String (enum: male, female, other),
  address: String (required, min: 5 chars),

  // Academic History (Step 2)
  school_name: String (required, min: 3 chars),
  graduation_year: Number (required),
  gpa: Number (required, 0-4.0),
  field_of_study: String (enum: engineering, business, computer_science, medicine, law, arts, science, other),
  achievements: String (optional),

  // Account Setup (Step 3)
  username: String (required, unique, 3-30 chars),
  password: String (required, min: 8 chars, hashed),
  newsletter: Boolean (default: false),

  // Account Status
  isActive: Boolean (default: true),
  createdAt: Date (auto),
  updatedAt: Date (auto)
}
```

## Security Features

1. **Password Hashing**: Passwords are hashed using bcryptjs with 10 salt rounds
2. **JWT Tokens**: Secure token-based authentication
3. **CORS**: Configured to accept requests from frontend
4. **Input Validation**: All inputs validated before processing
5. **Error Handling**: Comprehensive error messages without exposing sensitive data
6. **Unique Constraints**: Email and username must be unique

## Error Handling

All errors return appropriate HTTP status codes:

- `400`: Bad Request (validation errors)
- `401`: Unauthorized (invalid credentials)
- `403`: Forbidden (account deactivated)
- `404`: Not Found
- `409`: Conflict (email/username already exists)
- `500`: Server Error

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/eduportal |
| JWT_SECRET | Secret key for JWT signing | (required) |
| JWT_EXPIRE | Token expiration time | 7d |
| NODE_ENV | Environment (development/production) | development |

## Frontend Integration

The frontend connects to this backend via:

1. **API Service** (`frontend/src/services/api.js`):
   - Base URL: `http://localhost:5000/api`
   - Automatically adds JWT token to requests
   - Handles 401 errors by redirecting to login

2. **Auth Context** (`frontend/src/context/AuthContext.jsx`):
   - Manages authentication state
   - Provides `register()`, `login()`, `logout()` methods
   - Persists token in localStorage

3. **Protected Routes**:
   - `/courses` - Requires authentication
   - Other pages accessible without login

## Testing the API

### Using cURL

Register:
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "dob": "2000-01-15",
    "gender": "male",
    "address": "123 Main St",
    "school_name": "High School",
    "graduation_year": 2020,
    "gpa": 3.8,
    "field_of_study": "engineering",
    "username": "johndoe",
    "password": "SecurePass123"
  }'
```

Login:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

Get Current User:
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <your_token_here>"
```

## Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure MongoDB Atlas or production database
4. Set appropriate CORS origins
5. Use environment variables for sensitive data
6. Enable HTTPS
7. Set up proper logging and monitoring

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify network connectivity

### JWT Token Errors
- Ensure `JWT_SECRET` is set in `.env`
- Check token expiration
- Verify token format in Authorization header

### CORS Errors
- Check frontend URL in CORS configuration
- Ensure credentials are properly set
- Verify Content-Type headers

## Support

For issues or questions, contact the development team.

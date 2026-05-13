# Backend Setup Guide - Module 2

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Step 1: Install Dependencies

```bash
cd backend
npm install
```

This will install:
- express (web framework)
- mongoose (MongoDB ODM)
- bcryptjs (password hashing)
- jsonwebtoken (JWT authentication)
- dotenv (environment variables)
- cors (cross-origin requests)
- express-validator (input validation)
- nodemon (development auto-reload)

## Step 2: Configure Environment

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` and update values:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/eduportal
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
JWT_EXPIRE=7d
NODE_ENV=development
```

### MongoDB Setup Options

#### Option A: Local MongoDB
1. Install MongoDB Community Edition
2. Start MongoDB service:
   - **Windows**: `mongod`
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

#### Option B: MongoDB Atlas (Cloud)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Update `MONGODB_URI` in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/eduportal?retryWrites=true&w=majority
```

## Step 3: Start the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

You should see:
```
Server running on port 5000
Environment: development
MongoDB Connected: localhost
```

## Step 4: Verify Backend is Running

Open your browser and visit:
```
http://localhost:5000/api/health
```

You should see:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

## Step 5: Configure Frontend

1. Create `.env` in frontend directory:
```bash
cd ../frontend
cp .env.example .env
```

2. Ensure it contains:
```
VITE_API_URL=http://localhost:5000/api
```

## Step 6: Test the Complete Flow

### 1. Start Backend
```bash
cd backend
npm run dev
```

### 2. Start Frontend (in another terminal)
```bash
cd frontend
npm run dev
```

### 3. Test Registration
1. Open http://localhost:5173
2. Click "Register"
3. Complete all 3 steps
4. Submit registration
5. Check backend console for registration data

### 4. Test Login
1. Go to Login page
2. Enter registered email and password
3. Should see success message and redirect to home
4. Check header for logged-in user info

### 5. Test Protected Routes
1. Try accessing `/courses` without login
2. Should redirect to login
3. Login and try again
4. Should now have access

## Project Structure

```
backend/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   └── authController.js    # Auth logic
├── middleware/
│   └── auth.js              # JWT verification
├── models/
│   └── User.js              # User schema
├── routes/
│   └── auth.js              # Auth routes
├── server.js                # Main server file
├── package.json             # Dependencies
├── .env.example             # Environment template
├── .gitignore               # Git ignore rules
├── README.md                # Documentation
└── SETUP.md                 # This file
```

## Common Issues & Solutions

### Issue: "Cannot find module 'express'"
**Solution**: Run `npm install` in backend directory

### Issue: "MongoDB connection failed"
**Solution**: 
- Check if MongoDB is running
- Verify `MONGODB_URI` in `.env`
- For Atlas, ensure IP is whitelisted

### Issue: "Port 5000 already in use"
**Solution**: 
- Change PORT in `.env`
- Or kill process using port 5000

### Issue: "CORS error in frontend"
**Solution**:
- Ensure backend is running on port 5000
- Check `VITE_API_URL` in frontend `.env`
- Verify CORS configuration in server.js

### Issue: "JWT token invalid"
**Solution**:
- Ensure `JWT_SECRET` is same in `.env`
- Check token expiration
- Verify Authorization header format: `Bearer <token>`

## Next Steps

1. ✅ Backend setup complete
2. ✅ Frontend configured
3. Test the complete registration and login flow
4. Deploy to production when ready

## Production Deployment

Before deploying to production:

1. Change `JWT_SECRET` to a strong random string
2. Set `NODE_ENV=production`
3. Use MongoDB Atlas for database
4. Configure proper CORS origins
5. Set up HTTPS
6. Enable logging and monitoring
7. Set up automated backups

## Support

For issues or questions, refer to:
- Backend README.md
- Frontend README.md
- API documentation in README.md

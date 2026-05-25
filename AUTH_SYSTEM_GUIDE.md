# Sign Up + Login System - Integration Guide

## Overview
Complete authentication system with modern UI, backend API integration, JWT authentication, and MongoDB database.

## System Architecture

### Frontend (Next.js + Redux Toolkit + Axios)
- **Framework:** Next.js 16.2.4 with App Router
- **State Management:** Redux Toolkit
- **HTTP Client:** Axios with interceptors
- **Styling:** Tailwind CSS

### Backend (Node.js + Express + MongoDB)
- **Framework:** Express.js
- **Database:** MongoDB (MongoDB Atlas)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs

## Frontend Pages Created

### 1. Login Page
**Location:** `/app/auth/login/page.tsx`

**Features:**
- Email and password fields
- Show/Hide password toggle
- Form validation
- Error handling
- Loading states
- Redirect to dashboard on success
- Link to signup page

**Route:** `http://localhost:3000/auth/login`

### 2. Sign Up Page
**Location:** `/app/auth/signup/page.tsx`

**Features:**
- Name, email, phone, password, confirm password fields
- Show/Hide password toggles
- Email format validation
- Password length validation (min 6 characters)
- Password matching validation
- Phone number validation
- Error handling
- Loading states
- Redirect to OTP verification on success
- Link to login page

**Route:** `http://localhost:3000/auth/signup`

### 3. OTP Verification Page
**Location:** `/app/auth/verify-otp/page.tsx`

**Features:**
- 6-digit OTP input
- Numeric-only input
- Error handling
- Loading states
- Redirect to dashboard on success
- Link to signup page

**Route:** `http://localhost:3000/auth/verify-otp?userId=<userId>`

## Backend API Endpoints

### Authentication Endpoints

#### 1. Register User
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+91 98765 43210"
}
```

**Response:**
```json
{
  "success": true,
  "userId": "507f1f77bcf86cd799439011"
}
```

#### 2. Verify OTP
**Endpoint:** `POST /api/auth/verify-otp`

**Request Body:**
```json
{
  "userId": "507f1f77bcf86cd799439011",
  "otp": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 98765 43210",
    "role": "user",
    "status": "Active"
  }
}
```

#### 3. Login
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+91 98765 43210",
    "role": "user",
    "status": "Active"
  }
}
```

#### 4. Refresh Token
**Endpoint:** `POST /api/auth/refresh-token`

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### 5. Logout
**Endpoint:** `POST /api/auth/logout`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true
}
```

## How to Run

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account
- npm or yarn

### Backend Setup

1. **Navigate to Backend Directory**
```bash
cd /Users/kishan/Desktop/Projects/MFB/kolkata_website/Backend
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure Environment Variables**
Create `.env` file in Backend directory:
```env
# Server Configuration
PORT=5003
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# MongoDB Configuration
MONGODB_URI="mongodb+srv://gotulikaarora_db_user:R9kBEJIVwS1MmcjO@kolkatawebsite.ccxlhmg.mongodb.net/?appName=kolkatawebsite"

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production
JWT_EXPIRE=7d
JWT_REFRESH_EXPIRE=30d

# Email Configuration (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
EMAIL_FROM=noreply@kolkatawebsite.com

# Cloudinary Configuration (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# OTP Configuration
OTP_EXPIRE_MINUTES=5
```

4. **Start Backend Server**
```bash
npm run dev
```

Backend will run on: `http://localhost:5003`

### Frontend Setup

1. **Navigate to Frontend Directory**
```bash
cd /Users/kishan/Desktop/Projects/MFB/kolkata_website/FrontEnd
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure Environment Variables**
Create `.env.local` file in Frontend directory:
```env
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5003/api
```

4. **Start Frontend Server**
```bash
npm run dev
```

Frontend will run on: `http://localhost:3000`

## How to Connect Frontend to Backend

### Redux Integration
The frontend uses Redux Toolkit with Axios for API calls:

**Axios Configuration:** `/lib/axios.ts`
- Base URL: `NEXT_PUBLIC_API_URL`
- Request interceptor: Adds Authorization header with JWT token
- Response interceptor: Handles token refresh on 401 errors

**Redux Slices:** `/lib/store/slices/`
- `authSlice.ts`: Authentication state and actions
- `blogSlice.ts`: Blog management
- `serviceSlice.ts`: Service management
- `courseSlice.ts`: Course management
- `querySlice.ts`: Query management
- `userSlice.ts`: User management
- `analyticsSlice.ts`: Analytics data

### Token Management
Tokens are stored in localStorage:
- `token`: JWT access token
- `refreshToken`: JWT refresh token
- `user`: User object

### Authentication Flow

#### Registration Flow
1. User fills signup form
2. Frontend calls `POST /api/auth/register`
3. Backend creates user with status "Inactive"
4. Backend generates OTP and sends email
5. Backend returns userId
6. Frontend redirects to OTP verification page
7. User enters OTP
8. Frontend calls `POST /api/auth/verify-otp`
9. Backend verifies OTP and activates user
10. Backend returns JWT tokens
11. Frontend stores tokens and redirects to dashboard

#### Login Flow
1. User fills login form
2. Frontend calls `POST /api/auth/login`
3. Backend validates credentials
4. Backend returns JWT tokens
5. Frontend stores tokens and redirects to dashboard

## Security Features

### Backend Security
- **Password Hashing:** bcryptjs with salt rounds
- **JWT Authentication:** Access tokens (7 days) + Refresh tokens (30 days)
- **Rate Limiting:** 100 requests per 15 minutes
- **Input Validation:** express-validator
- **CORS Protection:** Configured for frontend origin
- **Helmet:** Security headers
- **OTP Verification:** Email-based verification

### Frontend Security
- **Token Storage:** localStorage (can be changed to httpOnly cookies)
- **Token Refresh:** Automatic on 401 errors
- **Form Validation:** Client-side validation
- **Error Handling:** Proper error messages without exposing sensitive data

## Testing

### Manual Testing
1. Open `http://localhost:3000/auth/signup`
2. Fill registration form
3. Submit and check email for OTP
4. Enter OTP on verification page
5. Verify redirect to dashboard
6. Logout and test login flow

### API Testing
Use Postman collection (see below) or curl commands:

```bash
# Register
curl -X POST http://localhost:5003/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","phone":"+91 98765 43210"}'

# Login
curl -X POST http://localhost:5003/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Kill process on port 5003: `lsof -ti:5003 | xargs kill -9`
   - Kill process on port 3000: `lsof -ti:3000 | xargs kill -9`

2. **MongoDB Connection Error**
   - Check MONGODB_URI in .env
   - Verify MongoDB Atlas credentials
   - Check network connectivity

3. **OTP Not Received**
   - Check SMTP configuration in .env
   - Verify email credentials
   - Check spam folder

4. **CORS Errors**
   - Verify FRONTEND_URL in backend .env
   - Check CORS configuration in backend

5. **Token Expired**
   - Frontend automatically refreshes tokens
   - Check JWT_EXPIRE and JWT_REFRESH_EXPIRE settings

## File Structure

### Frontend
```
FrontEnd/
├── app/
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   ├── signup/
│   │   │   └── page.tsx
│   │   └── verify-otp/
│   │       └── page.tsx
│   └── admin/
│       └── dashboard/
│           └── page.tsx
├── lib/
│   ├── axios.ts
│   ├── store.ts
│   └── store/
│       └── slices/
│           ├── authSlice.ts
│           ├── blogSlice.ts
│           ├── serviceSlice.ts
│           ├── courseSlice.ts
│           ├── querySlice.ts
│           ├── userSlice.ts
│           └── analyticsSlice.ts
└── .env.local
```

### Backend
```
Backend/
├── src/
│   ├── config/
│   │   ├── db.js
│   │   ├── env.js
│   │   └── logger.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── blog.controller.js
│   │   ├── service.controller.js
│   │   ├── course.controller.js
│   │   ├── query.controller.js
│   │   ├── user.controller.js
│   │   └── analytics.controller.js
│   ├── models/
│   │   ├── User.model.js
│   │   ├── Blog.model.js
│   │   ├── Service.model.js
│   │   ├── Course.model.js
│   │   ├── Query.model.js
│   │   ├── Otp.model.js
│   │   ├── ActivityLog.model.js
│   │   └── Analytics.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── blog.routes.js
│   │   ├── service.routes.js
│   │   ├── course.routes.js
│   │   ├── query.routes.js
│   │   ├── user.routes.js
│   │   ├── analytics.routes.js
│   │   └── public.routes.js
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── blog.service.js
│   │   ├── service.service.js
│   │   ├── course.service.js
│   │   ├── query.service.js
│   │   ├── user.service.js
│   │   └── analytics.service.js
│   ├── app.js
│   └── server.js
└── .env
```

## Support

For issues or questions:
1. Check this guide
2. Review backend logs
3. Check browser console for frontend errors
4. Verify environment variables

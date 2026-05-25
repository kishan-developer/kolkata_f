# Frontend-Backend Integration Setup Guide

This guide explains how to connect the Next.js frontend to the Node.js/Express backend using Redux Toolkit and Axios.

## Files Created

### Redux Store & API Client
- `lib/axios.ts` - Axios instance with interceptors for JWT token management
- `lib/store.ts` - Redux store configuration
- `lib/store/slices/authSlice.ts` - Authentication state & async thunks
- `lib/store/slices/blogSlice.ts` - Blog management state & async thunks
- `lib/store/slices/serviceSlice.ts` - Service management state & async thunks
- `lib/store/slices/courseSlice.ts` - Course management state & async thunks
- `lib/store/slices/querySlice.ts` - Query/contact form state & async thunks
- `lib/store/slices/userSlice.ts` - User management state & async thunks
- `lib/store/slices/analyticsSlice.ts` - Dashboard analytics state & async thunks

### Provider
- `app/providers.tsx` - Redux Provider wrapper component
- `app/layout.tsx` - Updated to include Redux Provider

## Installation Steps

### 1. Install Dependencies

```bash
cd FrontEnd
npm install
```

This will install:
- `@reduxjs/toolkit` - Redux Toolkit for state management
- `axios` - HTTP client
- `react-redux` - React bindings for Redux

### 2. Configure Environment Variables

Copy the environment example file:
```bash
cp env.example.txt .env.local
```

Update `.env.local` with your backend URL:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Start the Backend Server

In a new terminal:
```bash
cd Backend
npm install
npm run dev
```

Backend will run on `http://localhost:5000`

### 4. Start the Frontend

In the frontend terminal:
```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

## Usage Examples

### Authentication

```typescript
'use client';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/lib/store';
import { login, logout } from '@/lib/store/slices/authSlice';

export default function LoginForm() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error, user } = useSelector((state: RootState) => state.auth);

  const handleLogin = async () => {
    try {
      await dispatch(login({ email, password })).unwrap();
      // Redirect or show success
    } catch (err) {
      // Handle error
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    // JSX
  );
}
```

### Blog Management

```typescript
'use client';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/lib/store';
import { getAllBlogs, createBlog, updateBlog, deleteBlog } from '@/lib/store/slices/blogSlice';

export default function BlogManager() {
  const dispatch = useDispatch<AppDispatch>();
  const { blogs, loading, error } = useSelector((state: RootState) => state.blog);

  useEffect(() => {
    dispatch(getAllBlogs({ page: 1, limit: 20 }));
  }, [dispatch]);

  const handleCreate = async (data) => {
    await dispatch(createBlog(data)).unwrap();
  };

  const handleUpdate = async (id, data) => {
    await dispatch(updateBlog({ id, data })).unwrap();
  };

  const handleDelete = async (id) => {
    await dispatch(deleteBlog(id)).unwrap();
  };

  return (
    // JSX
  );
}
```

### Services, Courses, Queries, Users, Analytics

Similar patterns apply to all slices:

```typescript
import { getAllServices } from '@/lib/store/slices/serviceSlice';
import { getAllCourses } from '@/lib/store/slices/courseSlice';
import { getAllQueries } from '@/lib/store/slices/querySlice';
import { getAllUsers } from '@/lib/store/slices/userSlice';
import { getDashboardStats } from '@/lib/store/slices/analyticsSlice';
```

## API Endpoints Available

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh-token` - Refresh JWT
- `GET /api/auth/me` - Get current user
- `POST /api/auth/forgot-password` - Forgot password
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/logout` - Logout

### Blogs
- `GET /api/admin/blogs` - Get all blogs
- `GET /api/admin/blogs/:id` - Get blog by ID
- `POST /api/admin/blogs` - Create blog
- `PUT /api/admin/blogs/:id` - Update blog
- `DELETE /api/admin/blogs/:id` - Delete blog
- `PATCH /api/admin/blogs/:id/publish` - Toggle publish
- `GET /api/public/blogs` - Get published blogs (public)
- `GET /api/public/blogs/:slug` - Get blog by slug (public)

### Services
- `GET /api/admin/services` - Get all services
- `GET /api/admin/services/:id` - Get service by ID
- `POST /api/admin/services` - Create service
- `PUT /api/admin/services/:id` - Update service
- `DELETE /api/admin/services/:id` - Delete service
- `PUT /api/admin/services/reorder` - Reorder services
- `GET /api/public/services` - Get active services (public)

### Courses
- `GET /api/admin/courses` - Get all courses
- `GET /api/admin/courses/:id` - Get course by ID
- `POST /api/admin/courses` - Create course
- `PUT /api/admin/courses/:id` - Update course
- `DELETE /api/admin/courses/:id` - Delete course
- `PUT /api/admin/courses/reorder` - Reorder courses
- `GET /api/public/courses` - Get active courses (public)

### Queries
- `GET /api/admin/queries` - Get all queries
- `GET /api/admin/queries/:id` - Get query by ID
- `POST /api/admin/queries` - Submit query (public)
- `PUT /api/admin/queries/:id` - Update query
- `DELETE /api/admin/queries/:id` - Delete query
- `POST /api/admin/queries/:id/notes` - Add note to query

### Users
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user by ID
- `POST /api/admin/users` - Create user
- `PUT /api/admin/users/:id` - Update user
- `DELETE /api/admin/users/:id` - Delete user

### Analytics
- `GET /api/admin/dashboard/stats` - Get dashboard statistics
- `GET /api/admin/dashboard/activities` - Get recent activities

## Features

### Automatic Token Management
- JWT tokens are stored in localStorage
- Axios interceptor automatically adds Authorization header
- Automatic token refresh on 401 errors
- Automatic redirect to login on refresh failure

### Redux State Management
- Centralized state for all API data
- Loading states for async operations
- Error handling with error messages
- Typed with TypeScript

### Optimistic Updates
- Create, update, delete operations update local state immediately
- Server responses confirm or rollback changes

## Troubleshooting

### Type Errors
If you see TypeScript errors about missing modules, run:
```bash
npm install
```

### CORS Issues
Ensure backend CORS configuration allows your frontend URL:
```javascript
// Backend src/config/env.js
cors: {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}
```

### Connection Refused
Ensure backend server is running on port 5000:
```bash
cd Backend
npm run dev
```

### Token Issues
Clear localStorage if you have token issues:
```javascript
localStorage.clear();
```

## Next Steps

1. Update existing admin pages to use Redux slices instead of local state
2. Add form validation for create/edit forms
3. Add loading states and error handling in UI
4. Implement file upload for images using Cloudinary
5. Add real-time updates using WebSocket (optional)
6. Add server-side rendering support for public pages

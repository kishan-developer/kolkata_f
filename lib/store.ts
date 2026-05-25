import { configureStore } from '@reduxjs/toolkit';
import authReducer from './store/slices/authSlice';
import blogReducer from './store/slices/blogSlice';
import serviceReducer from './store/slices/serviceSlice';
import courseReducer from './store/slices/courseSlice';
import queryReducer from './store/slices/querySlice';
import userReducer from './store/slices/userSlice';
import analyticsReducer from './store/slices/analyticsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    blog: blogReducer,
    service: serviceReducer,
    course: courseReducer,
    query: queryReducer,
    user: userReducer,
    analytics: analyticsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

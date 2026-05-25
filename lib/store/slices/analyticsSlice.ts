import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

interface Activity {
  _id: string;
  user: any;
  action: string;
  entityType: string;
  entityId: string;
  details: any;
  ip: string;
  userAgent: string;
  createdAt: string;
}

interface DashboardStats {
  users: number;
  blogs: number;
  services: number;
  courses: number;
  queries: number;
  visitorsToday: number;
  visitorsThisMonth: number;
  activeSessions: number;
}

interface AnalyticsState {
  stats: DashboardStats | null;
  recentActivities: Activity[];
  loading: boolean;
  error: string | null;
}

const initialState: AnalyticsState = {
  stats: null,
  recentActivities: [],
  loading: false,
  error: null,
};

// Async thunks
export const getDashboardStats = createAsyncThunk(
  'analytics/getDashboardStats',
  async () => {
    const response = await axios.get('/admin/dashboard/stats');
    return response.data;
  }
);

export const getRecentActivities = createAsyncThunk(
  'analytics/getRecentActivities',
  async (limit: number = 20) => {
    const response = await axios.get(`/admin/dashboard/activities?limit=${limit}`);
    return response.data;
  }
);

export const recordAnalytics = createAsyncThunk(
  'analytics/recordAnalytics',
  async (data: any) => {
    const response = await axios.post('/admin/dashboard/record', data);
    return response.data;
  }
);

// Slice
const analyticsSlice = createSlice({
  name: 'analytics',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Dashboard Stats
      .addCase(getDashboardStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getDashboardStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.data;
      })
      .addCase(getDashboardStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch dashboard stats';
      })
      // Get Recent Activities
      .addCase(getRecentActivities.pending, (state) => {
        state.loading = true;
      })
      .addCase(getRecentActivities.fulfilled, (state, action) => {
        state.loading = false;
        state.recentActivities = action.payload.data;
      })
      .addCase(getRecentActivities.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch recent activities';
      });
  },
});

export const { clearError } = analyticsSlice.actions;
export default analyticsSlice.reducer;

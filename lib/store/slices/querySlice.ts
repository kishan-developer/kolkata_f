import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

interface Note {
  by: string;
  byName: string;
  text: string;
  at: string;
}

interface Timeline {
  status: string;
  by: string;
  byName: string;
  action: string;
  at: string;
}

interface Query {
  _id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  category: string;
  source: string;
  status: 'new' | 'in_progress' | 'resolved' | 'on_hold';
  priority: 'low' | 'medium' | 'high';
  pageOrigin: string;
  assignedTo: string;
  assignedName: string;
  notes: Note[];
  timeline: Timeline[];
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface QueryState {
  queries: Query[];
  currentQuery: Query | null;
  stats: {
    total: number;
    newToday: number;
    inProgress: number;
    resolved: number;
    highPriority: number;
  };
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
}

const initialState: QueryState = {
  queries: [],
  currentQuery: null,
  stats: {
    total: 0,
    newToday: 0,
    inProgress: 0,
    resolved: 0,
    highPriority: 0,
  },
  total: 0,
  page: 1,
  limit: 20,
  loading: false,
  error: null,
};

// Async thunks
export const getAllQueries = createAsyncThunk(
  'query/getAllQueries',
  async (params: { 
    page?: number; 
    limit?: number; 
    status?: string; 
    priority?: string; 
    category?: string; 
    source?: string; 
    assigned?: string; 
    search?: string 
  } = {}) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
    const response = await axios.get(`/admin/queries?${queryParams.toString()}`);
    return response.data;
  }
);

export const getQueryById = createAsyncThunk(
  'query/getQueryById',
  async (id: string) => {
    const response = await axios.get(`/admin/queries/${id}`);
    return response.data;
  }
);

export const createQuery = createAsyncThunk(
  'query/createQuery',
  async (data: Partial<Query>) => {
    const response = await axios.post('/admin/queries', data);
    return response.data;
  }
);

export const updateQuery = createAsyncThunk(
  'query/updateQuery',
  async ({ id, data }: { id: string; data: Partial<Query> }) => {
    const response = await axios.put(`/admin/queries/${id}`, data);
    return response.data;
  }
);

export const deleteQuery = createAsyncThunk(
  'query/deleteQuery',
  async (id: string) => {
    const response = await axios.delete(`/admin/queries/${id}`);
    return response.data;
  }
);

export const addQueryNote = createAsyncThunk(
  'query/addQueryNote',
  async ({ id, data }: { id: string; data: { text: string; byName?: string } }) => {
    const response = await axios.post(`/admin/queries/${id}/notes`, data);
    return response.data;
  }
);

// Slice
const querySlice = createSlice({
  name: 'query',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentQuery: (state) => {
      state.currentQuery = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get All Queries
      .addCase(getAllQueries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllQueries.fulfilled, (state, action) => {
        state.loading = false;
        state.queries = action.payload.data.items;
        state.total = action.payload.data.total;
        state.page = action.payload.data.page;
        state.limit = action.payload.data.limit;
        state.stats = action.payload.data.stats || state.stats;
      })
      .addCase(getAllQueries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch queries';
      })
      // Get Query By Id
      .addCase(getQueryById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getQueryById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentQuery = action.payload.data;
      })
      .addCase(getQueryById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch query';
      })
      // Create Query
      .addCase(createQuery.pending, (state) => {
        state.loading = true;
      })
      .addCase(createQuery.fulfilled, (state, action) => {
        state.loading = false;
        state.queries.unshift(action.payload.data);
      })
      .addCase(createQuery.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create query';
      })
      // Update Query
      .addCase(updateQuery.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateQuery.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.queries.findIndex((q) => q._id === action.payload.data._id);
        if (index !== -1) {
          state.queries[index] = action.payload.data;
        }
      })
      .addCase(updateQuery.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update query';
      })
      // Delete Query
      .addCase(deleteQuery.fulfilled, (state, action) => {
        state.queries = state.queries.filter((q) => q._id !== action.meta.arg);
      })
      // Add Query Note
      .addCase(addQueryNote.fulfilled, (state, action) => {
        const index = state.queries.findIndex((q) => q._id === action.payload.data._id);
        if (index !== -1) {
          state.queries[index] = action.payload.data;
        }
      });
  },
});

export const { clearError, clearCurrentQuery } = querySlice.actions;
export default querySlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

interface Service {
  _id: string;
  title: string;
  slug: string;
  shortDesc: string;
  longDesc: string;
  icon: string;
  gallery: string[];
  category: string;
  price: number;
  status: 'active' | 'inactive';
  order: number;
  clicks: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface ServiceState {
  services: Service[];
  currentService: Service | null;
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
}

const initialState: ServiceState = {
  services: [],
  currentService: null,
  total: 0,
  page: 1,
  limit: 20,
  loading: false,
  error: null,
};

// Async thunks
export const getAllServices = createAsyncThunk(
  'service/getAllServices',
  async (params: { page?: number; limit?: number; status?: string; category?: string; search?: string } = {}) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
    const response = await axios.get(`/admin/services?${queryParams.toString()}`);
    return response.data;
  }
);

export const getServiceById = createAsyncThunk(
  'service/getServiceById',
  async (id: string) => {
    const response = await axios.get(`/admin/services/${id}`);
    return response.data;
  }
);

export const getServiceBySlug = createAsyncThunk(
  'service/getServiceBySlug',
  async (slug: string) => {
    const response = await axios.get(`/public/services/${slug}`);
    return response.data;
  }
);

export const createService = createAsyncThunk(
  'service/createService',
  async (data: Partial<Service>) => {
    const response = await axios.post('/admin/services', data);
    return response.data;
  }
);

export const updateService = createAsyncThunk(
  'service/updateService',
  async ({ id, data }: { id: string; data: Partial<Service> }) => {
    const response = await axios.put(`/admin/services/${id}`, data);
    return response.data;
  }
);

export const deleteService = createAsyncThunk(
  'service/deleteService',
  async (id: string) => {
    const response = await axios.delete(`/admin/services/${id}`);
    return response.data;
  }
);

export const reorderServices = createAsyncThunk(
  'service/reorderServices',
  async (items: { id: string; order: number }[]) => {
    const response = await axios.put('/admin/services/reorder', { items });
    return response.data;
  }
);

export const getPublicServices = createAsyncThunk(
  'service/getPublicServices',
  async () => {
    const response = await axios.get('/public/services');
    return response.data;
  }
);

// Slice
const serviceSlice = createSlice({
  name: 'service',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentService: (state) => {
      state.currentService = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get All Services
      .addCase(getAllServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload.data.items;
        state.total = action.payload.data.total;
        state.page = action.payload.data.page;
        state.limit = action.payload.data.limit;
      })
      .addCase(getAllServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch services';
      })
      // Get Service By Id
      .addCase(getServiceById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getServiceById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentService = action.payload.data;
      })
      .addCase(getServiceById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch service';
      })
      // Create Service
      .addCase(createService.pending, (state) => {
        state.loading = true;
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.loading = false;
        state.services.unshift(action.payload.data);
      })
      .addCase(createService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create service';
      })
      // Update Service
      .addCase(updateService.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateService.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.services.findIndex((s) => s._id === action.payload.data._id);
        if (index !== -1) {
          state.services[index] = action.payload.data;
        }
      })
      .addCase(updateService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update service';
      })
      // Delete Service
      .addCase(deleteService.fulfilled, (state, action) => {
        state.services = state.services.filter((s) => s._id !== action.meta.arg);
      })
      // Get Public Services
      .addCase(getPublicServices.fulfilled, (state, action) => {
        state.services = action.payload.data;
      });
  },
});

export const { clearError, clearCurrentService } = serviceSlice.actions;
export default serviceSlice.reducer;

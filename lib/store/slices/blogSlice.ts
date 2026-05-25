import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image: string;
  category: string;
  tags: string[];
  status: 'Draft' | 'Published' | 'Archived';
  featured: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

interface BlogState {
  blogs: Blog[];
  currentBlog: Blog | null;
  trendingBlogs: Blog[];
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
}

const initialState: BlogState = {
  blogs: [],
  currentBlog: null,
  trendingBlogs: [],
  total: 0,
  page: 1,
  limit: 20,
  loading: false,
  error: null,
};

// Async thunks
export const getAllBlogs = createAsyncThunk(
  'blog/getAllBlogs',
  async (params: { page?: number; limit?: number; status?: string; category?: string; search?: string } = {}) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
    const response = await axios.get(`/admin/blogs?${queryParams.toString()}`);
    return response.data;
  }
);

export const getBlogById = createAsyncThunk(
  'blog/getBlogById',
  async (id: string) => {
    const response = await axios.get(`/admin/blogs/${id}`);
    return response.data;
  }
);

export const getBlogBySlug = createAsyncThunk(
  'blog/getBlogBySlug',
  async (slug: string) => {
    const response = await axios.get(`/public/blogs/${slug}`);
    return response.data;
  }
);

export const createBlog = createAsyncThunk(
  'blog/createBlog',
  async (data: Partial<Blog>) => {
    const response = await axios.post('/admin/blogs', data);
    return response.data;
  }
);

export const updateBlog = createAsyncThunk(
  'blog/updateBlog',
  async ({ id, data }: { id: string; data: Partial<Blog> }) => {
    const response = await axios.put(`/admin/blogs/${id}`, data);
    return response.data;
  }
);

export const deleteBlog = createAsyncThunk(
  'blog/deleteBlog',
  async (id: string) => {
    const response = await axios.delete(`/admin/blogs/${id}`);
    return response.data;
  }
);

export const togglePublish = createAsyncThunk(
  'blog/togglePublish',
  async (id: string) => {
    const response = await axios.patch(`/admin/blogs/${id}/publish`);
    return response.data;
  }
);

export const getTrendingBlogs = createAsyncThunk(
  'blog/getTrendingBlogs',
  async (limit: number = 5) => {
    const response = await axios.get(`/admin/blogs/trending/public?limit=${limit}`);
    return response.data;
  }
);

export const getPublicBlogs = createAsyncThunk(
  'blog/getPublicBlogs',
  async (params: { page?: number; limit?: number; category?: string; search?: string } = {}) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
    const response = await axios.get(`/public/blogs?${queryParams.toString()}`);
    return response.data;
  }
);

// Slice
const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentBlog: (state) => {
      state.currentBlog = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get All Blogs
      .addCase(getAllBlogs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllBlogs.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs = action.payload.data.items;
        state.total = action.payload.data.total;
        state.page = action.payload.data.page;
        state.limit = action.payload.data.limit;
      })
      .addCase(getAllBlogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch blogs';
      })
      // Get Blog By Id
      .addCase(getBlogById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getBlogById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBlog = action.payload.data;
      })
      .addCase(getBlogById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch blog';
      })
      // Create Blog
      .addCase(createBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(createBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.blogs.unshift(action.payload.data);
      })
      .addCase(createBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create blog';
      })
      // Update Blog
      .addCase(updateBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.blogs.findIndex((b) => b._id === action.payload.data._id);
        if (index !== -1) {
          state.blogs[index] = action.payload.data;
        }
      })
      .addCase(updateBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update blog';
      })
      // Delete Blog
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.blogs = state.blogs.filter((b) => b._id !== action.meta.arg);
      })
      // Toggle Publish
      .addCase(togglePublish.fulfilled, (state, action) => {
        const index = state.blogs.findIndex((b) => b._id === action.payload.data._id);
        if (index !== -1) {
          state.blogs[index] = action.payload.data;
        }
      })
      // Get Trending Blogs
      .addCase(getTrendingBlogs.fulfilled, (state, action) => {
        state.trendingBlogs = action.payload.data;
      })
      // Get Public Blogs
      .addCase(getPublicBlogs.fulfilled, (state, action) => {
        state.blogs = action.payload.data.items;
        state.total = action.payload.data.total;
      });
  },
});

export const { clearError, clearCurrentBlog } = blogSlice.actions;
export default blogSlice.reducer;

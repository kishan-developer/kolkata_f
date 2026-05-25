import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../axios';

interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  shortDesc: string;
  image: string;
  gallery: string[];
  category: string;
  price: number;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  status: 'active' | 'inactive';
  order: number;
  enrollments: number;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

interface CourseState {
  courses: Course[];
  currentCourse: Course | null;
  total: number;
  page: number;
  limit: number;
  loading: boolean;
  error: string | null;
}

const initialState: CourseState = {
  courses: [],
  currentCourse: null,
  total: 0,
  page: 1,
  limit: 20,
  loading: false,
  error: null,
};

// Async thunks
export const getAllCourses = createAsyncThunk(
  'course/getAllCourses',
  async (params: { page?: number; limit?: number; status?: string; category?: string; level?: string; search?: string } = {}) => {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        queryParams.append(key, String(value));
      }
    });
    const response = await axios.get(`/admin/courses?${queryParams.toString()}`);
    return response.data;
  }
);

export const getCourseById = createAsyncThunk(
  'course/getCourseById',
  async (id: string) => {
    const response = await axios.get(`/admin/courses/${id}`);
    return response.data;
  }
);

export const getCourseBySlug = createAsyncThunk(
  'course/getCourseBySlug',
  async (slug: string) => {
    const response = await axios.get(`/public/courses/${slug}`);
    return response.data;
  }
);

export const createCourse = createAsyncThunk(
  'course/createCourse',
  async (data: Partial<Course>) => {
    const response = await axios.post('/admin/courses', data);
    return response.data;
  }
);

export const updateCourse = createAsyncThunk(
  'course/updateCourse',
  async ({ id, data }: { id: string; data: Partial<Course> }) => {
    const response = await axios.put(`/admin/courses/${id}`, data);
    return response.data;
  }
);

export const deleteCourse = createAsyncThunk(
  'course/deleteCourse',
  async (id: string) => {
    const response = await axios.delete(`/admin/courses/${id}`);
    return response.data;
  }
);

export const reorderCourses = createAsyncThunk(
  'course/reorderCourses',
  async (items: { id: string; order: number }[]) => {
    const response = await axios.put('/admin/courses/reorder', { items });
    return response.data;
  }
);

export const getPublicCourses = createAsyncThunk(
  'course/getPublicCourses',
  async () => {
    const response = await axios.get('/public/courses');
    return response.data;
  }
);

// Slice
const courseSlice = createSlice({
  name: 'course',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearCurrentCourse: (state) => {
      state.currentCourse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get All Courses
      .addCase(getAllCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload.data.items;
        state.total = action.payload.data.total;
        state.page = action.payload.data.page;
        state.limit = action.payload.data.limit;
      })
      .addCase(getAllCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch courses';
      })
      // Get Course By Id
      .addCase(getCourseById.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCourseById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentCourse = action.payload.data;
      })
      .addCase(getCourseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to fetch course';
      })
      // Create Course
      .addCase(createCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(createCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.courses.unshift(action.payload.data);
      })
      .addCase(createCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to create course';
      })
      // Update Course
      .addCase(updateCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.courses.findIndex((c) => c._id === action.payload.data._id);
        if (index !== -1) {
          state.courses[index] = action.payload.data;
        }
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Failed to update course';
      })
      // Delete Course
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.courses = state.courses.filter((c) => c._id !== action.meta.arg);
      })
      // Get Public Courses
      .addCase(getPublicCourses.fulfilled, (state, action) => {
        state.courses = action.payload.data;
      });
  },
});

export const { clearError, clearCurrentCourse } = courseSlice.actions;
export default courseSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const analyzeProfile = createAsyncThunk(
  'analyze/profile',
  async (username, { rejectWithValue }) => {
    const res = await fetch(`${API_URL}/analyze/${username}`, { method: 'POST' });
    const data = await res.json();
    if (!res.ok) return rejectWithValue(data.error || 'Analysis failed');
    return data;
  }
);

const analyzeSlice = createSlice({
  name: 'analyze',
  initialState: {
    data: null,
    loading: false,
    error: null,
    username: '',
  },
  reducers: {
    clearReport: (state) => {
      state.data = null;
      state.error = null;
      state.username = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(analyzeProfile.pending, (state, action) => {
        state.loading = true;
        state.error = null;
        state.username = action.meta.arg;
      })
      .addCase(analyzeProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(analyzeProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearReport } = analyzeSlice.actions;
export default analyzeSlice.reducer;

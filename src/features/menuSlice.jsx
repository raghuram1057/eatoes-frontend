import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosInstance';

export const fetchMenu = createAsyncThunk('menu/fetch', async (query = '') => {
  const response = await api.get(`/menu`);
  return response.data;
});

const menuSlice = createSlice({
  name: 'menu',
  initialState: { items: [], status: 'idle' },
  reducers: {
    updateItemOptimistically: (state, action) => {
      const { id } = action.payload;
      const item = state.items.find(i => i._id === id);
      if (item) item.isAvailable = !item.isAvailable;
    },
    rollbackItem: (state, action) => {
      const { id, originalStatus } = action.payload;
      const item = state.items.find(i => i._id === id);
      if (item) item.isAvailable = originalStatus;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMenu.fulfilled, (state, action) => {
      state.items = action.payload;
    });
  },
});

export const { updateItemOptimistically, rollbackItem } = menuSlice.actions;
export default menuSlice.reducer;
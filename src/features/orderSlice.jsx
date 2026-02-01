import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api/axiosInstance';

// --- THUNKS ---

// 1. Fetch orders (For Orders Page)
export const fetchOrders = createAsyncThunk('orders/fetchAll', async ({ page, status }) => {
  const response = await api.get(`orders?page=${page}&status=${status}`);
  return response.data;
});

// 2. Update status (For Orders Page)
export const updateOrderStatus = createAsyncThunk('orders/updateStatus', async ({ id, status }) => {
  const response = await api.patch(`orders/${id}/status`, { status });
  return response.data;
});

// 3. Fetch Top Sellers (For Dashboard) - YOU WERE MISSING THIS
export const fetchTopSellers = createAsyncThunk('orders/fetchTopSellers', async () => {
  const response = await api.get('orders/analytics/top-sellers');
  return response.data;
});

// --- SLICE ---

const orderSlice = createSlice({
  name: 'orders',
  initialState: {
    list: [],         // <--- Added this (was missing)
    topSellers: [],   // <--- Used by Dashboard
    pagination: { total: 0, pages: 1, currentPage: 1 },
    status: 'idle',
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Handle Orders List
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = 'succeeded';

        state.list = action.payload.data || action.payload;
        state.pagination = action.payload.pagination || { pages: 1 };
      })
      // Handle Status Update
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        const index = state.list.findIndex(o => o._id === action.payload._id);
        if (index !== -1) state.list[index].status = action.payload.status;
      })
      // Handle Top Sellers (Aggregation)
      .addCase(fetchTopSellers.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchTopSellers.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.topSellers = action.payload;
      })
      .addCase(fetchTopSellers.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default orderSlice.reducer;
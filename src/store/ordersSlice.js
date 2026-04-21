import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { uploadOrdersFile, getOrdersByCustomer } from '../services/authService';

export const uploadOrders = createAsyncThunk(
  'orders/upload',
  async (file, { rejectWithValue }) => {
    try {
      const response = await uploadOrdersFile(file);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Upload failed');
    }
  }
);

export const fetchOrdersByCustomer = createAsyncThunk(
  'orders/fetchByCustomer',
  async ({ customerId, limit, offset }, { rejectWithValue }) => {
    try {
      const response = await getOrdersByCustomer(customerId, limit, offset);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Fetch failed');
    }
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    orders: [],
    uploadResult: null,
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(uploadOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(uploadOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.uploadResult = action.payload;
        state.successMessage = 'Orders uploaded successfully!';
      })
      .addCase(uploadOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOrdersByCustomer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrdersByCustomer.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrdersByCustomer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, clearSuccess } = ordersSlice.actions;
export default ordersSlice.reducer;

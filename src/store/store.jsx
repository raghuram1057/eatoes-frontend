import { configureStore } from '@reduxjs/toolkit';
import menuReducer from '../features/menuSlice';
import orderReducer from '../features/orderSlice';

const store = configureStore({
  reducer: {
    menu: menuReducer,
    orders: orderReducer,
  },
});

export default store;  

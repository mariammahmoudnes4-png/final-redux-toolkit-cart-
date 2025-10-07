import { createSlice } from '@reduxjs/toolkit';
import data from './products.json';

const initialState = {
  items: data.items, 
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, { payload }) => {
      state.items = payload;
    },
    decreaseStock: (state, { payload }) => {
      const product = state.items.find(p => p.id === payload);
      if (product && product.count > 0) product.count--;
    },
    increaseStock: (state, { payload }) => {
      const product = state.items.find(p => p.id === payload);
      if (product) product.count++;
    },
    
  },
});

export const { setProducts, decreaseStock, increaseStock } = productsSlice.actions;
export default productsSlice.reducer;

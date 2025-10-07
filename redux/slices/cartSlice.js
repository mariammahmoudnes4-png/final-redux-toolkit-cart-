
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], 
  subtotal: 0,
  tax: 0,
  total: 0,
  totalItems: 0,
};

const calculateTotals = (state) => {
  state.subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  
  state.tax = state.items.reduce(
    (sum, item) => sum + item.quantity * 1.4,
    0
  );

  state.total = state.subtotal + state.tax;

  state.totalItems = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    
    addToCart: (state, { payload }) => {
      const existing = state.items.find((i) => i.id === payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...payload, quantity: 1 });
      }
      calculateTotals(state);
    },

    
    increment: (state, { payload }) => {
      const item = state.items.find((i) => i.id === payload);
      if (item) {
        item.quantity += 1;
      }
      calculateTotals(state);
    },

    
    decrement: (state, { payload }) => {
      const item = state.items.find((i) => i.id === payload);
      if (item) {
        if (item.quantity > 1) item.quantity -= 1;
        else state.items = state.items.filter((i) => i.id !== payload);
      }
      calculateTotals(state);
    },

    
    removeFromCart: (state, { payload }) => {
      state.items = state.items.filter((i) => i.id !== payload);
      calculateTotals(state);
    },

    
    clearCart: (state) => {
      state.items = [];
      state.subtotal = 0;
      state.tax = 0;
      state.total = 0;
      state.totalItems = 0;
    },
  },
});

export const {
  addToCart,
  increment,
  decrement,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

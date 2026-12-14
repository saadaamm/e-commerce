import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",

  initialState: {
    items: [],
    totalPrice: 0,
    totalQuantity: 0,
  },

  reducers: {
    addTocart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    removerItemFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },

    increment: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload,
      );

      if (existingItem) {
        existingItem.quantity += 1;
      }
    },

    decrement: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload,
      );

      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
      }
    },

    calculateTotalQuantity: (state) => {
    let qty = 0;

    state.items.forEach((item) => {
        qty += item.quantity;
    });

    state.totalQuantity = qty;
},

calculateTotalPrice: (state) => {
    let price = 0;

    state.items.forEach((item) => {
        price += item.price * item.quantity;
    });

    state.totalPrice = price;
},






  },
});

export const { addTocart, removerItemFromCart, increment, decrement,calculateTotalQuantity,calculateTotalPrice } =
  cartSlice.actions;
export default cartSlice.reducer;

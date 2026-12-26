import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cart: [],
  wishlist: [],
  discount: 0,
  couponCode: "",
  couponError: "",
};

const cartSlice = createSlice({
  name: "shopping",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;

      const existing = state.cart.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity += 1;
      } else {
        state.cart.push({
          ...product,
          quantity: 1,
        });
      }
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((item) => item.id !== action.payload);
    },

    increaseQuantity: (state, action) => {
      const product = state.cart.find((item) => item.id === action.payload);

      if (product) {
        product.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const product = state.cart.find((item) => item.id === action.payload);

      if (product) {
        if (product.quantity > 1) {
          product.quantity -= 1;
        } else {
          state.cart = state.cart.filter((item) => item.id !== action.payload);
        }
      }
    },

    toggleWishlist: (state, action) => {
      const product = action.payload;

      const exists = state.wishlist.some((item) => item.id === product.id);

      if (exists) {
        state.wishlist = state.wishlist.filter(
          (item) => item.id !== product.id,
        );
      } else {
        state.wishlist.push(product);
      }
    },

    applyCoupon: (state, action) => {
      const code = action.payload.trim().toUpperCase();

      if (code === "SAVE10") {
        state.discount = 10;
        state.couponCode = code;
        state.couponError = "";
      } else if (code === "SAVE20") {
        state.discount = 20;
        state.couponCode = code;
        state.couponError = "";
      } else {
        state.discount = 0;
        state.couponCode = "";
        state.couponError = "Invalid coupon code";
      }
    },

    removeCoupon: (state) => {
      state.discount = 0;
      state.couponCode = "";
      state.couponError = "";
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  toggleWishlist,
  applyCoupon,
  removeCoupon,
} = cartSlice.actions;

export default cartSlice.reducer;

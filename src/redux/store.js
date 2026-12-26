import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"
export default configureStore({
  reducer: {
    shopping: cartReducer,
  },
});
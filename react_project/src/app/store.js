 import productsReducer from "../features/productsSlice";
import cartReducer from "../features/cartSlice";
import { configureStore } from "@reduxjs/toolkit";

 export default configureStore({
  reducer:{
   products:
   productsReducer,
  cart: cartReducer,
  },
});
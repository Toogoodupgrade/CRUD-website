import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store"

export interface CartItem {
  product_id: number;
  product_name: string;
  product_detail: string;
  product_category: string;
  product_price: number;
  quantity: number;
  product_quantity: number
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "carts",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const item = state.items.find(product => product.product_id === action.payload.product_id);
      if (item) {
        if (item.quantity < item.product_quantity) {
          item.quantity += 1
        }
        else {
          alert("สินค้าใน stock มีไม่พอ")
        }
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.product_id !== action.payload)
    },
    clearCart: (state) => {
      state.items = [];
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(i => i.product_id === action.payload);
      if (item && item.quantity < item.product_quantity) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(i => i.product_id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(i => i.product_id !== action.payload);
        }
      }
    },
  }
});

export const { addToCart, removeFromCart, clearCart, incrementQuantity, decrementQuantity } = cartSlice.actions;

export const selectCartCount = (state: RootState) =>
  state.carts?.items?.reduce((total, item) => total + item.quantity, 0) ?? 0;

export default cartSlice.reducer;
export const selectCartItems = (state: RootState) => state.carts.items

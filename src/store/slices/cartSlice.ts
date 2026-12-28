import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { cartFromJSON, cartToJSON, loadFromStorage, saveToStorage } from '../persistence';
import type { CartItem } from '../types';

type CartState = {
  items: Map<number, CartItem>;
};

const initialState: CartState = {
  items: cartFromJSON(loadFromStorage<CartItem[]>('cart')),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<number>) {
      const id = action.payload;
      const existing = state.items.get(id);
      state.items.set(id, { id, qty: existing ? existing.qty + 1 : 1 });
      saveToStorage('cart', cartToJSON(state.items));
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items.delete(action.payload);
      saveToStorage('cart', cartToJSON(state.items));
    },
    incrementQty(state, action: PayloadAction<number>) {
      const item = state.items.get(action.payload);
      if (item) {
        item.qty += 1;
        saveToStorage('cart', cartToJSON(state.items));
      }
    },
    decrementQty(state, action: PayloadAction<number>) {
      const item = state.items.get(action.payload);
      if (!item) return;
      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        state.items.delete(action.payload);
      }
      saveToStorage('cart', cartToJSON(state.items));
    },
    clearCart(state) {
      state.items.clear();
      saveToStorage('cart', []);
    },
  },
});

export default cartSlice.reducer;
export const { addToCart, removeFromCart, incrementQty, decrementQty, clearCart } =
  cartSlice.actions;

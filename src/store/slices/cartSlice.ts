import { createSlice } from '@reduxjs/toolkit';
import { cartFromJSON, loadFromStorage } from '../persistence';
import type { CartItem } from '../types';

interface CartState {
  items: Map<number, CartItem>;
}

const initialState: CartState = {
  items: cartFromJSON(loadFromStorage<CartItem[]>('cart')),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {},
});

export default cartSlice.reducer;

import { describe, it, expect, beforeEach } from 'vitest';
import cartReducer, {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart,
} from './cartSlice';

const init = { items: new Map() };

describe('cartSlice', () => {
  beforeEach(() => localStorage.clear());

  it('addToCart adds new item with qty 1', () => {
    const state = cartReducer(init, addToCart(1));
    expect(state.items.get(1)).toEqual({ id: 1, qty: 1 });
    expect(state.items.size).toBe(1);
  });

  it('addToCart increments existing item', () => {
    let state = cartReducer(init, addToCart(1));
    state = cartReducer(state, addToCart(1));
    expect(state.items.get(1)?.qty).toBe(2);
  });

  it('incrementQty increases quantity', () => {
    const state = cartReducer(cartReducer(init, addToCart(2)), incrementQty(2));
    expect(state.items.get(2)?.qty).toBe(2);
  });

  it('decrementQty decreases quantity above 1', () => {
    let state = cartReducer(init, addToCart(2));
    state = cartReducer(state, addToCart(2));
    state = cartReducer(state, decrementQty(2));
    expect(state.items.get(2)?.qty).toBe(1);
  });

  it('decrementQty removes item when qty is 1', () => {
    const state = cartReducer(cartReducer(init, addToCart(2)), decrementQty(2));
    expect(state.items.has(2)).toBe(false);
  });

  it('removeFromCart deletes item', () => {
    const state = cartReducer(cartReducer(init, addToCart(3)), removeFromCart(3));
    expect(state.items.size).toBe(0);
  });

  it('clearCart empties the cart', () => {
    let state = cartReducer(init, addToCart(1));
    state = cartReducer(state, addToCart(2));
    state = cartReducer(state, clearCart());
    expect(state.items.size).toBe(0);
  });
});

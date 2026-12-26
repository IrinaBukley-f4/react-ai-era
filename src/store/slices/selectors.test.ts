import { describe, it, expect } from 'vitest';
import {
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  selectFavoriteProducts,
  selectFavoritesCount,
} from '../selectors';
import type { Product } from '../types';
import type { RootState } from '../index';

const p1: Product = { id: 1, title: 'A', price: 10, description: '', category: 'c', image: '' };
const p2: Product = { id: 2, title: 'B', price: 20, description: '', category: 'c', image: '' };

const state: RootState = {
  catalog: {
    items: new Map([
      [1, p1],
      [2, p2],
    ]),
  } as RootState['catalog'],
  cart: {
    items: new Map([
      [1, { id: 1, qty: 2 }],
      [2, { id: 2, qty: 1 }],
    ]),
  } as RootState['cart'],
  favorites: { ids: new Set([2]) } as RootState['favorites'],
};

describe('selectors', () => {
  it('selectCartCount sums qty', () => {
    expect(selectCartCount(state)).toBe(3);
  });

  it('selectCartItems joins cart and catalog', () => {
    const items = selectCartItems(state);
    expect(items).toHaveLength(2);
    expect(items[0].product.title).toBe('A');
    expect(items[0].qty).toBe(2);
  });

  it('selectCartTotal sums price * qty', () => {
    expect(selectCartTotal(state)).toBe(10 * 2 + 20 * 1);
  });

  it('selectFavoritesCount returns set size', () => {
    expect(selectFavoritesCount(state)).toBe(1);
  });

  it('selectFavoriteProducts maps favorites to products', () => {
    const favs = selectFavoriteProducts(state);
    expect(favs).toHaveLength(1);
    expect(favs[0].id).toBe(2);
  });
  it('selectCartItems skips items missing from catalog', () => {
    const state: RootState = {
      catalog: { items: new Map([[1, p1]]) } as RootState['catalog'],
      cart: {
        items: new Map([
          [1, { id: 1, qty: 1 }],
          [99, { id: 99, qty: 1 }],
        ]),
      } as RootState['cart'],
      favorites: { ids: new Set() } as RootState['favorites'],
    };
    const items = selectCartItems(state);
    expect(items).toHaveLength(1);
    expect(items[0].product.id).toBe(1);
  });
});

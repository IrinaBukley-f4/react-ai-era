import { describe, it, expect, beforeEach } from 'vitest';
import {
  saveToStorage,
  loadFromStorage,
  cartToJSON,
  cartFromJSON,
  favoritesToJSON,
  favoritesFromJSON,
  catalogToJSON,
  catalogFromJSON,
} from '../persistence';
import type { Product } from '../types';

const p: Product = { id: 1, title: 'T', price: 5, description: '', category: 'c', image: '' };

describe('persistence', () => {
  beforeEach(() => localStorage.clear());

  it('saves and loads value', () => {
    saveToStorage('k', { a: 1 });
    expect(loadFromStorage<{ a: number }>('k')).toEqual({ a: 1 });
  });

  it('returns null for missing key', () => {
    expect(loadFromStorage('nope')).toBeNull();
  });

  it('round-trips catalog Map', () => {
    const map = new Map([[1, p]]);
    const json = catalogToJSON(map);
    expect(catalogFromJSON(json).get(1)).toEqual(p);
  });

  it('round-trips cart Map', () => {
    const map = new Map([[1, { id: 1, qty: 3 }]]);
    expect(cartFromJSON(cartToJSON(map)).get(1)?.qty).toBe(3);
  });

  it('round-trips favorites Set', () => {
    const set = new Set([1, 2]);
    expect(Array.from(favoritesFromJSON(favoritesToJSON(set)))).toEqual([1, 2]);
  });
});

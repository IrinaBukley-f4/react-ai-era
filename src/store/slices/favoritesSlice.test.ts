import { describe, it, expect, beforeEach } from 'vitest';
import favoritesReducer, { toggleFavorite } from './favoritesSlice';

const init = { ids: new Set<number>() };

describe('favoritesSlice', () => {
  beforeEach(() => localStorage.clear());

  it('adds id on first toggle', () => {
    const state = favoritesReducer(init, toggleFavorite(5));
    expect(state.ids.has(5)).toBe(true);
  });

  it('removes id on second toggle', () => {
    const s1 = favoritesReducer(init, toggleFavorite(5));
    const s2 = favoritesReducer(s1, toggleFavorite(5));
    expect(s2.ids.has(5)).toBe(false);
  });
});

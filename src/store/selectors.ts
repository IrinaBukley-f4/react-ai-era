import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';
import type { Product } from './types';

export const selectCatalog = (s: RootState) => s.catalog.items;
export const selectCart = (s: RootState) => s.cart.items;
export const selectFavorites = (s: RootState) => s.favorites.ids;

export const selectCartItems = (s: RootState) =>
  Array.from(s.cart.items.values())
    .map((i) => {
      const product = s.catalog.items.get(i.id);
      return product ? { product, qty: i.qty } : null;
    })
    .filter((x): x is { product: Product; qty: number } => x !== null);

export const selectCartTotal = (s: RootState) =>
  selectCartItems(s).reduce((sum, { product, qty }) => sum + product.price * qty, 0);

export const selectCartCount = (s: RootState) =>
  Array.from(s.cart.items.values()).reduce((n, item) => n + item.qty, 0);

export const selectFavoritesCount = (s: RootState) => s.favorites.ids.size;

export const selectFavoriteProducts = createSelector(
  [selectFavorites, selectCatalog],
  (favoriteIds, catalog): Product[] =>
    Array.from(favoriteIds)
      .map((id) => catalog.get(id))
      .filter((p): p is Product => Boolean(p)),
);

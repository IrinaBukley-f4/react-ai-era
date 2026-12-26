import type { RootState } from './index';

export const selectCatalog = (s: RootState) => s.catalog.items;
export const selectCart = (s: RootState) => s.cart.items;
export const selectFavorites = (s: RootState) => s.favorites.ids;

import { configureStore } from '@reduxjs/toolkit';
import catalogReducer from './slices/catalogSlice';
import cartReducer from './slices/cartSlice';
import favoritesReducer from './slices/favouritesSlice';

export const store = configureStore({
  reducer: {
    catalog: catalogReducer,
    cart: cartReducer,
    favourites: favoritesReducer,
  },
  middleware: (getDefault) =>
    getDefault({
      serializableCheck: {
        // Map и Set не сериализуемы — отключаем проверку для них
        ignoredActions: ['cart/addToCart', 'cart/removeFromCart', 'catalog/fetch/fulfilled'],
        ignoredPaths: ['catalog.items', 'cart.items', 'favorites.ids'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

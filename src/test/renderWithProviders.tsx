import { render, type RenderOptions } from '@testing-library/react';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { Provider } from 'react-redux';
import { ThemeProvider } from 'styled-components';
import type { ReactElement, ReactNode } from 'react';

import catalogReducer from '../store/slices/catalogSlice';
import cartReducer from '../store/slices/cartSlice';
import favoritesReducer from '../store/slices/favoritesSlice';
import { lightTheme } from '../styles/theme';
import type { RootState } from '../store';

const rootReducer = combineReducers({
  catalog: catalogReducer,
  cart: cartReducer,
  favorites: favoritesReducer,
});

export function makeTestStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
  });
}

export function renderWithProviders(
  ui: ReactElement,
  {
    store = makeTestStore(),
    ...options
  }: RenderOptions & { store?: ReturnType<typeof makeTestStore> } = {},
) {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <Provider store={store}>
        <ThemeProvider theme={lightTheme}>{children}</ThemeProvider>
      </Provider>
    );
  }
  return { store, ...render(ui, { wrapper: Wrapper, ...options }) };
}

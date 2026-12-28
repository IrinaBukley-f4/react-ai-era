/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole app here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Layout } from './pages/Layout/Layout';
import { NotFoundPage } from './pages/NotFoundPage/NotFoundPage';
import { CartPage } from './pages/CartPage/CartPage';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';
import { Provider } from 'react-redux';
import { store } from './store';
import { ThemeProvider } from 'styled-components';
import { useEffect } from 'react';
import { ThemeContextProvider, useTheme } from './context/ThemeContext';
import { useAppDispatch } from './store/hooks';
import { fetchCatalog } from './store/slices/catalogSlice';
import { themes } from './styles/theme';
import { GlobalStyle } from './styles/global';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { FavoritesPage } from './pages/FavoritesPage/FavoritesPage';
import { ProductPage } from './pages/ProductPage/ProductPage';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      errorElement: <NotFoundPage />,
      children: [
        { index: true, element: <AboutPage /> },
        { path: 'catalog', element: <CatalogPage /> },
        { path: 'catalog/:id', element: <ProductPage /> },
        { path: 'cart', element: <CartPage /> },
        { path: 'favorites', element: <FavoritesPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL },
);

function ThemedApp() {
  const { mode } = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchCatalog());
  }, [dispatch]);

  return (
    <ThemeProvider theme={themes[mode]}>
      <GlobalStyle />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export function App() {
  return (
    <Provider store={store}>
      <ThemeContextProvider>
        <ThemedApp />
      </ThemeContextProvider>
    </Provider>
  );
}

import { describe, it, expect } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from './Header';
import { ThemeContextProvider } from '../../context/ThemeContext';
import { renderWithProviders, makeTestStore } from '../../test/renderWithProviders';

describe('Header', () => {
  it('renders nav and toggles theme', () => {
    const store = makeTestStore({
      catalog: { items: new Map(), status: 'idle', error: null },
      cart: { items: new Map([[1, { id: 1, qty: 2 }]]) },
      favorites: { ids: new Set([1]) },
    });
    renderWithProviders(
      <MemoryRouter>
        <ThemeContextProvider>
          <Header />
        </ThemeContextProvider>
      </MemoryRouter>,
      { store },
    );

    expect(screen.getByText('Каталог')).toBeInTheDocument();
    expect(screen.getByLabelText('Корзина')).toBeInTheDocument();
    expect(screen.getByLabelText('Избранное')).toBeInTheDocument();

    const toggle = screen.getByLabelText('Переключить тему');
    fireEvent.click(toggle);
    expect(document.documentElement.style.colorScheme).toBe('dark');
  });
});

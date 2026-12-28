import { describe, it, expect, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CatalogPage } from './CatalogPage';
import { renderWithProviders, makeTestStore } from '../../test/renderWithProviders';
import type { Product } from '../../store/types';

const p1: Product = {
  id: 1,
  title: 'Alpha',
  price: 10,
  description: '',
  category: 'men',
  image: 'a.png',
};
const p2: Product = {
  id: 2,
  title: 'Beta',
  price: 20,
  description: '',
  category: 'women',
  image: 'b.png',
};

function renderPage(store = makeTestStore()) {
  return renderWithProviders(
    <MemoryRouter>
      <CatalogPage />
    </MemoryRouter>,
    { store },
  );
}

describe('CatalogPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows loading when catalog is empty', () => {
    renderPage();
    expect(screen.getByText(/Загрузка/iu)).toBeInTheDocument();
  });

  it('renders products and categories', () => {
    const store = makeTestStore({
      catalog: {
        items: new Map([
          [1, p1],
          [2, p2],
        ]),
        status: 'succeeded',
        error: null,
      },
      cart: { items: new Map() },
      favorites: { ids: new Set() },
    });
    renderPage(store);
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('filters by category', () => {
    const store = makeTestStore({
      catalog: {
        items: new Map([
          [1, p1],
          [2, p2],
        ]),
        status: 'succeeded',
        error: null,
      },
      cart: { items: new Map() },
      favorites: { ids: new Set() },
    });
    renderPage(store);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'women' } });
    expect(screen.queryByText('Alpha')).not.toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });
});

describe('CatalogPage', () => {
  it('adds product to cart', () => {
    const store = makeTestStore({
      catalog: { items: new Map([[1, p1]]), status: 'succeeded', error: null },
      cart: { items: new Map() },
      favorites: { ids: new Set() },
    });
    renderPage(store);
    fireEvent.click(screen.getByText('В корзину'));
    expect(store.getState().cart.items.get(1)?.qty).toBe(1);
  });
});

describe('CatalogPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows qty controls when product is already in cart', () => {
    const store = makeTestStore({
      catalog: { items: new Map([[1, p1]]), status: 'succeeded', error: null },
      cart: { items: new Map([[1, { id: 1, qty: 2 }]]) },
      favorites: { ids: new Set() },
    });
    renderPage(store);
    expect(screen.getByText('2')).toBeInTheDocument();
    fireEvent.click(screen.getByText('+'));
    expect(store.getState().cart.items.get(1)?.qty).toBe(3);
  });

  it('shows active favorite star', () => {
    const store = makeTestStore({
      catalog: { items: new Map([[1, p1]]), status: 'succeeded', error: null },
      cart: { items: new Map() },
      favorites: { ids: new Set([1]) },
    });
    renderPage(store);
    expect(screen.getByLabelText('Убрать из избранного')).toBeInTheDocument();
  });
});

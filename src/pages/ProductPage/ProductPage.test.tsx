import { describe, it, expect, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProductPage } from './ProductPage';
import { renderWithProviders, makeTestStore } from '../../test/renderWithProviders';
import type { Product } from '../../store/types';

const p1: Product = {
  id: 1,
  title: 'Alpha',
  price: 10,
  description: 'desc',
  category: 'men',
  image: 'a.png',
  rating: { rate: 4.5, count: 10 },
};

function renderAt(
  id: string,
  store = makeTestStore({
    catalog: { items: new Map([[1, p1]]), status: 'succeeded', error: null },
    cart: { items: new Map() },
    favorites: { ids: new Set() },
  }),
) {
  return renderWithProviders(
    <MemoryRouter initialEntries={[`/catalog/${id}`]}>
      <Routes>
        <Route path="/catalog/:id" element={<ProductPage />} />
      </Routes>
    </MemoryRouter>,
    { store },
  );
}

describe('ProductPage', () => {
  beforeEach(() => localStorage.clear());

  it('renders product details', () => {
    renderAt('1');
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('$10.00')).toBeInTheDocument();
    expect(screen.getByText('desc')).toBeInTheDocument();
  });

  it('adds to cart', () => {
    const store = makeTestStore({
      catalog: { items: new Map([[1, p1]]), status: 'succeeded', error: null },
      cart: { items: new Map() },
      favorites: { ids: new Set() },
    });
    renderAt('1', store);
    fireEvent.click(screen.getByText('В корзину'));
    expect(store.getState().cart.items.get(1)?.qty).toBe(1);
  });

  it('toggles favorite', () => {
    const store = makeTestStore({
      catalog: { items: new Map([[1, p1]]), status: 'succeeded', error: null },
      cart: { items: new Map() },
      favorites: { ids: new Set() },
    });
    renderAt('1', store);
    fireEvent.click(screen.getByLabelText('В избранное'));
    expect(store.getState().favorites.ids.has(1)).toBe(true);
  });

  it('shows not found for missing id', () => {
    renderAt('999');
    expect(screen.getByText(/не найден/iu)).toBeInTheDocument();
  });
});

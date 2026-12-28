import { describe, it, expect, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { FavoritesPage } from './FavoritesPage';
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

function storeWith(favIds: number[], cart = new Map<number, { id: number; qty: number }>()) {
  return makeTestStore({
    catalog: {
      items: new Map([
        [1, p1],
        [2, p2],
      ]),
      status: 'succeeded',
      error: null,
    },
    cart: { items: cart },
    favorites: { ids: new Set(favIds) },
  });
}

function renderPage(store = storeWith([])) {
  return renderWithProviders(
    <MemoryRouter>
      <FavoritesPage />
    </MemoryRouter>,
    { store },
  );
}

describe('FavoritesPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows empty state', () => {
    renderPage(storeWith([]));
    expect(screen.getByText(/Пока здесь ничего нет/iu)).toBeInTheDocument();
  });

  it('renders favorite products', () => {
    renderPage(storeWith([1, 2]));
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('adds to cart from favorites', () => {
    const store = storeWith([1]);
    renderPage(store);
    fireEvent.click(screen.getByText('В корзину'));
    expect(store.getState().cart.items.get(1)?.qty).toBe(1);
  });

  it('removes from favorites', () => {
    const store = storeWith([1, 2]);
    renderPage(store);
    fireEvent.click(screen.getAllByLabelText('Убрать из избранного')[0]);
    expect(store.getState().favorites.ids.has(1)).toBe(false);
  });

  it('shows qty controls for favorited product already in cart', () => {
    const store = storeWith([1], new Map([[1, { id: 1, qty: 1 }]]));
    renderPage(store);
    fireEvent.click(screen.getByText('+'));
    expect(store.getState().cart.items.get(1)?.qty).toBe(2);
  });
});

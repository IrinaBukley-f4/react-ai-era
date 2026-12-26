import { describe, it, expect, beforeEach } from 'vitest';
import { screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CartPage } from './CartPage';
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

function storeWith(cart: Array<[number, number]>) {
  const cartMap = new Map<number, { id: number; qty: number }>();
  cart.forEach(([id, qty]) => cartMap.set(id, { id, qty }));
  return makeTestStore({
    catalog: {
      items: new Map([
        [1, p1],
        [2, p2],
      ]),
      status: 'succeeded',
      error: null,
    },
    cart: { items: cartMap },
    favorites: { ids: new Set() },
  });
}

function renderPage(store = storeWith([])) {
  return renderWithProviders(
    <MemoryRouter>
      <CartPage />
    </MemoryRouter>,
    { store },
  );
}

describe('CartPage', () => {
  beforeEach(() => localStorage.clear());

  it('shows empty state when cart is empty', () => {
    renderPage(storeWith([]));
    expect(screen.getByText(/Корзина пуста/iu)).toBeInTheDocument();
  });

  it('renders items and total', () => {
    renderPage(
      storeWith([
        [1, 2],
        [2, 1],
      ]),
    );
    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    expect(screen.getByText(/\$40\.00/u)).toBeInTheDocument();
  });

  it('increments quantity', () => {
    const store = storeWith([[1, 1]]);
    renderPage(store);
    fireEvent.click(screen.getByLabelText('Увеличить количество'));
    expect(store.getState().cart.items.get(1)?.qty).toBe(2);
  });

  it('decrements quantity and removes at 1', () => {
    const store = storeWith([[1, 1]]);
    renderPage(store);
    fireEvent.click(screen.getByLabelText('Уменьшить количество'));
    expect(store.getState().cart.items.has(1)).toBe(false);
  });

  it('removes item via delete button', () => {
    const store = storeWith([[1, 1]]);
    renderPage(store);
    fireEvent.click(screen.getByText('Удалить'));
    expect(store.getState().cart.items.size).toBe(0);
  });
});

describe('CartPage', () => {
  beforeEach(() => localStorage.clear());
  it('removes item via delete button', () => {
    const store = storeWith([[1, 1]]);
    renderPage(store);
    fireEvent.click(screen.getByText('Удалить'));
    expect(store.getState().cart.items.size).toBe(0);
  });

  it('clears cart', () => {
    const store = storeWith([
      [1, 1],
      [2, 1],
    ]);
    renderPage(store);
    fireEvent.click(screen.getByText('Очистить корзину'));
    expect(store.getState().cart.items.size).toBe(0);
  });

  it('calls alert on checkout', () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    renderPage(storeWith([[1, 1]]));
    fireEvent.click(screen.getByText('Оформить заказ'));
    expect(alertSpy).toHaveBeenCalled();
    alertSpy.mockRestore();
  });
});

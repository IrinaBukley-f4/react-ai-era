import { describe, it, expect, beforeEach } from 'vitest';
import catalogReducer, { fetchCatalog } from './catalogSlice';
import type { Product } from '../types';

const product: Product = {
  id: 1,
  title: 'T-Shirt',
  price: 10,
  description: 'd',
  category: 'men',
  image: 'img',
};

describe('catalogSlice', () => {
  beforeEach(() => localStorage.clear());

  it('handles pending', () => {
    const state = catalogReducer(undefined, { type: fetchCatalog.pending.type });
    expect(state.status).toBe('loading');
  });

  it('handles fulfilled and stores Map', () => {
    const state = catalogReducer(undefined, {
      type: fetchCatalog.fulfilled.type,
      payload: [product],
    });
    expect(state.status).toBe('succeeded');
    expect(state.items.get(1)).toEqual(product);
  });

  it('handles rejected', () => {
    const state = catalogReducer(undefined, {
      type: fetchCatalog.rejected.type,
      error: { message: 'fail' },
    });
    expect(state.status).toBe('failed');
    expect(state.error).toBe('fail');
  });
});

describe('catalogSlice thunk', () => {
  it('fulfills with products', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => ({
        ok: true,
        json: () => [product],
      })),
    );
    const result = await fetchCatalog()(vi.fn(), () => ({}), null);
    expect(result.type).toBe('catalog/fetch/fulfilled');
    expect(result.payload).toEqual([product]);
    vi.unstubAllGlobals();
  });

  it('rejects when response is not ok', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => ({ ok: false })),
    );
    const result = await fetchCatalog()(vi.fn(), () => ({}), null);
    expect(result.type).toBe('catalog/fetch/rejected');
    vi.unstubAllGlobals();
  });

  it('rejects on network error', async () => {
    await vi.stubGlobal(
      'fetch',
      vi.fn(() => {
        throw new Error('boom');
      }),
    );
    const result = await fetchCatalog()(vi.fn(), () => ({}), null);
    expect(result.type).toBe('catalog/fetch/rejected');
    vi.unstubAllGlobals();
  });
});

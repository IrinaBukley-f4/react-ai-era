import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { catalogFromJSON, catalogToJSON, loadFromStorage, saveToStorage } from '../persistence';
import type { Product } from '../types';

interface CatalogState {
  items: Map<number, Product>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CatalogState = {
  items: catalogFromJSON(loadFromStorage<Product[]>('catalog')),
  status: 'idle',
  error: null,
};

export const fetchCatalog = createAsyncThunk<Product[]>('catalog/fetch', () => {
  return fetch('https://fakestoreapi.com/products')
    .then((res) => {
      if (!res.ok) {
        throw new Error('Failed to load catalog');
      }
      return res.json();
    })
    .then((data: unknown) => {
      if (!Array.isArray(data)) {
        throw new TypeError('Invalid catalog format');
      }
      return data as Product[];
    });
});

const catalogSlice = createSlice({
  name: 'catalog',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalog.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCatalog.fulfilled, (state, action: PayloadAction<Product[]>) => {
        const map = new Map<number, Product>();
        action.payload.forEach((prod) => map.set(prod.id, prod));
        state.items = map;
        state.status = 'succeeded';
        saveToStorage('catalog', catalogToJSON(map));
      })
      .addCase(fetchCatalog.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export default catalogSlice.reducer;

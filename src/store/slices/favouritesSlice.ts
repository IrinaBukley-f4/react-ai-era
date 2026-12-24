import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage, favoritesFromJSON } from '../persistence';

interface FavoritesState {
  ids: Set<number>;
}

const initialState: FavoritesState = {
  ids: favoritesFromJSON(loadFromStorage<number[]>('favorites')),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {},
});

export default favoritesSlice.reducer;

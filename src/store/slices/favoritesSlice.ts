import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { loadFromStorage, favoritesFromJSON, saveToStorage, favoritesToJSON } from '../persistence';

interface FavoritesState {
  ids: Set<number>;
}

const initialState: FavoritesState = {
  ids: favoritesFromJSON(loadFromStorage<number[]>('favorites')),
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<number>) {
      const id = action.payload;
      if (state.ids.has(id)) state.ids.delete(id);
      else state.ids.add(id);
      saveToStorage('favorites', favoritesToJSON(state.ids));
    },
  },
});

export default favoritesSlice.reducer;
export const { toggleFavorite } = favoritesSlice.actions;

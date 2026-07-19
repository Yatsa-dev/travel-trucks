import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FavoritesState } from "../../types";

const initialState: FavoritesState = { items: [] };

const slice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<string>) {
      const index = state.items.indexOf(action.payload);
      if (index !== -1) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = slice.actions;
export const favoritesReducer = slice.reducer;

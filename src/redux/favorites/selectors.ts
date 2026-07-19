import { RootState } from "../../types";

export const selectFavorites = (state: RootState): string[] => state.favorites.items;

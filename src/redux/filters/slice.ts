import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FiltersState } from "../../types";

const initialState: FiltersState = {
  features: [],
  form: "",
  location: "",
};

const slice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    changeFilter(state, action: PayloadAction<FiltersState>) {
      state.form = action.payload.form;
      state.location = action.payload.location;
      state.features = action.payload.features;
    },
  },
});

export const { changeFilter } = slice.actions;
export const filtersReducer = slice.reducer;

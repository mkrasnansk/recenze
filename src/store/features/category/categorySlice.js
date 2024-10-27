import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  active: null,
  categories: [],
};

export const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    handleSetActiveCategory: (state, action) => {
      state.active = action.payload;
    },
    handleSetCategories: (state, action) => {
      state.categories = action.payload;
    },
  },
});

export const { handleSetActiveCategory, handleSetCategories } =
  categorySlice.actions;

export default categorySlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  active: null,
};

export const categorySlice = createSlice({
  name: "category",
  initialState,
  reducers: {
    handleSetActiveCategory: (state, action) => {
      state.active = action.payload;
    },
  },
});

export const { handleSetActiveCategory } = categorySlice.actions;

export default categorySlice.reducer;

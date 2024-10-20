import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  searchField: "",
};

export const recenzeSlice = createSlice({
  name: "recenze",
  initialState,
  reducers: {
    handleAddRecenze: (state, action) => {
      console.log(action.payload, "set list");
      state.list = action.payload;
    },
    handleSetSearchField: (state, action) => {
      console.log(action.payload, "cet sear");

      state.searchField = action.payload;
    },
  },
});

export const { handleAddRecenze, handleSetSearchField } = recenzeSlice.actions;

export default recenzeSlice.reducer;

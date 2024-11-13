import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchingValue: "",
  isSearching: false,
  searchingSectionTitles: {
    tag: "Last added",
    title: "Last added reviews",
  },
};

export const searchingSlice = createSlice({
  name: "searching",
  initialState,
  reducers: {
    handleChangeSearchingValue: (state, action) => {
      state.searchingValue = action.payload;
    },
    handleSetIsSearching: (state, action) => {
      state.isSearching = action.payload;
    },
    handleSetSearchSectionTitles: (state, action) => {
      if (action.payload === "search") {
        state.searchingSectionTitles = {
          tag: "Searching section",
          title: "The result of your search",
        };
      } else {
        state.searchingSectionTitles = {
          tag: "Last added",
          title: "Last added reviews",
        };
      }
    },
  },
});

export const {
  handleChangeSearchingValue,
  handleSetIsSearching,
  handleSetSearchSectionTitles,
} = searchingSlice.actions;

export default searchingSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  addingField: "",
};

export const createRecenzeSlice = createSlice({
  name: "createRecenze",
  initialState,
  reducers: {
    handleSetAddingField: (state, action) => {
      state.addingField = action.payload;
    },
  },
});

export const { handleSetAddingField } = createRecenzeSlice.actions;

export default createRecenzeSlice.reducer;

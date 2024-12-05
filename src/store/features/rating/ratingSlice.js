import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	products: [],
};

export const ratingSlice = createSlice({
	name: "rating",
	initialState,
	reducers: {
		toggleRating: (state, action) => {
			if (action.payload.favorite) {
				state.products = [...state.products, action.payload.id];
			} else {
				state.products = state.products.filter((e) => e !== action.payload.id);
			}
		},
	},
});

export const { toggleRating } = ratingSlice.actions;

export default ratingSlice.reducer;

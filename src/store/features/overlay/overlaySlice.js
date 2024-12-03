import { createSlice } from "@reduxjs/toolkit";

const initialState = {
	visible: false,
	cb: () => {
		console.log("cb");
	},
};

export const overlaySlice = createSlice({
	name: "overlay",
	initialState,
	reducers: {
		toggleVisible: (state, action) => {
			state.visible = action.payload;
			console.log("toggel", state.visible);
		},
		handleSetCallbackOverlay: (state, action) => {
			state.cb = action.payload;
		},
		clearCallbackOverlay: (state) => {
			state.cb = () => {};
		},
	},
});

export const { toggleVisible, handleSetCallbackOverlay, clearCallbackOverlay } = overlaySlice.actions;

export default overlaySlice.reducer;

import { combineReducers } from "@reduxjs/toolkit";

import recenzeReducer from "./features/recenze/recenzeSlice";
import modalStateReducer from "./features/modal/modalSlice";
import notificationStateReducer from "./features/notification/notificationSlice";
import createRecenzeReducer from "./features/createRecenze/createRecenzeSlice";
import categoryReducer from "./features/category/categorySlice";
import searchingReducer from "./features/searching/searchingSlice";
import overlayReducer from "./features/overlay/overlaySlice";
import spinerReducer from "./features/eventSpiner/spinerSlice";
import noreplyReducer from "./features/noreply/noreplySlice";

const rootReducer = combineReducers({
	recenze: recenzeReducer,
	createRecenze: createRecenzeReducer,
	modalState: modalStateReducer,
	notificationState: notificationStateReducer,
	category: categoryReducer,
	searching: searchingReducer,
	overlay: overlayReducer,
	spiner: spinerReducer,
	noreply: noreplyReducer,
});

export default rootReducer;

import { combineReducers } from "@reduxjs/toolkit";

import recenzeReducer from "./features/recenze/recenzeSlice";
import modalStateReducer from "./features/modal/modalSlice";
import notificationStateReducer from "./features/notification/notificationSlice";
import createRecenzeReducer from "./features/createRecenze/createRecenzeSlice";
import categoryReducer from "./features/category/categorySlice";
import searchingReducer from "./features/searching/searchingSlice";

const rootReducer = combineReducers({
  recenze: recenzeReducer,
  createRecenze: createRecenzeReducer,
  modalState: modalStateReducer,
  notificationState: notificationStateReducer,
  category: categoryReducer,
  searching: searchingReducer,
});

export default rootReducer;

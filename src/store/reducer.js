import { combineReducers } from "@reduxjs/toolkit";

import recenzeReducer from "./features/recenze/recenzeSlice";
import modalStateReducer from "./features/modal/modalSlice";
import createRecenzeReducer from "./features/createRecenze/createRecenzeSlice";
import categoryReducer from "./features/category/categorySlice";

const rootReducer = combineReducers({
  recenze: recenzeReducer,
  createRecenze: createRecenzeReducer,
  modalState: modalStateReducer,
  category: categoryReducer,
});

export default rootReducer;

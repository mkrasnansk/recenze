import { combineReducers } from "@reduxjs/toolkit";

import recenzeReducer from "./features/recenze/recenzeSlice";
import modalStateReducer from "./features/modal/modalSlice";
import createRecenzeReducer from "./features/createRecenze/createRecenzeSlice";

const rootReducer = combineReducers({
  recenze: recenzeReducer,
  createRecenze: createRecenzeReducer,
  modalState: modalStateReducer,
});

export default rootReducer;

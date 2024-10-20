import { combineReducers } from "@reduxjs/toolkit";

import recenzeReducer from "./features/recenze/recenzeSlice";
import modalStateReducer from "./features/modal/modalSlice";

const rootReducer = combineReducers({
  recenze: recenzeReducer,
  modalState: modalStateReducer,
});

export default rootReducer;

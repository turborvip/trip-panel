import { combineReducers } from "@reduxjs/toolkit";
import tabsReducer from "./tabs/tabs.slice";
import menuReducer from "./menu/menu.slice";

const rootReducer = combineReducers({
  tabs: tabsReducer,
  menu: menuReducer,
});

export default rootReducer;

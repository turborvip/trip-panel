import { PayloadAction, createSlice } from "@reduxjs/toolkit";

export interface MenuState {
  activeMenuKey: string | undefined;
}

const initialState: MenuState = {
  activeMenuKey: undefined,
};

export const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setActiveMenuKey: (state, action: PayloadAction<string>) => {
      state.activeMenuKey = action.payload;
    },
  },
});

export const { setActiveMenuKey } = menuSlice.actions;
export default menuSlice.reducer;

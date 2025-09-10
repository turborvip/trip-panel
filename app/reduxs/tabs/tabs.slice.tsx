import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { TargetKey } from "@/app/components/layout/dashboard/TabDashboard";

export interface ITabItem {
  label: string;
  key: string;
  children: React.ReactElement;
}

export interface TabsState {
  listTabs: ITabItem[];
  activeTabKey: string | undefined;
}

const initialState: TabsState = {
  listTabs: [],

  activeTabKey: undefined,
};

export const tabsSlice = createSlice({
  name: "tabs",
  initialState,
  reducers: {
    setActiveKey: (state, action: PayloadAction<string>) => {
      state.activeTabKey = action.payload;
    },

    addTab: (state, action: PayloadAction<ITabItem>) => {
      const checkExist = state.listTabs.find(
        (tab) => tab.key === action.payload.key
      );
      if (checkExist) {
        state.activeTabKey = checkExist.key;
        return;
      }
      action.payload.children = (
        <div style={{ height: "80vh", overflowY: "auto", padding: "1vh" }}>
          {action.payload.children}
        </div>
      );
      state.listTabs.push(action.payload);
      state.activeTabKey = action.payload.key;
    },

    removeTab: (state, action: PayloadAction<TargetKey>) => {
      const targetIndex = state.listTabs.findIndex(
        (pane) => pane.key === action.payload
      );
      const newPanes = state.listTabs.filter(
        (pane) => pane.key !== action.payload
      );
      if (newPanes.length && action.payload === state.activeTabKey) {
        const { key } =
          newPanes[
            targetIndex === newPanes.length ? targetIndex - 1 : targetIndex
          ];
        state.activeTabKey = key;
      }
      state.listTabs = newPanes;
    },

    closeAll: (state) => {
      state.listTabs = [];
      state.activeTabKey = undefined;
    },
  },
});

export const { setActiveKey, addTab, removeTab, closeAll } = tabsSlice.actions;
export default tabsSlice.reducer;

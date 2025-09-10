import menu from "@/app/(dashboard)/menu";
import { useAppDispatch, useAppSelector } from "@/app/reduxs/hooks";
import { setActiveMenuKey } from "@/app/reduxs/menu/menu.slice";
import { addTab, ITabItem } from "@/app/reduxs/tabs/tabs.slice";
import { Menu } from "antd";
import React from "react";

function MenuDashboard() {
  const { activeMenuKey } = useAppSelector((state) => state.menu);
  const dispatch = useAppDispatch();

  return (
    <Menu
      selectedKeys={activeMenuKey ? [activeMenuKey] : undefined}
      theme="dark"
      mode="inline"
      items={menu}
      onSelect={({ key }) => {
        const menuItem = menu.find((item) => item.key === key);
        if (menuItem) {
          const tabItem: ITabItem = {
            label: menuItem.title,
            key: menuItem.key,
            children: menuItem.component ? menuItem.component : <></>,
          };
          dispatch(addTab(tabItem));
          dispatch(setActiveMenuKey(menuItem.key));
        }
      }}
    />
  );
}

export default MenuDashboard;

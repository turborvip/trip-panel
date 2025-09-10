"use client";
import React, { useState } from "react";
import { Layout, theme } from "antd";
import HeaderDashboard from "../components/layout/dashboard/HeaderDashboard";
import TabDashboard from "../components/layout/dashboard/TabDashboard";
import { Provider } from "react-redux";
import store from "../reduxs/store";
import MenuDashboard from "../components/layout/dashboard/MenuDashboard";
import LogoDashboard from "../components/layout/dashboard/LogoDashboard";

const { Sider, Content } = Layout;

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  return (
    <Provider store={store}>
      <Layout>
        <Sider
          breakpoint="lg"
          trigger={null}
          collapsible
          collapsed={collapsed}
          onCollapse={(value) => setCollapsed(value)}
          onBreakpoint={(broken) => {
            console.log(broken);
          }}
        >
          <LogoDashboard />
          <MenuDashboard />
        </Sider>
        <Layout>
          <HeaderDashboard
            collapsed={collapsed}
            setCollapsed={setCollapsed}
            colorBgContainer={colorBgContainer}
          />
          <Content
            style={{
              height: "93vh",
              padding: "3vh",
              minHeight: 280,
              borderRadius: borderRadiusLG,
              backgroundColor: "gray 100",
            }}
          >
            <TabDashboard />
            {/* <div
            style={{
              height: "100%",
              padding: "2%",
              backgroundColor: "white",
              overflowY: "auto",
            }}
          >
            {children}
          </div> */}
          </Content>
        </Layout>
      </Layout>
    </Provider>
  );
};

export default DashboardLayout;

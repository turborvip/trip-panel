import {
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Col, Dropdown, Flex, Row } from "antd";
import { Header } from "antd/es/layout/layout";
import React from "react";

interface HeaderDashboardProps {
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  colorBgContainer: string;
}

function HeaderDashboard({
  collapsed,
  setCollapsed,
  colorBgContainer,
}: HeaderDashboardProps) {
  const items = [
    {
      key: "1",
      label: "Profile",
      icon: <UserOutlined />,
    },
    {
      key: "2",
      label: "Logout",
      icon: <LogoutOutlined />,
    },
    {
      key: "3",
      label: "Settings",
      icon: <SettingOutlined />,
    },
  ];
  return (
    <Header style={{ padding: 0, background: colorBgContainer, height: "7vh" }}>
      <Row>
        <Col span={12}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
        </Col>
        <Col span={12}>
          <Flex justify={"flex-end"}>
            <div style={{ paddingInlineEnd: 10 }}>
              <Dropdown
                trigger={["click"]}
                menu={{ items }}
                placement="bottomRight"
                arrow={{ pointAtCenter: true }}
              >
                <Avatar icon={<UserOutlined />} />
              </Dropdown>
            </div>
          </Flex>
        </Col>
      </Row>
    </Header>
  );
}

export default HeaderDashboard;

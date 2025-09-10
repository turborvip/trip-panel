"use client";
import ComponentLazyMap from "@/app/components/common/ComponentLazyMap";
import ListDataPage from "@/app/components/ListDataPage/ListTablePage";
import { useAppDispatch } from "@/app/reduxs/hooks";
import { addTab } from "@/app/reduxs/tabs/tabs.slice";
import { UserAddOutlined } from "@ant-design/icons";
import { Form, Input } from "antd";
import React from "react";

function UserPage() {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  return (
    <ListDataPage
      listHeader={{
        title: "User Management",
        meta: {
          title: "User Management",
          description: "This is the user management page",
        },
        buttonActions: [
          {
            label: "Add User",
            onClick: () => {
              dispatch(
                addTab({
                  label: "Create User",
                  key: "create-user",
                  children: <ComponentLazyMap.CreateUser />,
                })
              );
            },
            icon: <UserAddOutlined />,
          },
          {
            label: "Export User",
            onClick: () => {},
            // icon: <UserDeleteOutlined />,
            type: "primary",
            style: { backgroundColor: "teal" },
          },
          {
            label: "Search",
            onClick: () => {
              console.log("Search clicked", form.getFieldValue("username"));
            },
            type: "primary",
          },
        ],
      }}
      listFilter={{
        filters: [
          <Form.Item
            key={"username"}
            label="Username"
            name="username"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input />
          </Form.Item>,
        ],
        form,
      }}
      listTableData={{
        columns: [
          {
            title: "Username",
            dataIndex: "username",
            key: "username",
          },
          {
            title: "Email",
            dataIndex: "email",
            key: "email",
          },
          {
            title: "Role",
            dataIndex: "role",
            key: "role",
          },
          {
            title: "Status",
            dataIndex: "status",
            key: "status",
          },
          {
            title: "Actions",
            key: "actions",
            render: (_, record) => (
              <>
                <a
                  onClick={() =>
                    console.log(`Disable clicked for ${record.username}`)
                  }
                >
                  Disable
                </a>
                <a
                  onClick={() =>
                    console.log(`Enable clicked for ${record.username}`)
                  }
                >
                  Enable
                </a>
                <a
                  onClick={() =>
                    console.log(`Delete clicked for ${record.username}`)
                  }
                >
                  Delete
                </a>
                <a
                  onClick={() => {
                    dispatch(
                      addTab({
                        label: "Edit User",
                        key: `edit-user-${record.id}`,
                        children: (
                          <ComponentLazyMap.ViewUser
                            action={"Edit"}
                            data={record}
                          />
                        ),
                      })
                    );
                    console.log(`Edit clicked for ${record.username}`);
                  }}
                >
                  Edit
                </a>
              </>
            ),
          },
        ],
        dataSource: [
          {
            id: "1",
            key: "1",
            username: "john_doe",
            email: "john_doe@example.com",
            role: "Admin",
            status: "Active",
          },
          {
            id: "2",
            key: "2",
            username: "jane_doe",
            email: "jane_doe@example.com",
            role: "User",
            status: "Inactive",
          },
          {
            id: "3",
            key: "3",
            username: "sam_smith",
            email: "sam_smith@example.com",
            role: "Moderator",
            status: "Active",
          },
          {
            id: "4",
            key: "4",
            username: "alice_jones",
            email: "alice_jones@example.com",
            role: "User",
            status: "Inactive",
          },
        ],
        pagination: {
          current: 1,
          pageSize: 10,
          total: 4,
          onChange: (page, pageSize) => {
            console.log(`Page: ${page}, PageSize: ${pageSize}`);
          },
        },
      }}
    />
  );
}

export default UserPage;

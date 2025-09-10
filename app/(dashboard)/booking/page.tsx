"use client";
import ComponentLazyMap from "@/app/components/common/ComponentLazyMap";
import ListDataPage from "@/app/components/ListDataPage/ListTablePage";
import { useAppDispatch } from "@/app/reduxs/hooks";
import { addTab } from "@/app/reduxs/tabs/tabs.slice";
import { Button, Dropdown, Form, Input, MenuProps } from "antd";
import { AnyObject } from "antd/es/_util/type";
import React from "react";

function BookingManagement() {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();

  const menuAction = (_: unknown, record: AnyObject): MenuProps["items"] => [
    {
      key: "1",
      label: (
        <Button
          onClick={() => {
            dispatch(
              addTab({
                label: "Edit User",
                key: `edit-user-${record.id}`,
                children: (
                  <ComponentLazyMap.ViewUser action={"Edit"} data={record} />
                ),
              })
            );
            console.log(`Edit clicked for ${record.username}`);
          }}
        >
          Edit
        </Button>
      ),
    },
    {
      key: "2",
      label: <Button>View</Button>,
    },
    {
      key: "3",
      label: <Button>Delete</Button>,
    },
  ];

  return (
    <ListDataPage
      listHeader={{
        title: "Booking Management",
        meta: {
          title: "Booking Management",
          description: "This is the booking management page",
        },
        buttonActions: [
          {
            label: "Export Order",
            onClick: () => {},
            // icon: <UserDeleteOutlined />,
            type: "primary",
            style: { backgroundColor: "teal" },
          },
          {
            label: "Search",
            onClick: () => {
              console.log("Search clicked", form.getFieldValue("Order code"));
            },
            type: "primary",
          },
        ],
      }}
      listFilter={{
        filters: [
          <Form.Item
            key={"code"}
            label="Order code"
            name="code"
            rules={[{ required: true, message: "Please input booking code!" }]}
          >
            <Input />
          </Form.Item>,
        ],
        form,
      }}
      listTableData={{
        columns: [
          {
            title: "Code",
            dataIndex: "code",
            key: "code",
          },
          {
            title: "Receive Address",
            dataIndex: "receiveAddress",
            key: "receiveAddress",
          },
          {
            title: "Client",
            dataIndex: "client",
            key: "client",
          },
          {
            title: "Create Date",
            dataIndex: "createAt",
            key: "createAt",
          },
          {
            title: "Status",
            dataIndex: "status",
            key: "status",
          },
          {
            title: "",
            key: "actions",
            render: (_, record) => (
              <Dropdown
                menu={{ items: menuAction(_, record) }}
                placement="bottomRight"
                arrow
              >
                <Button>Actions</Button>
              </Dropdown>
            ),
          },
        ],
        dataSource: [
          {
            id: "1",
            key: "1",
            code: "ORD001",
            receiveAddress: "123 Main St",
            client: "John Doe",
            createAt: "2023-10-01",
            status: "Pending",
          },
          {
            id: "2",
            key: "2",
            code: "ORD002",
            receiveAddress: "456 Elm St",
            client: "Jane Smith",
            createAt: "2023-10-02",
            status: "Completed",
          },
          {
            id: "3",
            key: "3",
            code: "ORD003",
            receiveAddress: "789 Oak St",
            client: "Alice Johnson",
            createAt: "2023-10-03",
            status: "Cancelled",
          },
          {
            id: "4",
            key: "4",
            code: "ORD004",
            receiveAddress: "101 Pine St",
            client: "Bob Brown",
            createAt: "2023-10-04",
            status: "Processing",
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

export default BookingManagement;

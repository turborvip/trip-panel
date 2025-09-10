"use client";

import ComponentLazyMap from "@/app/components/common/ComponentLazyMap";
import { IDataCard } from "@/app/components/ListDataPage/components/ListCardData";
import ListCardPage from "@/app/components/ListDataPage/ListCardPage";
import { useAppDispatch } from "@/app/reduxs/hooks";
import { addTab } from "@/app/reduxs/tabs/tabs.slice";
import { CloseOutlined, EditOutlined } from "@ant-design/icons";
import { Form, Input } from "antd";
import React from "react";

const fakeData = Array.from({ length: 5 }, (_, index) => ({
  id: index.toString(),
  title: `Tour ${index + 1}`,
  description: `Tour ${index + 1} description`,
  status: index % 2 === 0,
  images: [
    "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
  ],
}));

function TourManagement() {
  const [form] = Form.useForm();
  const dispatch = useAppDispatch();
  const [pagination, setPagination] = React.useState({
    current: 1,
    pageSize: 10,
    total: fakeData.length,
  });

  const handleAddEditTab = (data: IDataCard): React.ReactNode => {
    return (
      <EditOutlined
        key="edit"
        onClick={() => {
          dispatch(
            addTab({
              label: "Edit Tour",
              key: `edit-tour-${data.id}`,
              children: (
                <ComponentLazyMap.ViewTour
                  action={"Edit"}
                  data={data}
                  key={data?.id}
                />
              ),
            })
          );
        }}
      />
    );
  };

  return (
    <ListCardPage
      listHeader={{
        title: "Tour Management",
        meta: {
          title: "Tour Management",
          description: "This is the tour management page",
        },
        buttonActions: [
          {
            label: "Add Tour",
            onClick: () => {
              dispatch(
                addTab({
                  label: "Create Tour",
                  key: "create-tour",
                  children: <ComponentLazyMap.CreateTour />,
                })
              );
            },
            // icon: <UserAddOutlined />,
          },
          {
            label: "Export Tour",
            onClick: () => {},
            // icon: <UserDeleteOutlined />,
            type: "primary",
            style: { backgroundColor: "teal" },
          },
          {
            label: "Search",
            onClick: () => {
              form.submit();
            },
            type: "primary",
          },
        ],
      }}
      listFilter={{
        filters: [
          <Form.Item
            key={"name"}
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please input tour name!" }]}
          >
            <Input />
          </Form.Item>,
        ],
        form,
      }}
      listCardData={{
        data: fakeData,
        actions: [<CloseOutlined key="delete" style={{ color: "red" }} />],
        actionEdit: handleAddEditTab,
        apiChangeStatus: "a",
        pagination: {
          onChange: (page, pageSize) => {
            setPagination((pagination) => ({
              ...pagination,
              current: page,
              pageSize,
            }));
          },
          ...pagination,
        },
      }}
    />
  );
}

export default TourManagement;

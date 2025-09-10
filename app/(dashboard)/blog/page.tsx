"use client";

import ComponentLazyMap from "@/app/components/common/ComponentLazyMap";
import { IDataCard } from "@/app/components/ListDataPage/components/ListCardData";
import ListCardPage from "@/app/components/ListDataPage/ListCardPage";
import { useAppDispatch } from "@/app/reduxs/hooks";
import { addTab } from "@/app/reduxs/tabs/tabs.slice";
import { CloseOutlined, EditOutlined } from "@ant-design/icons";
import { Form, Input } from "antd";
import React from "react";

const fakeData = Array.from({ length: 11 }, (_, index) => ({
  id: index.toString(),
  title: `Blog ${
    index + 1
  } Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog Blog `,
  description: `Blog ${
    index + 1
  } description description description description description description description description description description description description description `,
  status: index % 2 === 0,
  state: index % 2 ? "Draft" : "Published",
  images: [
    "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png",
  ],
}));

function BlogManagement() {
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
              label: "Edit Blog",
              key: `edit-blog-${data.id}`,
              children: (
                <ComponentLazyMap.ViewBlog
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
        title: "Blog Management",
        meta: {
          title: "Blog Management",
          description: "This is the blog management page",
        },
        buttonActions: [
          {
            label: "Add Blog",
            onClick: () => {
              dispatch(
                addTab({
                  label: "Create Blog",
                  key: "create-blog",
                  children: <ComponentLazyMap.CreateBlog />,
                })
              );
            },
            // icon: <UserAddOutlined />,
          },
          {
            label: "Export Blog",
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
            key={"title"}
            label="Title"
            name="title"
            rules={[{ required: true, message: "Please input blog title!" }]}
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

export default BlogManagement;

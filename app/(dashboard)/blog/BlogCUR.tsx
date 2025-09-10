"use client";

import { HrCustom } from "@/app/components/common/HrCustom";
import TextEditor from "@/app/components/common/TextEditor";
import UploadImage from "@/app/components/common/UploadImage";
import { Button, Col, DatePicker, Flex, Form, Input, Row } from "antd";
import React, { useEffect } from "react";

interface BlogCRUProps {
  data?: object;
  action: "Create" | "Edit" | "Read";
}

const rangeConfig = {
  rules: [
    { type: "array" as const, required: true, message: "Please select time!" },
  ],
};

const BlogCRU = ({ data, action }: BlogCRUProps) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (action === "Edit") {
      console.log("data", data);
      form.setFieldsValue(data);
    }
  }, []);

  const handleSubmit = () => {
    console.log("form.getFieldsValue();", form.getFieldsValue());
  };
  return (
    <div style={{ padding: "20px" }}>
      <Row>
        <Col span={12}>
          <h1>{action} Blog</h1>
        </Col>
        <Col span={12}>
          <Flex justify={"flex-end"} gap={"small"}>
            <Button type="primary" onClick={handleSubmit}>
              {action}
            </Button>
          </Flex>
        </Col>
      </Row>
      <div>
        <h1></h1>
      </div>
      <HrCustom />
      <Form form={form} layout="vertical" scrollToFirstError>
        <Row gutter={[24, 24]}>
          <Col xs={24} sm={24} md={12} lg={8} xl={8} xxl={8}>
            <Form.Item name="thumbnail" label="Thumbnail">
              <div style={{ display: "flex", paddingLeft: "15%" }}>
                <UploadImage aspect={1} maxImageUpload={10} />
              </div>
            </Form.Item>
          </Col>
          <Col xs={24} sm={24} md={12} lg={16} xl={16} xxl={16}>
            <Row gutter={[24, 24]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <Form.Item
                  name="title"
                  label="Title"
                  rules={[{ required: true, message: "Please input title!" }]}
                >
                  <Input />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <Form.Item name="author" label="Author">
                  <Input />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <Form.Item name="description" label="Description">
                  <Input />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12} xxl={12}>
                <Form.Item name="range-picker" label="Date" {...rangeConfig}>
                  <DatePicker style={{ width: "100%" }} showTime />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24} xxl={24}>
                <TextEditor height="300px" />
              </Col>
            </Row>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default BlogCRU;

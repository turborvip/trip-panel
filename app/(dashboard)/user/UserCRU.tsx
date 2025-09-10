"use client";

import { HrCustom } from "@/app/components/common/HrCustom";
import UploadImage from "@/app/components/common/UploadImage";
import { validatePassword } from "@/app/utils/validate";
import { HomeOutlined, LockOutlined, PhoneOutlined } from "@ant-design/icons";
import {
  Button,
  Col,
  DatePicker,
  Flex,
  Form,
  Input,
  Row,
  Select,
  SelectProps,
} from "antd";
import React, { useEffect } from "react";

interface UserCRUProps {
  data?: object;
  action: "Create" | "Edit" | "Read";
}

const { Option } = Select;

const UserCRU = ({ data, action }: UserCRUProps) => {
  const [form] = Form.useForm();
  const options: SelectProps["options"] = [
    { label: "Admin", value: "admin" },
    { label: "User", value: "user" },
    { label: "Guest", value: "guest" },
  ];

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
          <h1>{action} User</h1>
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
          <Col xs={24} sm={12} md={8}>
            <Form.Item name="avatar" label="Avatar">
              <div style={{ display: "flex", paddingLeft: "15%" }}>
                <UploadImage width={200} height={200} aspect={1} />
              </div>
            </Form.Item>
            <Form.Item name="dob" label="Date of Birth" rules={[]}>
              <DatePicker format="YYYY-MM-DD" style={{ width: "100%" }} />
            </Form.Item>
            <Form.Item name="gender" label="Gender" rules={[]}>
              <Select placeholder="Select gender">
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
                <Option value="other">Other</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col xs={24} sm={12} md={8}>
            <Form.Item
              name="fullname"
              label="Full Name"
              rules={[
                { required: true, message: "Please input your full name!" },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="phone"
              label="Phone number"
              rules={[
                {
                  required: true,
                  message: "Please input your phone number!",
                },
              ]}
            >
              <Input prefix={<PhoneOutlined />} type="number" />
            </Form.Item>
            <Form.Item
              name="email"
              label="E-mail"
              rules={[
                {
                  type: "email",
                  message: "The input is not valid E-mail!",
                },
                {
                  required: true,
                  message: "Please input your E-mail!",
                },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="role"
              label="Role"
              rules={[{ required: true, message: "Please select role!" }]}
            >
              <Select
                mode="multiple"
                allowClear
                style={{ width: "100%" }}
                placeholder="Please select roles"
                defaultValue={["user"]}
                options={options}
              />
            </Form.Item>
            <Form.Item name="address" label="Address">
              <Input prefix={<HomeOutlined />} placeholder="Enter address" />
            </Form.Item>
          </Col>
          <Col
            xs={24}
            sm={12}
            md={8}
            style={{ borderLeft: "1px solid rgb(255, 192, 192)" }}
          >
            <Form.Item
              name="password"
              label="Password"
              rules={[{ validator: validatePassword }]}
              hasFeedback
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Enter password"
              />
            </Form.Item>
            <Form.Item
              name="confirmPassword"
              label="Confirm Password"
              rules={[
                { required: true, message: "Confirm password is required" },
                {
                  validator: (_, value) =>
                    value === form.getFieldValue("password")
                      ? Promise.resolve()
                      : Promise.reject("Passwords do not match"),
                },
              ]}
              hasFeedback
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Confirm password"
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default UserCRU;

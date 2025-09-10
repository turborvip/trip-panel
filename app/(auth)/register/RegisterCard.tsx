"use client";
import {
  Form,
  Input,
  Button,
  DatePicker,
  Select,
  Row,
  Col,
  message,
  Card,
} from "antd";
import {
  UserOutlined,
  LockOutlined,
  MailOutlined,
  PhoneOutlined,
  HomeOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import { validatePassword, validatePhoneNumber } from "@/app/utils/validate";

const { Option } = Select;

const RegisterForm = () => {
  const [form] = Form.useForm();

  const handleSubmit = (values: unknown) => {
    console.log("Form values:", values);
    message.success("Registration successful!");
  };

  return (
    <Card
      title="Register"
      style={{ maxWidth: 600, margin: "auto", marginTop: "50px" }}
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item
          name="name"
          label="Full Name"
          rules={[{ required: true, message: "Full name is required" }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Enter full name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: "Email is required" },
            { type: "email", message: "Email is not valid" },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder="Enter email" />
        </Form.Item>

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

        {/* Date of Birth and Gender in one line */}
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="dob"
              label="Date of Birth"
              rules={[{ required: true, message: "Date of birth is required" }]}
            >
              <DatePicker format="YYYY-MM-DD" style={{ width: "100%" }} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="gender"
              label="Gender"
              rules={[{ required: true, message: "Gender is required" }]}
            >
              <Select placeholder="Select gender">
                <Option value="male">Male</Option>
                <Option value="female">Female</Option>
                <Option value="other">Other</Option>
              </Select>
            </Form.Item>
          </Col>
        </Row>

        {/* Phone Number and Address in one line */}
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Phone Number"
              rules={[
                { required: true, message: "Phone number is required" },
                { validator: validatePhoneNumber },
              ]}
            >
              <Input
                prefix={<PhoneOutlined />}
                placeholder="Enter phone number"
                maxLength={10}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="address"
              label="Address"
              rules={[{ required: true, message: "Address is required" }]}
            >
              <Input prefix={<HomeOutlined />} placeholder="Enter address" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
            Register
          </Button>
        </Form.Item>

        {/* Link to Login Page */}
        <Form.Item>
          <div style={{ textAlign: "center" }}>
            Already have an account? <Link href="/login"></Link>
          </div>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default RegisterForm;

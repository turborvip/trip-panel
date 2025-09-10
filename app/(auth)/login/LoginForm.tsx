"use client";

import { Form, Input, Button, Card, Checkbox, Row, Col, Divider } from "antd";
import { UserOutlined, LockOutlined, GoogleOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useState } from "react";
import "./login-form.style.css";

export default function Login() {
  const [loading, setLoading] = useState(false);

  const onFinish = (values: unknown) => {
    setLoading(true);
    console.log("Received values:", values);
    setTimeout(() => setLoading(false), 2000); // Simulate API call
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
    // Add Google login integration here
  };

  return (
    <div className="login-container">
      <Card title="Login" className="login-card">
        <Form name="login-form" onFinish={onFinish} layout="vertical">
          {/* Email Field */}
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, message: "Please enter your email!" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Enter your email" />
          </Form.Item>

          {/* Password Field */}
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true, message: "Please enter your password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your password"
            />
          </Form.Item>

          {/* Remember Me & Forgot Password */}
          <Form.Item>
            <Row justify="space-between">
              <Col>
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
              </Col>
              <Col>
                <Link href="/forgot-password">Forgot password?</Link>
              </Col>
            </Row>
          </Form.Item>

          {/* Login Button */}
          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Login
            </Button>
          </Form.Item>

          {/* Divider */}
          <Divider>Or</Divider>

          {/* Google Login Button */}
          <Form.Item>
            <Button icon={<GoogleOutlined />} block onClick={handleGoogleLogin}>
              Sign in with Google
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}

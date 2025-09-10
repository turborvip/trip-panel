"use client";
import React from "react";
import { Card, Avatar, Descriptions, Image } from "antd";

const { Meta } = Card;

const ProfilePage: React.FC = () => {
  const fakeData = {
    name: "John Doe",
    avatar: "https://i.pravatar.cc/150?img=3",
    email: "john.doe@example.com",
    role: "Administrator",
    address: "123 Main St, AnyTown, USA",
  };

  return (
    <div style={{ padding: "24px", display: "flex", justifyContent: "center" }}>
      <Card
        cover={
          <Image alt="example" src={fakeData.avatar} width={300} height={200} />
        }
      >
        <Meta
          avatar={<Avatar src={fakeData.avatar} />}
          title={fakeData.name}
          description={fakeData.role}
        />
        <Descriptions column={1} style={{ marginTop: "16px" }}>
          <Descriptions.Item label="Email">{fakeData.email}</Descriptions.Item>
          <Descriptions.Item label="Address">
            {fakeData.address}
          </Descriptions.Item>
        </Descriptions>
      </Card>
    </div>
  );
};

export default ProfilePage;

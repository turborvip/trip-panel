import React from "react";
import UserCRU from "../UserCRU";

interface UserViewProps {
  slug?: string;
  data?: object;
  action: "Create" | "Edit" | "Read";
}

function UserView({ data, action }: UserViewProps) {
  return <UserCRU action={action} data={data} />;
}

export default UserView;

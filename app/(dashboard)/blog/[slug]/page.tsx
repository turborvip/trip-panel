import React from "react";
import BlogCUR from "../BlogCUR";

interface BlogViewProps {
  slug?: string;
  data?: object;
  action: "Create" | "Edit" | "Read";
}

function BlogView({ data, action }: BlogViewProps) {
  return <BlogCUR action={action} data={data} />;
}

export default BlogView;

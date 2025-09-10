import type { Metadata } from "next";
import "./globals.css";
import "react-toastify/dist/ReactToastify.css";
import workSans from "./fonts";
import { AntdRegistry } from "@ant-design/nextjs-registry";
// import { ToastContainer } from "react-toastify";
import { App } from "antd";
export const metadata: Metadata = {
  title: "Trip Admin Panel",
  description: "Admin page for TAP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={workSans.variable}>
        <AntdRegistry>
          <App>
            {children}
            {/* <ToastContainer /> */}
          </App>
        </AntdRegistry>
      </body>
    </html>
  );
}

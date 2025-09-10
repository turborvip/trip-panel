import {
  ContainerOutlined,
  EuroCircleOutlined,
  FileTextOutlined,
  HomeOutlined,
  PictureOutlined,
  SafetyOutlined,
  ToolOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Link from "next/link";
import ComponentLazyMap from "../components/common/ComponentLazyMap";

const menu = [
  {
    key: "dashboard",
    icon: <HomeOutlined />,
    label: <Link href={"../dashboard"}>Home</Link>,
    title: "Dashboard",
    component: <ComponentLazyMap.Dashboard />,
  },
  {
    key: "tour",
    icon: <PictureOutlined />,
    label: <Link href={"../tour"}>Tour</Link>,
    title: "Tour",
    component: <ComponentLazyMap.Tour />,
  },
  {
    key: "booking",
    icon: <ContainerOutlined />,
    label: <Link href={"../booking"}>Booking</Link>,
    title: "Booking",
    component: <ComponentLazyMap.Booking />,
  },
  {
    key: "user",
    icon: <UserOutlined />,
    label: <Link href={"../user"}>User</Link>,
    title: "User",
    component: <ComponentLazyMap.User />,
    // children: [
    //   {
    //     key: "1-1",
    //     label: "option 1-1",
    //   },
    // ],
  },
  {
    key: "blog",
    icon: <FileTextOutlined />,
    label: <Link href={"../blog"}>Blog</Link>,
    title: "Blog",
    component: <ComponentLazyMap.Blog />,
  },
  {
    key: "payment",
    icon: <EuroCircleOutlined />,
    label: <Link href={"../payment"}>Payment</Link>,
    title: "Payment",
  },
  {
    key: "role",
    icon: <SafetyOutlined />,
    label: <Link href={"../role"}>Role</Link>,
    title: "Role",
  },
  {
    key: "system-configuration",
    icon: <ToolOutlined />,
    label: <Link href={"../system-configuration"}>System Config</Link>,
    title: "System Config",
  },
];

export default menu;

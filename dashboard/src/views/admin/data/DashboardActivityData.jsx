import { FiShoppingCart, FiDollarSign, FiUsers } from "react-icons/fi";

export const salesRanges = {
  "1M": {
    categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
    series: [
      { name: "Orders", data: [42, 58, 35, 65] },
      { name: "Revenue", data: [55, 38, 72, 48] },
      { name: "Sellers", data: [28, 45, 32, 52] },
    ],
  },
  "6M": {
    categories: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    series: [
      { name: "Orders", data: [42, 75, 55, 68, 48, 62] },
      { name: "Revenue", data: [58, 92, 48, 40, 68, 52] },
      { name: "Sellers", data: [35, 52, 40, 30, 45, 38] },
    ],
  },
  "1Y": {
    categories: ["Jan", "Feb", "Mar", "Apr", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    series: [
      { name: "Orders", data: [42, 75, 55, 68, 48, 62, 50, 58, 35, 48, 50] },
      { name: "Revenue", data: [58, 92, 48, 40, 68, 52, 50, 57, 30, 38, 50] },
      { name: "Sellers", data: [35, 52, 40, 30, 45, 38, 50, 42, 25, 35, 30] },
    ],
  },
};

export const salesLegend = [
  {
    name: "Orders",
    icon: FiShoppingCart,
    color: "#00B84A",
  },
  {
    name: "Revenue",
    icon: FiDollarSign,
    color: "#68E69A",
  },
  {
    name: "Sellers",
    icon: FiUsers,
    color: "#087A36",
  },
];

export const recentSellerMessages = [
  {
    id: 1,
    name: "Admin",
    message: "New user registered successfully.",
    time: "4 day ago",
    avatar: null,
    unread: true,
  },
  {
    id: 2,
    name: "Admin",
    message: "New user registered successfully.",
    time: "4 day ago",
    avatar: null,
    unread: false,
  },
  {
    id: 3,
    name: "Admin",
    message: "New user registered successfully.",
    time: "4 day ago",
    avatar: null,
    unread: false,
  },
];
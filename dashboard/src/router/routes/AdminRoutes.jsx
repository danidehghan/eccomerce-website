import { AdminDashboard, Orders } from "../lazyPages";

export const adminRoutes = [
  { path: "admin/dashboard", element: <AdminDashboard />, role: "admin" },
  { path: "admin/dashboard/orders", element: <Orders />, role: "admin" },
];

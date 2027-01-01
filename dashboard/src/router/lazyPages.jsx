import { lazy } from "react";

export const Login = lazy(() => import("../views/auth/Login"));
export const Register = lazy(() => import("../views/auth/Register"));
export const AdminLogin = lazy(() => import("../views/auth/AdminLogin"));
export const Home = lazy(() => import("../views/pages/Home"));
export const AdminDashboard = lazy(
  () => import("../views/admin/AdminDashboard"),
);
export const MainLayout = lazy(() => import("../layout/MainLayout"));
export const Orders = lazy(() => import("../views/admin/orders/Orders"));

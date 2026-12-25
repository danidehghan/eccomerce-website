import { lazy } from "react";

export const Login = lazy(() => import("../views/auth/Login"));
export const Register = lazy(() => import("../views/auth/Register"));
export const AdminLogin = lazy(() => import("../views/auth/AdminLogin"));
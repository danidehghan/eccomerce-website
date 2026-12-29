
import { MainLayout } from "../lazyPages";
import { privateRoutes } from "./PrivateRoutes";

export const getRoutes = () => {
  return {
    path: "/",
    element: <MainLayout />,
    children: privateRoutes,
  };
};

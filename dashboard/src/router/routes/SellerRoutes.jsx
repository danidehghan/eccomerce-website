import { Home } from "../lazyPages";

export const sellerRoutes = [
  {
    path: "/",
    element: <Home />,
    ability: ['admin', 'sailer']
  },
];


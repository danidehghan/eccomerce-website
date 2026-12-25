import { Suspense, useState } from "react";
import "./App.css";
import Router from "./router/Router";
import publicRoutes from "./router/routes/PublicRoutes";
import Loading from "./utils/components/Loading";

function App() {
  const [allRoutes, setAllRoutes] = useState([...publicRoutes]);
  return (
    <Suspense fallback={<Loading />}>
      <Router allRoutes={allRoutes} />
    </Suspense>
  );
}

export default App;

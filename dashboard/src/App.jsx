import { Suspense, useEffect, useState } from "react";
import "./App.css";
import Router from "./router/Router";
import publicRoutes from "./router/routes/PublicRoutes";
import Loading from "./utils/components/Loading";
import { getRoutes } from "./router/routes/Index";
import Loader from "./views/components/Loader";

function App() {
  const [allRoutes, setAllRoutes] = useState();

  useEffect(() => {
    const fetchRoutes = async () => {
      const routes = await getRoutes();
      setAllRoutes([...publicRoutes,routes]);
    };
    fetchRoutes();
    // const routes = getRoutes();
    // setAllRoutes([...allRoutes, routes]);
  }, []);

  if(!allRoutes) {
    return <Loader spinnerText={"Loading Page..."}/>
  }

  return (
    <Suspense fallback={<Loading />}>
      <Router allRoutes={allRoutes} />
    </Suspense>
  );
}

export default App;

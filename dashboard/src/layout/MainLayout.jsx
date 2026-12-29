import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import BgMainLayout from "../assets/BgMainLayout.png";
import { useState } from "react";

const MainLayout = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  return (
    <div
      className="bg-cover bg-center bg-no-repeat min-h-screen w-full"
      style={{
        backgroundImage: `url(${BgMainLayout})`,
      }}
    >
      <Header showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />
      <div className="ml-0 lg:ml-70 pt-15 transition-all ">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;

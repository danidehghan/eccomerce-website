import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { Link, useLocation } from "react-router-dom";
import { getNav } from "../navigation/index";
import { IoLogOut } from "react-icons/io5";
import { motion } from "framer-motion";

const Sidebar = ({ showSidebar, setShowSidebar }) => {
  const { pathname } = useLocation();
  const [allNav, setAllNav] = useState([]);

  useEffect(() => {
    const fetchNavs = async () => {
      const navs = await getNav("admin");
      setAllNav(navs);
    };

    fetchNavs();
  }, []);

  return (
    <div>
      <div
        onClick={() => setShowSidebar(false)}
        className={`fixed inset-0 bg-[#22292f80] transition-opacity duration-200 lg:hidden ${
          showSidebar ? "visible opacity-100" : "invisible opacity-0"
        }`}
      ></div>
      <aside
        className={`fixed left-5 top-5 bottom-5 w-65 rounded-[28px] bg-white/90 backdrop-blur-xl border border-white shadow-[0_8px_40px_rgba(0,200,83,0.10)] flex flex-col p-5 z-50 overflow-y-auto transition-transform duration-300 ease-in-out ${
          showSidebar ? "translate-x-0" : "-translate-x-75 lg:translate-x-0"
        }`}
      >
        {/* LOGO */}
        <div className="flex items-center gap-3 px-3 py-5 mb-6">
          <div className="flex items-center flex-col">
            <Link to="/">
              <img src={logo} alt="Logo" />
            </Link>
            <p className="text-xs font-medium tracking-widest text-gray-400 mt-2">
              ADMIN PANEL
            </p>
          </div>
        </div>

        {/* NAVS */}
        <nav className="flex-1">
          <ul className="flex flex-col gap-2">
            {allNav.map((n, i) => {
              const isActive = pathname === n.path;
              return (
                <li key={i}>
                  <Link
                    to={n.path}
                    className={`group relative flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-colors duration-300 ${
                      isActive
                        ? "text-white"
                        : "text-gray-500 hover:text-[#00c853]"
                    }`}
                  >
                    {/* Floating Active Background */}
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-background"
                        className="absolute inset-0 rounded-2xl bg-linear-to-r from-[#009639] to-[#06dd5c] shadow-[0_6px_20px_rgba(0,150,57,0.20)]"
                        transition={{
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Icon */}
                    <span
                      className={`relative z-10 flex text-xl items-center justify-center w-8 h-8 rounded-xl transition-colors duration-300 ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-gray-50 text-gray-500 group-hover:bg-green-100 group-hover:text-[#00c853]"
                      }`}
                    >
                      {n.icon}
                    </span>

                    {/* Title */}
                    <span className="relative z-10 text-sm font-semibold tracking-wide">
                      {n.title}
                    </span>

                    {/* Active Indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-active-indicator"
                        className="absolute right-3 z-10 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
            <li className="w-full block">
              <button className="w-full cursor-pointer group relative flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-300 ease-out text-gray-500 hover:bg-green-50 hover:text-[#00c853]">
                <span className="flex text-xl items-center justify-center w-8 h-8 rounded-xl transition-all duration-300 bg-gray-50 text-gray-500 group-hover:bg-green-100 group-hover:text-[#00c853]">
                  <IoLogOut />
                </span>
                <div className="text-sm font-semibold tracking-wide">
                  Logout
                </div>
              </button>
            </li>
          </ul>
        </nav>
      </aside>
    </div>
  );
};

export default Sidebar;

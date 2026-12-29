import { MdOutlineMenu } from "react-icons/md";
import { FiX, FiSearch, FiBell, FiChevronDown } from "react-icons/fi";
import { useState } from "react";

const Header = ({ showSidebar, setShowSidebar }) => {
  const [searchFocused, setSearchFocused] = useState(false);
  return (
    <header className="fixed top-5 left-0 right-0 px-5 lg:px-7 z-60">
      <div className="ml-0 lg:ml-70 flex items-center justify-between gap-4">
        {/* LEFT SIDE */}
        <div className="flex items-center gap-4">
          {/* MOBILE SIDEBAR TOGGLE */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="cursor-pointer lg:hidden flex items-center justify-center w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-xl border border-white shadow-sm text-[#009639] text-xl hover:bg-green-50 transition-all duration-200"
          >
            {showSidebar ? <FiX /> : <MdOutlineMenu />}
          </button>

          {/* SEARCH BAR */}
          <div
            className={`flex items-center gap-2 h-11 px-3 rounded-full bg-white/90 backdrop-blur-xl border border-white shadow-sm transition-all duration-300 `}
          >
            <FiSearch className="text-xl text-gray-700 shrink-0" />

            <input
              type="text"
              placeholder="Search..."
              onFocus={() => setSearchFocused(true)}
             
              className={`bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400 transition-all duration-300`}
            />

            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-100 text-gray-500 text-xs">
              <span>⌘</span>
              <span>K</span>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">
          {/* Notification */}
          <button className="relative flex items-center justify-center w-10 h-10 text-xl text-gray-700 hover:text-[#009639] transition">
            <FiBell />

            <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-[#00B84A] border-2 border-white" />
          </button>

          {/* Profile */}
          <button className="flex items-center gap-3 group">
            {/* Avatar */}
            <div className="w-11 h-11 rounded-full border-2 border-[#00B84A] p-0.5 bg-white shadow-sm">
              <div className="w-full h-full rounded-full bg-green-100 flex items-center justify-center text-[#009639] font-bold">
                D
              </div>
            </div>

            {/* User Info */}
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-bold text-gray-800">
                Daniyal Dehghan
              </span>

              <span className="text-xs text-gray-500">Admin</span>
            </div>

            <FiChevronDown className="hidden sm:block text-gray-500 group-hover:text-[#009639] transition" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  FiSearch,
  FiChevronDown,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import { ordersData } from "../data/ordersData";
import OrdersTable from "./components/OrdersTable";

const Orders = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchValue, setSearchValue] = useState("");
  const [parPage, setParPage] = useState(5);

  // SEARCH
  const filteredOrders = useMemo(() => {
    const search = searchValue.trim().toLowerCase();

    if (!search) return ordersData;

    return ordersData.filter((group) => {
      return (
        group.customerName.toLowerCase().includes(search) ||
        group.orders.some(
          (order) =>
            order.id.toLowerCase().includes(search) ||
            order.paymentStatus.toLowerCase().includes(search) ||
            order.orderStatus.toLowerCase().includes(search),
        )
      );
    });
  }, [searchValue]);

  // PAGINATION
  const totalPages = Math.ceil(filteredOrders.length / parPage);
  const currentOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * parPage;

    return filteredOrders.slice(startIndex, startIndex + parPage);
  }, [filteredOrders, currentPage, parPage]);

  const changePage = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages || 1));
  };

  const handleSearch = (value) => {
    setSearchValue(value);
    setCurrentPage(1);
  };

  const handleParPage = (value) => {
    setParPage(Number(value));
    setCurrentPage(1);
  };

  const startEntry =
    filteredOrders.length === 0 ? 0 : (currentPage - 1) * parPage + 1;

  const endEntry = Math.min(currentPage * parPage, filteredOrders.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="px-3 md:px-7 py-5"
    >
      {/* Page Heading */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-1.5 h-12 rounded-full bg-linear-to-b from-[#009639] to-[#06dd5c]" />

        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Orders
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Manage and track all customer orders
          </p>
        </div>
      </div>

      {/* Main Orders Card */}
      <div className="bg-white/90 backdrop-blur-xl border border-white rounded-3xl p-4 md:p-6 shadow-[0_8px_35px_rgba(0,150,57,0.07)]">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
          {/* Per Page */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span className="hidden sm:block">Show</span>

            <div className="relative">
              <select
                value={parPage}
                onChange={(e) => handleParPage(e.target.value)}
                className="appearance-none cursor-pointer outline-none border border-gray-200 bg-gray-50 hover:bg-green-50 focus:border-[#009639] rounded-xl pl-4 pr-9 py-2.5 text-sm font-semibold text-gray-700 transition-colors"
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="15">15</option>
                <option value="20">20</option>
              </select>

              <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500" />
            </div>

            <span>entries</span>
          </div>

          {/* Search */}
          <div className="relative w-full sm:w-72">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

            <input
              type="text"
              value={searchValue}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Search orders..."
              className="w-full pl-11 pr-4 py-3 rounded-full border border-gray-200 bg-gray-50/70 text-sm text-gray-700 placeholder:text-gray-400 outline-none focus:border-[#009639] focus:bg-white focus:ring-4 focus:ring-green-100/70 transition-all duration-300"
            />
          </div>
        </div>

        {/* Orders Table */}
        <OrdersTable orders={currentOrders} />

        {/* Footer / Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-5">
          <p className="text-sm text-gray-500">
            Showing{" "}
            <span className="font-semibold text-gray-800">
              {startEntry} to {endEntry}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-gray-800">
              {filteredOrders.length}
            </span>{" "}
            entries
          </p>

          {/* Pagination */}
          <div className="flex items-center gap-2">
            {/* Previous */}
            <button
              type="button"
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-gray-600 hover:bg-green-50 hover:text-[#009639] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              <FiChevronLeft className="text-lg" />
            </button>

            {/* Page Numbers */}
            <AnimatePresence mode="popLayout">
              {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                  <motion.button
                    key={page}
                    type="button"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => changePage(page)}
                    className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      currentPage === page
                        ? "bg-linear-to-r from-[#009639] to-[#06dd5c] text-white shadow-[0_4px_12px_rgba(0,150,57,0.20)]"
                        : "bg-gray-50 text-gray-600 hover:bg-green-50 hover:text-[#009639]"
                    }`}
                  >
                    {page}
                  </motion.button>
                ),
              )}
            </AnimatePresence>

            {/* Next */}
            <button
              type="button"
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages || totalPages === 0}
              aria-label="Next page"
              className="flex items-center justify-center w-10 h-10 rounded-xl border border-gray-200 text-gray-600 hover:bg-green-50 hover:text-[#009639] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200"
            >
              <FiChevronRight className="text-lg" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Orders;

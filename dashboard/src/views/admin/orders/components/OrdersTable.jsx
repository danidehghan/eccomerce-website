import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  FiEye,
  FiChevronDown,
} from "react-icons/fi";

import OrderStatusBadge from "./OrderStatusBadge";

const OrdersTable = ({ orders }) => {
  const [expandedGroups, setExpandedGroups] = useState([]);

  const toggleGroup = (customerId) => {
    setExpandedGroups((prev) =>
      prev.includes(customerId)
        ? prev.filter((id) => id !== customerId)
        : [...prev, customerId]
    );
  };

  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-187 border-collapse text-left">
        <thead>
          <tr className="bg-green-50/80 text-gray-600 text-xs uppercase tracking-wide">
            <th className="px-5 py-4 rounded-l-xl">Order ID</th>
            <th className="px-5 py-4">Price</th>
            <th className="px-5 py-4">Payment Status</th>
            <th className="px-5 py-4">Order Status</th>
            <th className="px-5 py-4">Action</th>
            <th className="px-5 py-4 rounded-r-xl text-center"></th>
          </tr>
        </thead>

        <tbody>
          <AnimatePresence initial={false}>
            {orders.map((group) => {
              const mainOrder = group.orders[0];
              const childOrders = group.orders.slice(1);
              const hasChildren = childOrders.length > 0;
              const isExpanded = expandedGroups.includes(group.customerId);

              return (
                <>
                  {/* Main Order */}
                  <motion.tr
                    key={mainOrder.id}
                    layout
                    className="border-b border-gray-100 hover:bg-green-50/40 transition-colors duration-200"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-gray-800">
                          #{mainOrder.id}
                        </span>

                        {hasChildren && (
                          <span className="text-[10px] font-semibold text-[#009639] bg-green-50 px-2 py-1 rounded-full">
                            {group.orders.length} Orders
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-gray-700">
                      ${mainOrder.price.toLocaleString("en-US")}
                    </td>

                    <td className="px-5 py-4">
                      <OrderStatusBadge status={mainOrder.paymentStatus} />
                    </td>

                    <td className="px-5 py-4">
                      <OrderStatusBadge status={mainOrder.orderStatus} />
                    </td>

                    <td className="px-5 py-4">
                      <button
                        type="button"
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-[#009639] bg-green-50 hover:bg-green-100 transition-colors cursor-pointer"
                      >
                        <FiEye />
                        View
                      </button>
                    </td>

                    <td className="px-5 py-4 text-center">
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => toggleGroup(group.customerId)}
                          aria-label={
                            isExpanded
                              ? "Collapse customer orders"
                              : "Expand customer orders"
                          }
                          aria-expanded={isExpanded}
                          className={`w-9 h-9 inline-flex items-center justify-center rounded-xl text-gray-500 hover:text-[#009639] hover:bg-green-50 transition-all duration-200 cursor-pointer ${
                            isExpanded ? "bg-green-50 text-[#009639]" : ""
                          }`}
                        >
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{
                              duration: 0.3,
                              ease: "easeInOut",
                            }}
                          >
                            <FiChevronDown className="text-lg" />
                          </motion.span>
                        </button>
                      )}
                    </td>
                  </motion.tr>

                  {/* Child Orders */}
                  <AnimatePresence initial={false}>
                    {isExpanded &&
                      childOrders.map((child, index) => (
                        <motion.tr
                          key={child.id}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{
                            duration: 0.25,
                            delay: index * 0.05,
                          }}
                          className="bg-green-50/40 border-b border-green-100"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3 pl-3">
                              <span className="w-5 h-px bg-green-300" />
                              <span className="text-sm font-medium text-gray-700">
                                #{child.id}
                              </span>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-sm text-gray-700">
                            ${child.price.toLocaleString("en-US")}
                          </td>

                          <td className="px-5 py-4">
                            <OrderStatusBadge status={child.paymentStatus} />
                          </td>

                          <td className="px-5 py-4">
                            <OrderStatusBadge status={child.orderStatus} />
                          </td>

                          <td className="px-5 py-4">
                            <button
                              type="button"
                              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-[#009639] bg-white hover:bg-green-100 transition-colors cursor-pointer"
                            >
                              <FiEye />
                              View
                            </button>
                          </td>

                          <td className="px-5 py-4" />
                        </motion.tr>
                      ))}
                  </AnimatePresence>
                </>
              );
            })}
          </AnimatePresence>
        </tbody>
      </table>

      {orders.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <h3 className="text-gray-800 font-semibold">No orders found</h3>
          <p className="text-sm text-gray-400 mt-1">
            Try searching with another order ID.
          </p>
        </div>
      )}
    </div>
  );
};

export default OrdersTable;
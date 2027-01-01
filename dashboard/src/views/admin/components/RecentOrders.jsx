import { recentOrders } from "../data/recentOrderData";
import OrderStatusBadge from "./OrderStatusBadge";
import { Link } from "react-router-dom";

import {
  FiShoppingBag,
  FiArrowRight,
  FiEye,
  FiMoreVertical,
} from "react-icons/fi";

const RecentOrders = () => {
  return (
    <section
      className="
    bg-white/90 backdrop-blur-xl border border-white mt-8 rounded-3xl p-4 
      md:p-5 shadow-[0_5px_25px_rgba(0,150,57,0.06)]
    "
    >
      {/* HEADER */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-green-100 text-[#009639]">
            <FiShoppingBag className="text-xl" />
          </div>

          <h2 className="text-base md:text-lg font-bold text-gray-900">
            Recent Orders
          </h2>
        </div>

        <Link className="flex items-center gap-1.5 text-xs font-semibold text-[#009639] hover:text-green-700 transition">
          View All
          <FiArrowRight />
        </Link>
      </div>

      {/* Responsive Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-175 text-left">
          {/* Table Header */}
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-[11px] uppercase tracking-wide">
              <th className="px-4 py-3 rounded-l-xl font-semibold">Order ID</th>

              <th className="px-4 py-3 font-semibold">Product</th>

              <th className="px-4 py-3 font-semibold">Price</th>

              <th className="px-4 py-3 font-semibold">Payment Status</th>

              <th className="px-4 py-3 font-semibold">Order Status</th>

              <th className="px-4 py-3 font-semibold">Active</th>

              <th className="px-4 py-3 rounded-r-xl"></th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {recentOrders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-100 last:border-0 hover:bg-green-50/40 transition-colors"
              >
                {/* Order ID */}
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-gray-700">
                    #{order.id}
                  </span>
                </td>

                {/* Product */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-green-50 overflow-hidden shrink-0">
                      {order.product.image ? (
                        <img
                          src={order.product.image}
                          alt={order.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#009639]">
                          <FiShoppingBag />
                        </div>
                      )}
                    </div>

                    <span className="text-sm text-gray-700 whitespace-nowrap">
                      {order.product.name}
                    </span>
                  </div>
                </td>

                {/* Price */}
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-gray-700 whitespace-nowrap">
                    ${order.price}
                  </span>
                </td>

                {/* Payment Status */}
                <td className="px-4 py-3">
                  <OrderStatusBadge status={order.paymentStatus} />
                </td>

                {/* Order Status */}
                <td className="px-4 py-3">
                  <OrderStatusBadge status={order.orderStatus} />
                </td>

                {/* Active */}
                <td className="px-4 py-3">
                  <Link className="flex items-center gap-2 text-sm font-medium text-[#009639] hover:text-green-700 transition">
                    <FiEye className="text-base" />
                    View
                  </Link>
                </td>

                {/* Actions */}
                <td className="px-4 py-3">
                  <button className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-500 hover:bg-gray-100 transition">
                    <FiMoreVertical />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentOrders;

import { recentSellerMessages } from "../data/DashboardActivityData";
import { FiMessageCircle, FiArrowRight } from "react-icons/fi";
import { FaUserCircle } from "react-icons/fa";
import { Link } from "react-router-dom";

const RecentSellerMessages = () => {
  return (
    <section className="bg-white/90 backdrop-blur-xl border border-white rounded-3xl p-4 md:p-5 shadow-[0_5px_25px_rgba(0,150,57,0.06)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-2xl bg-green-100 text-[#009639]">
            <FiMessageCircle className="text-xl" />
          </div>

          <h2 className="text-base font-bold text-gray-900 whitespace-nowrap">
            Recent Seller Message
          </h2>
        </div>

        <button className="flex items-center gap-1.5 text-xs font-semibold text-[#009639] hover:text-green-700 transition whitespace-nowrap">
          View All
          <FiArrowRight />
        </button>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-2">
        {recentSellerMessages.map((message) => (
          <div
            key={message.id}
            className={`flex items-center gap-3 p-3 rounded-2xl border transition-all duration-200 ${
              message.unread
                ? "bg-green-50 border-green-100"
                : "bg-white border-gray-100 hover:bg-gray-50"
            }`}
          >
            {/* Avatar */}
            <div className="shrink-0 w-10 h-10 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
              {message.avatar ? (
                <img
                  src={message.avatar}
                  alt={message.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <FaUserCircle className="text-4xl text-gray-400" />
              )}
            </div>

            {/* Message Info */}
            <div className="flex-1 min-w-0">
              <Link className="text-sm font-bold text-gray-800">
                {message.name}
              </Link>

              <p className="text-xs text-gray-600 mt-1 truncate">
                {message.message}
              </p>
            </div>

            {/* Time & Unread */}
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <time className="text-[10px] sm:text-xs text-gray-500 whitespace-nowrap">
                {message.time}
              </time>

              {message.unread && (
                <span className="w-2 h-2 rounded-full bg-[#00B84A]" />
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentSellerMessages;

const statusConfig = {
  pending: {
    label: "Pending",
    className: "bg-amber-50 text-amber-600",
    dot: "bg-amber-500",
  },

  processing: {
    label: "Processing",
    className: "bg-blue-50 text-blue-600",
    dot: "bg-blue-500",
  },

  paid: {
    label: "Paid",
    className: "bg-green-50 text-green-700",
    dot: "bg-green-500",
  },

  shipped: {
    label: "Shipped",
    className: "bg-indigo-50 text-indigo-600",
    dot: "bg-indigo-500",
  },

  completed: {
    label: "Completed",
    className: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
  },

  cancelled: {
    label: "Cancelled",
    className: "bg-gray-100 text-gray-600",
    dot: "bg-gray-500",
  },

  refunded: {
    label: "Refunded",
    className: "bg-purple-50 text-purple-600",
    dot: "bg-purple-500",
  },

  failed: {
    label: "Failed",
    className: "bg-red-50 text-red-600",
    dot: "bg-red-500",
  },
};

const OrderStatusBadge = ({ status }) => {
  const config = statusConfig[status] || statusConfig.pending;

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap ${config.className}`}
    >
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />

      {config.label}
    </span>
  );
};

export default OrderStatusBadge;

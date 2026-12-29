const StatCart = ({
  title,
  value,
  growth,
  icon: Icon,
  iconColor,
  iconBg,
  chartColor,
  chartPath,
}) => {
  return (
    <div
      className="
    flex items-center justify-between gap-3 bg-white/90 backdrop-blur-xl border border-white rounded-3xl 
    p-4 shadow-[0_5px_25px_rgba(0,150,57,0.06)] hover:shadow-[0_8px_30px_rgba(0,150,57,0.12)] transition-all 
    duration-300 min-w-0
    "
    >
      {/* ICON */}
      <div
        className={`shrink-0 flex items-center justify-center w-14 h-14 rounded-2xl ${iconBg}`}
      >
        <Icon className={`text-2xl ${iconColor}`} />
      </div>

      {/* INFO */}
      <div className="flex-1 min-w-0">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 whitespace-nowrap">
          {value}
        </h3>

        <p className="text-xs md:text-sm text-gray-500 mt-1">{title}</p>

        <div className="flex items-center gap-1 mt-2 text-[#00B84A] text-xs font-semibold whitespace-nowrap">
          <span>↑</span>
          <span>{growth}</span>
        </div>
      </div>

      {/* MINI CHART */}
      <div className="w-16.25 sm:w-19 md:w-20 shrink-0 self-end">
        <svg
          viewBox="0 0 100 45"
          className="w-full h-auto overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id={`chart-gradient-${title.replace(/\s+/g, "-")}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={chartColor} stopOpacity="0.25" />
              <stop offset="100%" stopColor={chartColor} stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={`${chartPath} L100 45 L0 45 Z`}
            fill={`url(#chart-gradient-${title.replace(/\s+/g, "-")})`}
          />

          <path
            d={chartPath}
            fill="none"
            stroke={chartColor}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
};

export default StatCart;

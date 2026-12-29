import { useState } from "react";
import Chart from "react-apexcharts";
import { salesRanges, salesLegend } from "../data/DashboardActivityData";
import { FiBarChart2 } from "react-icons/fi";

const SalesOverview = () => {
  const [activeRange, setActiveRange] = useState("1Y");

  const currentData = salesRanges[activeRange];

  const options = {
    chart: {
      type: "bar",
      toolbar: {
        show: false,
      },
      fontFamily: "inherit",
      background: "transparent",
      animations: {
        enabled: true,
        speed: 500,
      },
    },

    colors: ["#00B84A", "#68E69A", "#087A36"],

    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "55%",
        borderRadius: 4,
        borderRadiusApplication: "end",
      },
    },

    dataLabels: {
      enabled: false,
    },

    stroke: {
      show: false,
    },

    grid: {
      borderColor: "#E8F0EB",
      strokeDashArray: 0,
      padding: {
        left: 0,
        right: 0,
      },
    },

    xaxis: {
      categories: currentData.categories,
      axisBorder: {
        show: true,
        color: "#E5E7EB",
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "12px",
        },
      },
    },

    yaxis: {
      min: 0,
      max: 100,
      tickAmount: 5,
      labels: {
        style: {
          colors: "#6B7280",
          fontSize: "12px",
        },
      },
    },

    legend: {
      show: false,
    },

    tooltip: {
      theme: "light",
      shared: true,
      intersect: false,
    },

    fill: {
      opacity: 1,
    },

    responsive: [
      {
        breakpoint: 640,
        options: {
          plotOptions: {
            bar: {
              columnWidth: "65%",
            },
          },
          xaxis: {
            labels: {
              rotate: -35,
              style: {
                fontSize: "10px",
              },
            },
          },
        },
      },
    ],
  };

  return (
    <section
      className="
      min-w-0 bg-white/90 backdrop-blur-xl border border-white rounded-3xl p-4
      md:p-5 shadow-[0_5px_25px_rgba(0,150,57,0.06)]
      "
    >
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-11 h-11 rounded-2xl bg-green-100 text-[#009639]">
            <FiBarChart2 className="text-2xl" />
          </div>

          <div>
            <h2 className="text-lg font-bold text-gray-900">Sales Overview</h2>

            <p className="text-xs text-gray-500 mt-1">
              Your store performance over the last 12 months
            </p>
          </div>
        </div>

        {/* RANGE SELECTOR */}
        <div className="flex items-center gap-1 bg-gray-50 border border-gray-100 rounded-full p-1 self-start sm:self-auto">
          {Object.keys(salesRanges).map((range) => (
            <button
              key={range}
              onClick={() => setActiveRange(range)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeRange === range
                  ? "bg-[#009639] text-white shadow-sm"
                  : "text-gray-500 hover:text-[#009639]"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* LEGEND */}
      <div className="flex flex-wrap justify-end gap-4 mt-5 mb-2">
        {salesLegend.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />

            <span className="text-xs text-gray-600">{item.name}</span>
          </div>
        ))}
      </div>

      {/* CHART */}
      <div className="w-full min-w-0">
        <Chart
          options={options}
          series={currentData.series}
          type="bar"
          height={200}
          width="100%"
        />
      </div>
    </section>
  );
};

export default SalesOverview;

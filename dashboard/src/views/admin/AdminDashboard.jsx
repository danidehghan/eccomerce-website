import DashboardActivity from "./components/DashboardActivity";
import StatCart from "./components/StatCart";
import { dashboardData } from "./data/DashboardData";
import RecentOrders from './components/RecentOrders';

const AdminDashboard = () => {
  return (
    <div className="px-3 md:px-7 py-5">
      {/* TOP STATISTICS */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {dashboardData.map((stat) => {
          return <StatCart key={stat.id} {...stat} />;
        })}
      </div>

      {/* Sales Overview & Recent Messages */}
      <DashboardActivity />

      {/* Recent Orders */}
      <RecentOrders />
    </div>
  );
};

export default AdminDashboard;

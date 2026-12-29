import SalesOverview from "./SalesOverview";
import RecentSellerMessages from "./RecentSellerMessages";

const DashboardActivity = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] gap-5">
      <SalesOverview />
      <RecentSellerMessages />
    </div>
  );
};

export default DashboardActivity;

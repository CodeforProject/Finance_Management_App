import SummaryCards       from "../components/SummaryCards";
import BarChart           from "../components/BarChart";
import MyCards            from "../components/MyCards";
import DonutChart         from "../components/DonutChart";
import LineChart          from "../components/LineChart";
import RecentTransactions from "../components/RecentTransactions";

export default function Dashboard({ role, setActivePage, transactions, setTransactions, stats }) {
  return (
    <div className="dashboard">

      {/* Row 1 — Summary Cards */}
      <SummaryCards stats={stats} />

      {/* Row 2 — Bar Chart + My Cards */}
      <div className="dashboard-row">
        <div className="dashboard-col-left">
          <BarChart monthlyData={stats.monthlyData} />
        </div>
        <div className="dashboard-col-right">
          <MyCards role={role} />
        </div>
      </div>

      {/* Row 3 — Line Chart full width */}
      <LineChart monthlyData={stats.monthlyData} />

      {/* Row 4 — Recent Transactions + Donut Chart */}
      <div className="dashboard-row">
        <div className="dashboard-col-left">
          <RecentTransactions
            role={role}
            setActivePage={setActivePage}
            transactions={transactions}
            setTransactions={setTransactions}
          />
        </div>
        <div className="dashboard-col-right">
          <DonutChart spendingByCategory={stats.spendingByCategory} />
        </div>
      </div>

    </div>
  );
}
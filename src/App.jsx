import { useState, useMemo, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Transactions from "./pages/Transactions";
import Reports from "./pages/Reports";
// import Expenses from "./pages/Expenses";
import Insights from "./pages/Insights";
import Settings from "./pages/Settings";
import Support from "./pages/Support";
import {
  initialTransactions,
  summaryStats,
  computeMonthlyData,
  computeSpendingByCategory,
} from "./data/mockData";
import "./styles/global.css";

export default function App() {
  const [activePage, setActivePage]     = useState("home");
  const [role, setRole]                 = useState("viewer");
  const [theme, setTheme]               = useState("dark");
  const [transactions, setTransactions] = useState(initialTransactions);

  useEffect(() => {
    document.body.className = theme === "light" ? "light" : "";
  }, [theme]);

  const toggleTheme = () => setTheme((t) => t === "dark" ? "light" : "dark");

  // ─── Single source of truth ──────────────────────────────────
  const stats = useMemo(() => {
    const totalIncome  = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return {
      totalBalance:       totalIncome - totalExpense,
      totalBalanceChange: summaryStats.totalBalanceChange,
      income:             totalIncome,
      incomeChange:       summaryStats.incomeChange,
      expenses:           totalExpense,
      expensesChange:     summaryStats.expensesChange,
      credit:             totalIncome,
      creditChange:       summaryStats.creditChange,
      // ── computed chart data from live transactions ──
      monthlyData:        computeMonthlyData(transactions),
      spendingByCategory: computeSpendingByCategory(transactions),
    };
  }, [transactions]);

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <Dashboard role={role} setActivePage={setActivePage} transactions={transactions} setTransactions={setTransactions} stats={stats} />;
      case "transactions":
        return <Transactions role={role} transactions={transactions} setTransactions={setTransactions} stats={stats} />;
      case "reports":
        return <Reports role={role} transactions={transactions} stats={stats} />;
      // case "expenses":
      //   return <Expenses role={role} transactions={transactions} stats={stats} />;
      case "insights":
        return <Insights role={role} transactions={transactions} stats={stats} />;
      case "settings":
        return <Settings role={role} setRole={setRole} theme={theme} toggleTheme={toggleTheme} />;
      case "support":
        return <Support />;
      default:
        return (
          <div className="coming-soon">
            <div className="coming-soon-icon">🚧</div>
            <h2>{activePage.charAt(0).toUpperCase() + activePage.slice(1)}</h2>
            <p>This section is coming soon</p>
          </div>
        );
    }
  };

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-wrapper">
        <header className="topbar">
          <div className="topbar-left">
            <h1 className="page-title">
              {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
            </h1>
          </div>
          <div className="topbar-right">
            <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <div className="role-switcher">
              <span className="role-label">Role:</span>
              <select className="role-dropdown" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="viewer">👁 Viewer</option>
                <option value="admin">⚡ Admin</option>
              </select>
            </div>
            <div className="user-avatar">
              <div className="avatar-circle">{role === "admin" ? "A" : "V"}</div>
              <div className="user-info">
                {/* <span className="user-name">{role === "admin" ? "Admin User" : "Viewer User"}</span>
                <span className={`user-badge ${role}`}>{role}</span> */}
              </div>
            </div>
          </div>
        </header>
        <main className="page-content">{renderPage()}</main>
      </div>
    </div>
  );
}
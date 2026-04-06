const navItems = [
  { id: "home", label: "Home", icon: "🏠" },
  { id: "transactions", label: "Transactions", icon: "🧾" },
  { id: "reports", label: "Reports", icon: "📊" },
  // { id: "expenses", label: "Expenses", icon: "💸" },
  { id: "insights", label: "Insights", icon: "🎯" },
];

const bottomItems = [
  { id: "settings", label: "Settings", icon: "⚙️" },
  { id: "support", label: "Support", icon: "📩" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">F</div>
        <span className="logo-text">Finance Dashboard</span>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {activePage === item.id && <div className="nav-indicator" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-spacer" />

      <nav className="sidebar-nav sidebar-bottom-nav">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="update-banner">
        <div className="update-icon">🚀</div>
        <p className="update-text">New update available</p>
        <button className="update-btn">Update Now</button>
      </div>
    </aside>
  );
}
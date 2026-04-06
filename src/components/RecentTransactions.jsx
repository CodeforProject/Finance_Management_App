import { formatCurrency, formatDate } from "../data/mockData";

export default function RecentTransactions({ role, setActivePage, transactions, setTransactions }) {
  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="recent-section">
      <div className="section-header">
        <div>
          <h3 className="section-title">Recent Transactions</h3>
          <p className="section-sub">Last 4 transactions</p>
        </div>
        <button
          className="view-all-btn"
          onClick={() => setActivePage("transactions")}
        >
          View All →
        </button>
      </div>

      <div className="recent-list">
        {recent.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <p>No transactions yet</p>
          </div>
        ) : (
          recent.map((t) => (
            <div className="recent-item" key={t.id}>

              <div className="recent-info">
                <div className="t-name">{t.name}</div>
                <div className="t-txid">{t.id}</div>
              </div>

              <span className="category-badge">{t.category}</span>
              <span className="t-date">{formatDate(t.date)}</span>
              <span className={`status-badge ${t.status}`}>
                {t.status === "success" ? "✓ Success" : "⏳ Pending"}
              </span>
              <span className={`t-amount ${t.type}`}>
                {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
              </span>

              {role === "admin" && (
                <div className="action-btns">
                  <button className="action-btn edit">✏️</button>
                  <button
                    className="action-btn delete"
                    onClick={() => handleDelete(t.id)}
                  >
                    🗑️
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
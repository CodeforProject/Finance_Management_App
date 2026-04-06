import { useState } from "react";
import { initialTransactions, categories, formatCurrency, formatDate } from "../data/mockData";

export default function TransactionList({ role }) {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date-desc");

  // ─── Filter + Search + Sort ──────────────────────────────────
  const filtered = transactions
    .filter((t) => {
      const matchSearch =
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.company.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === "all" || t.type === filterType;
      const matchCategory = filterCategory === "all" || t.category === filterCategory;
      return matchSearch && matchType && matchCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "date-desc": return new Date(b.date) - new Date(a.date);
        case "date-asc":  return new Date(a.date) - new Date(b.date);
        case "amount-desc": return b.amount - a.amount;
        case "amount-asc":  return a.amount - b.amount;
        default: return 0;
      }
    });

  // ─── Delete (Admin only) ─────────────────────────────────────
  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="transaction-section">

      {/* Header */}
      <div className="section-header">
        <div>
          <h2 className="section-title">Recent Transactions</h2>
          <p className="section-sub">{filtered.length} transactions found</p>
        </div>
      </div>

      {/* Controls */}
      <div className="transaction-controls">

        {/* Search */}
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Filter Type */}
        <select
          className="control-select"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Filter Category */}
        <select
          className="control-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          className="control-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Highest Amount</option>
          <option value="amount-asc">Lowest Amount</option>
        </select>

      </div>

      {/* Table */}
      <div className="transaction-table-wrap">
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Transaction</th>
              <th>Category</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Type</th>
              {role === "admin" && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={role === "admin" ? 7 : 6}>
                  <div className="empty-state">
                    <span className="empty-icon">🔎</span>
                    <p>No transactions found</p>
                    <span>Try adjusting your search or filters</span>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((t) => (
                <tr key={t.id} className="transaction-row">

                  {/* Name */}
                  <td>
                    <div className="transaction-name-cell">
                      <div className="transaction-icon">{t.icon}</div>
                      <div>
                        <div className="t-name">{t.name}</div>
                        <div className="t-company">{t.company}</div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td>
                    <span className="category-badge">{t.category}</span>
                  </td>

                  {/* Date */}
                  <td className="t-date">{formatDate(t.date)}</td>

                  {/* Amount */}
                  <td>
                    <span className={`t-amount ${t.type}`}>
                      {t.type === "income" ? "+" : "-"}
                      {formatCurrency(t.amount)}
                    </span>
                  </td>

                  {/* Status */}
                  <td>
                    <span className={`status-badge ${t.status}`}>
                      {t.status === "success" ? "✓ Success" : "⏳ Pending"}
                    </span>
                  </td>

                  {/* Type */}
                  <td>
                    <span className={`type-badge ${t.type}`}>
                      {t.type === "income" ? "↑ Income" : "↓ Expense"}
                    </span>
                  </td>

                  {/* Admin Actions */}
                  {role === "admin" && (
                    <td>
                      <div className="action-btns">
                        <button className="action-btn edit">✏️ Edit</button>
                        <button
                          className="action-btn delete"
                          onClick={() => handleDelete(t.id)}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  )}

                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}
import { useState } from "react";
import { categories, formatCurrency, formatDate, generateId } from "../data/mockData";

export default function Transactions({ role, transactions, setTransactions, stats }) {
  const [search, setSearch]             = useState("");
  const [filterType, setFilterType]     = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy]             = useState("date-desc");
  const [dateRange, setDateRange]       = useState("all");
  const [customFrom, setCustomFrom]     = useState("");
  const [customTo, setCustomTo]         = useState("");
  const [showModal, setShowModal]       = useState(false);
  const [editingTx, setEditingTx]       = useState(null);
  const [form, setForm]                 = useState({
    name: "", amount: "", type: "expense",
    category: "Shopping", date: "", status: "success",
  });

  // ─── Date range filter ───────────────────────────────────────
  const getDateLimit = () => {
    switch (dateRange) {
      case "1day": {
        const d = new Date();
        d.setDate(d.getDate() - 1);
        return d;
      }
      case "1week": {
        const d = new Date();
        d.setDate(d.getDate() - 7);
        return d;
      }
      case "1month": {
        const d = new Date();
        d.setMonth(d.getMonth() - 1);
        return d;
      }
      case "1year": {
        const d = new Date();
        d.setFullYear(d.getFullYear() - 1);
        return d;
      }
      default: return null;
    }
  };

  // ─── Filter + Sort ───────────────────────────────────────────
  const filtered = transactions
    .filter((t) => {
      const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
      const matchType   = filterType   === "all" || t.type   === filterType;
      const matchStatus = filterStatus === "all" || t.status === filterStatus;

      const txDate = new Date(t.date);
      let matchDate = true;

      if (dateRange === "custom") {
        if (customFrom) matchDate = txDate >= new Date(customFrom);
        if (customTo)   matchDate = matchDate && txDate <= new Date(customTo);
      } else {
        const limit = getDateLimit();
        if (limit) matchDate = txDate >= limit;
      }

      return matchSearch && matchType && matchStatus && matchDate;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "amount-asc":  return a.amount - b.amount;
        case "amount-desc": return b.amount - a.amount;
        case "date-desc":   return new Date(b.date) - new Date(a.date);
        case "date-asc":    return new Date(a.date) - new Date(b.date);
        default: return 0;
      }
    });

  // ─── Delete ──────────────────────────────────────────────────
  const handleDelete = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  // ─── Open Add ────────────────────────────────────────────────
  const openAdd = () => {
    setEditingTx(null);
    setForm({
      name: "", amount: "", type: "expense",
      category: "Shopping",
      date: new Date().toISOString().split("T")[0],
      status: "success",
    });
    setShowModal(true);
  };

  // ─── Open Edit ───────────────────────────────────────────────
  const openEdit = (t) => {
    setEditingTx(t.id);
    setForm({ ...t, amount: String(t.amount) });
    setShowModal(true);
  };

  // ─── Save ────────────────────────────────────────────────────
  const handleSave = () => {
    if (!form.name || !form.amount || !form.date) return;
    if (editingTx) {
      setTransactions((prev) =>
        prev.map((t) =>
          t.id === editingTx
            ? { ...form, id: editingTx, amount: Number(form.amount) }
            : t
        )
      );
    } else {
      setTransactions((prev) => [
        { ...form, id: generateId(), amount: Number(form.amount) },
        ...prev,
      ]);
    }
    setShowModal(false);
  };

  return (
    <div className="transactions-page">

      {/* Summary Row */}
      <div className="tx-summary-row">
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📋</span>
          <div>
            <div className="tx-summary-label">Total Transactions</div>
            <div className="tx-summary-value">{transactions.length}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📈</span>
          <div>
            <div className="tx-summary-label">Total Income</div>
            <div className="tx-summary-value income">{formatCurrency(stats.income)}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📉</span>
          <div>
            <div className="tx-summary-label">Total Expenses</div>
            <div className="tx-summary-value expense">{formatCurrency(stats.expenses)}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">💰</span>
          <div>
            <div className="tx-summary-label">Net Balance</div>
            <div className={`tx-summary-value ${stats.totalBalance >= 0 ? "income" : "expense"}`}>
              {formatCurrency(stats.totalBalance)}
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="transaction-section">

        <div className="section-header">
          <div>
            <h2 className="section-title">All Transactions</h2>
            <p className="section-sub">
              {filtered.length} of {transactions.length} transactions
            </p>
          </div>
          {role === "admin" && (
            <button className="add-tx-btn" onClick={openAdd}>
              + Add Transaction
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="transaction-controls">

          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch("")}>✕</button>
            )}
          </div>

          {/* Type */}
          <select
            className="control-select"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all">Types</option>
            <option value="income">↑ Income</option>
            <option value="expense">↓ Expense</option>
          </select>

          {/* Status */}
          <select
            className="control-select"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="all">Status</option>
            <option value="success">✓ Success</option>
            <option value="pending">⏳ Pending</option>
          </select>

          {/* Sort */}
          <select
            className="control-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="date-desc">Sort</option>
            {/* <option value="date-asc">📅 Oldest First</option> */}
            <option value="amount-desc">↓ High to Low</option>
            <option value="amount-asc">↑ Low to High</option>
          </select>

          {/* Date Range */}
          <select
            className="control-select"
            value={dateRange}
            onChange={(e) => {
              setDateRange(e.target.value);
              setCustomFrom("");
              setCustomTo("");
            }}
          >
            <option value="all">All Time</option>
            <option value="1day">Last 1 Day</option>
            <option value="1week">Last 1 Week</option>
            <option value="1month">Last 1 Month</option>
            <option value="1year">Last 1 Year</option>
            <option value="custom">Custom Range</option>
          </select>

        </div>

        {/* Custom date inputs */}
        {dateRange === "custom" && (
          <div className="custom-date-row">
            <div className="custom-date-group">
              <label className="custom-date-label">From</label>
              <input
                className="form-input custom-date-input"
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
              />
            </div>
            <div className="custom-date-sep">→</div>
            <div className="custom-date-group">
              <label className="custom-date-label">To</label>
              <input
                className="form-input custom-date-input"
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
              />
            </div>
            <button
              className="control-select"
              style={{ cursor: "pointer", color: "var(--accent-red)" }}
              onClick={() => { setCustomFrom(""); setCustomTo(""); }}
            >
              ✕ Clear
            </button>
          </div>
        )}

        {/* Table */}
        <div className="transaction-table-wrap" style={{ marginTop: "16px" }}>
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Txn ID</th>
                <th>Name</th>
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
                  <td colSpan={role === "admin" ? 8 : 7}>
                    <div className="empty-state">
                      <span className="empty-icon">🔎</span>
                      <p>No transactions found</p>
                      <span>Try adjusting your filters or date range</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((t) => (
                  <tr key={t.id} className="transaction-row">
                    <td><span className="txn-id">{t.id}</span></td>
                    <td><span className="t-name">{t.name}</span></td>
                    <td><span className="category-badge">{t.category}</span></td>
                    <td className="t-date">{formatDate(t.date)}</td>
                    <td>
                      <span className={`t-amount ${t.type}`}>
                        {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                      </span>
                    </td>
                    <td>
                      <span className={`status-badge ${t.status}`}>
                        {t.status === "success" ? "✓ Success" : "⏳ Pending"}
                      </span>
                    </td>
                    <td>
                      <span className={`type-badge ${t.type}`}>
                        {t.type === "income" ? "↑ Income" : "↓ Expense"}
                      </span>
                    </td>
                    {role === "admin" && (
                      <td>
                        <div className="action-btns">
                          <button className="action-btn edit" onClick={() => openEdit(t)}>✏️ Edit</button>
                          <button className="action-btn delete" onClick={() => handleDelete(t.id)}>🗑️ Delete</button>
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

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingTx ? "Edit Transaction" : "Add Transaction"}</h3>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Transaction ID</label>
                <input
                  className="form-input"
                  value={editingTx ? editingTx : "Auto-generated on save"}
                  disabled
                  style={{ opacity: 0.5, cursor: "not-allowed" }}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Transaction Name *</label>
                  <input
                    className="form-input"
                    placeholder="e.g. Netflix Subscription"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Amount (₹) *</label>
                  <input
                    className="form-input"
                    type="number"
                    placeholder="e.g. 1500"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Type</label>
                  <select
                    className="form-input"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Category</label>
                  <select
                    className="form-input"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                  >
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date *</label>
                  <input
                    className="form-input"
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Status</label>
                  <select
                    className="form-input"
                    value={form.status}
                    onChange={(e) => setForm({ ...form, status: e.target.value })}
                  >
                    <option value="success">Success</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-cancel" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="modal-save" onClick={handleSave}>
                {editingTx ? "Save Changes" : "Add Transaction"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
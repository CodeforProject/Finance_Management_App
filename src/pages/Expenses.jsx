import { formatCurrency } from "../data/mockData";

export default function Expenses({ role, transactions, stats }) {
  const expenseOnly       = transactions.filter((t) => t.type === "expense");
  const spendingByCategory = stats.spendingByCategory || [];
  const topCategory       = spendingByCategory[0];

  return (
    <div className="expenses-page">

      <div className="tx-summary-row">
        <div className="tx-summary-card">
          <span className="tx-summary-icon">💸</span>
          <div>
            <div className="tx-summary-label">Total Spent</div>
            <div className="tx-summary-value expense">{formatCurrency(stats.expenses)}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📦</span>
          <div>
            <div className="tx-summary-label">Expense Transactions</div>
            <div className="tx-summary-value">{expenseOnly.length}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">🔥</span>
          <div>
            <div className="tx-summary-label">Top Category</div>
            <div className="tx-summary-value">{topCategory ? topCategory.category : "N/A"}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📊</span>
          <div>
            <div className="tx-summary-label">Avg per Transaction</div>
            <div className="tx-summary-value">
              {expenseOnly.length > 0 ? formatCurrency(Math.round(stats.expenses / expenseOnly.length)) : "₹0"}
            </div>
          </div>
        </div>
      </div>

      <div className="expenses-grid">

        {/* Donut Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Spending Breakdown</h3>
              <p className="chart-sub">By category — from your transactions</p>
            </div>
          </div>
          {spendingByCategory.length === 0 ? (
            <div className="empty-state"><span className="empty-icon">🍩</span><p>No expense data</p></div>
          ) : (
            <>
              <div className="donut-wrap">
                <svg viewBox="0 0 200 200" className="donut-svg donut-svg-lg">
                  {(() => {
                    const radius = 70;
                    const circumference = 2 * Math.PI * radius;
                    let offset = 0;
                    return spendingByCategory.map((cat, i) => {
                      const dash = (cat.percent / 100) * circumference;
                      const gap  = circumference - dash;
                      const seg  = (
                        <circle
                          key={i} cx="100" cy="100" r={radius}
                          fill="none" stroke={cat.color} strokeWidth="28"
                          strokeDasharray={`${dash} ${gap}`}
                          strokeDashoffset={-offset}
                          transform="rotate(-90 100 100)"
                          className="donut-segment"
                        />
                      );
                      offset += dash;
                      return seg;
                    });
                  })()}
                  <text x="100" y="92"  textAnchor="middle" className="donut-center-label">Total Spent</text>
                  <text x="100" y="112" textAnchor="middle" className="donut-center-value">
                    ₹{(stats.expenses / 1000).toFixed(1)}k
                  </text>
                </svg>
              </div>
              <div className="donut-legend">
                {spendingByCategory.map((cat) => (
                  <div className="donut-legend-item" key={cat.category}>
                    <div className="donut-legend-dot" style={{ background: cat.color }}></div>
                    <span className="donut-legend-name">{cat.category}</span>
                    <span className="donut-legend-amount">{formatCurrency(cat.amount)}</span>
                    <span className="donut-legend-percent">{cat.percent}%</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Category Breakdown */}
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Category Details</h3>
              <p className="chart-sub">Amount spent per category</p>
            </div>
          </div>
          {spendingByCategory.length === 0 ? (
            <div className="empty-state"><span className="empty-icon">📂</span><p>No categories</p></div>
          ) : (
            <div className="category-breakdown-list">
              {spendingByCategory.map((cat) => (
                <div className="category-breakdown-item" key={cat.category}>
                  <div className="cb-left">
                    <div className="cb-color-dot" style={{ background: cat.color }}></div>
                    <div>
                      <div className="cb-name">{cat.category}</div>
                      <div className="cb-percent">{cat.percent}% of total</div>
                    </div>
                  </div>
                  <div className="cb-right">
                    <div className="cb-amount">{formatCurrency(cat.amount)}</div>
                    <div className="cb-bar-wrap">
                      <div className="cb-bar-bg">
                        <div className="cb-bar-fill" style={{ width: `${cat.percent}%`, background: cat.color }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Expense Table */}
      <div className="transaction-section">
        <div className="section-header">
          <div>
            <h3 className="section-title">All Expense Transactions</h3>
            <p className="section-sub">{expenseOnly.length} expense records</p>
          </div>
        </div>
        <div className="transaction-table-wrap">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Transaction</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {expenseOnly.length === 0 ? (
                <tr><td colSpan={6}><div className="empty-state"><span className="empty-icon">🔎</span><p>No expenses found</p></div></td></tr>
              ) : (
                expenseOnly.map((t, i) => (
                  <tr className="transaction-row" key={t.id}>
                    <td className="t-index">{i + 1}</td>
                    <td>
                      <div className="transaction-name-cell">
                        <div className="transaction-icon">{t.icon}</div>
                        <div>
                          <div className="t-name">{t.name}</div>
                          <div className="t-company">{t.company}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="category-badge">{t.category}</span></td>
                    <td className="t-date">{t.date}</td>
                    <td><span className="t-amount expense">-{formatCurrency(t.amount)}</span></td>
                    <td>
                      <span className={`status-badge ${t.status}`}>
                        {t.status === "success" ? "✓ Success" : "⏳ Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
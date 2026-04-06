import { useState, useMemo } from "react";

export default function BarChart({ transactions }) {
  const [tooltip, setTooltip] = useState(null);

  const chartData = useMemo(() => {
    if (!transactions || transactions.length === 0) return [];

    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const oneYearAgo = new Date(now);
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);

    const filtered = transactions.filter((t) => {
      const d = new Date(t.date);
      d.setHours(0, 0, 0, 0);
      return d >= oneYearAgo;
    });

    const monthMap = {};
    filtered.forEach((t) => {
      const d   = new Date(t.date);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = d.toLocaleString("en-IN", { month: "short" });
      if (!monthMap[key]) monthMap[key] = { month: label, key, income: 0, expenses: 0 };
      if (t.type === "income")  monthMap[key].income   += t.amount;
      if (t.type === "expense") monthMap[key].expenses += t.amount;
    });

    return Object.values(monthMap)
      .sort((a, b) => a.key.localeCompare(b.key))
      .map(({ key, ...rest }) => ({ ...rest, balance: rest.income - rest.expenses }));
  }, [transactions]);

  if (!chartData || chartData.length === 0) {
    return (
      <div className="chart-card">
        <div className="empty-state">
          <span className="empty-icon">📊</span>
          <p>No data for last 1 year</p>
        </div>
      </div>
    );
  }

  const maxValue = Math.max(
    ...chartData.map((d) => Math.max(d.income, d.expenses))
  );

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Transaction Reports</h3>
          <p className="chart-sub">Last 12 months</p>
        </div>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-dot income"></div>
          <span>Income</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot expense"></div>
          <span>Expense</span>
        </div>
      </div>

      {tooltip && (
        <div
          className="chart-tooltip-fixed"
          style={{ top: tooltip.y - 120, left: tooltip.x }}
        >
          <div className="btt-month">{tooltip.d.month}</div>
          <div className="btt-row">
            <span className="btt-dot income-dot"></span>
            <span className="btt-label">Income</span>
            <span className="btt-value income">
              ₹{(tooltip.d.income / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="btt-row">
            <span className="btt-dot expense-dot"></span>
            <span className="btt-label">Expense</span>
            <span className="btt-value expense">
              ₹{(tooltip.d.expenses / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="btt-row">
            <span className="btt-dot balance-dot"></span>
            <span className="btt-label">Balance</span>
            <span className={`btt-value ${tooltip.d.balance >= 0 ? "income" : "expense"}`}>
              ₹{(tooltip.d.balance / 1000).toFixed(1)}k
            </span>
          </div>
        </div>
      )}

      <div className="bar-chart-scroll-wrap">
        <div
          className="bar-chart"
          style={{ minWidth: `${chartData.length * 56}px` }}
        >
          {chartData.map((d) => {
            const incomeH  = maxValue > 0 ? (d.income   / maxValue) * 100 : 0;
            const expenseH = maxValue > 0 ? (d.expenses / maxValue) * 100 : 0;
            const isHovered = tooltip?.d?.month === d.month;
            return (
              <div
                className={`bar-group ${isHovered ? "bar-group-hovered" : ""}`}
                key={d.month}
                onMouseEnter={(e) => setTooltip({ d, x: e.clientX, y: e.clientY })}
                onMouseMove={(e) =>
                  setTooltip((prev) => prev ? { ...prev, x: e.clientX, y: e.clientY } : null)
                }
                onMouseLeave={() => setTooltip(null)}
              >
                <div className="bars">
                  <div className="bar income-bar"  style={{ height: `${incomeH}%` }}></div>
                  <div className="bar expense-bar" style={{ height: `${expenseH}%` }}></div>
                </div>
                <span className="bar-label">{d.month}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
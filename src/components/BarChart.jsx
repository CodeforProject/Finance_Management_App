import { useState } from "react";

export default function BarChart({ monthlyData }) {
  const [tooltip, setTooltip] = useState(null);

  if (!monthlyData || monthlyData.length === 0) {
    return (
      <div className="chart-card">
        <div className="empty-state">
          <span className="empty-icon">📊</span>
          <p>No chart data available</p>
        </div>
      </div>
    );
  }

  const maxValue = Math.max(
    ...monthlyData.map((d) => Math.max(d.income, d.expenses))
  );

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Transaction Reports</h3>
          <p className="chart-sub">{monthlyData.length} months of data</p>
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

      {/* Fixed tooltip rendered at cursor position */}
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
        </div>
      )}

      <div className="bar-chart-scroll-wrap">
        <div
          className="bar-chart"
          style={{ minWidth: `${monthlyData.length * 56}px` }}
        >
          {monthlyData.map((d) => {
            const incomeH  = maxValue > 0 ? (d.income   / maxValue) * 100 : 0;
            const expenseH = maxValue > 0 ? (d.expenses / maxValue) * 100 : 0;
            const isHovered = tooltip?.d?.month === d.month;

            return (
              <div
                className={`bar-group ${isHovered ? "bar-group-hovered" : ""}`}
                key={d.month}
                onMouseEnter={(e) =>
                  setTooltip({ d, x: e.clientX, y: e.clientY })
                }
                onMouseMove={(e) =>
                  setTooltip((prev) =>
                    prev ? { ...prev, x: e.clientX, y: e.clientY } : null
                  )
                }
                onMouseLeave={() => setTooltip(null)}
              >
                <div className="bars">
                  <div
                    className="bar income-bar"
                    style={{ height: `${incomeH}%` }}
                  ></div>
                  <div
                    className="bar expense-bar"
                    style={{ height: `${expenseH}%` }}
                  ></div>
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
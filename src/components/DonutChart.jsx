import { useState, useMemo } from "react";
import { formatCurrency, categoryColors } from "../data/mockData";

export default function DonutChart({ transactions }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const spendingByCategory = useMemo(() => {
    if (!transactions || transactions.length === 0) return [];

    const catMap = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        if (!catMap[t.category]) catMap[t.category] = 0;
        catMap[t.category] += t.amount;
      });

    const total = Object.values(catMap).reduce((s, v) => s + v, 0);
    if (total === 0) return [];

    return Object.entries(catMap)
      .sort((a, b) => b[1] - a[1])
      .map(([category, amount]) => ({
        category,
        amount,
        percent: Math.round((amount / total) * 100),
        color: categoryColors[category] || "#3d8bff",
      }));
  }, [transactions]);

  if (!spendingByCategory || spendingByCategory.length === 0) {
    return (
      <div className="chart-card">
        <div className="empty-state">
          <span className="empty-icon">🍩</span>
          <p>No expense data available</p>
        </div>
      </div>
    );
  }

  const total         = spendingByCategory.reduce((s, c) => s + c.amount, 0);
  const radius        = 70;
  const circumference = 2 * Math.PI * radius;
  let offset          = 0;

  const segments = spendingByCategory.map((cat) => {
    const dash    = (cat.percent / 100) * circumference;
    const gap     = circumference - dash;
    const segment = { ...cat, dash, gap, offset };
    offset += dash;
    return segment;
  });

  const hovered = hoveredIndex !== null ? segments[hoveredIndex] : null;

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Expenses</h3>
          <p className="chart-sub">Spending by category</p>
        </div>
      </div>

      <div className="donut-wrap">
        <svg
          viewBox="0 0 200 200"
          className="donut-svg"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {segments.map((seg, i) => (
            <circle
              key={i}
              cx="100" cy="100" r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={hoveredIndex === i ? 32 : 26}
              strokeDasharray={`${seg.dash} ${seg.gap}`}
              strokeDashoffset={-seg.offset}
              transform="rotate(-90 100 100)"
              className="donut-segment"
              style={{
                cursor: "pointer",
                opacity: hoveredIndex !== null && hoveredIndex !== i ? 0.4 : 1,
                transition: "stroke-width 0.2s, opacity 0.2s",
              }}
              onMouseEnter={() => setHoveredIndex(i)}
            />
          ))}

          {hovered ? (
            <>
              <text x="100" y="88"  textAnchor="middle" className="donut-center-label">
                {hovered.category}
              </text>
              <text x="100" y="106" textAnchor="middle" className="donut-center-value"
                style={{ fontSize: "13px" }}>
                ₹{(hovered.amount / 1000).toFixed(1)}k
              </text>
              <text x="100" y="122" textAnchor="middle" className="donut-center-label">
                {hovered.percent}% of total
              </text>
            </>
          ) : (
            <>
              <text x="100" y="95"  textAnchor="middle" className="donut-center-label">Total</text>
              <text x="100" y="115" textAnchor="middle" className="donut-center-value">
                ₹{(total / 1000).toFixed(1)}k
              </text>
            </>
          )}
        </svg>
      </div>

      <div className="donut-legend">
        {spendingByCategory.map((cat, i) => (
          <div
            className={`donut-legend-item ${hoveredIndex === i ? "legend-hovered" : ""}`}
            key={cat.category}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            style={{ cursor: "pointer" }}
          >
            <div className="donut-legend-dot" style={{ background: cat.color }}></div>
            <span className="donut-legend-name">{cat.category}</span>
            <span className="donut-legend-percent">{cat.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
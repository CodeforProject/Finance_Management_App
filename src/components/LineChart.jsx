import { useState, useMemo } from "react";

export default function LineChart({ transactions }) {
  const [tooltip, setTooltip] = useState(null);

  const monthlyData = useMemo(() => {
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

  if (!monthlyData || monthlyData.length === 0) {
    return (
      <div className="chart-card">
        <div className="empty-state">
          <span className="empty-icon">📈</span>
          <p>No data available</p>
        </div>
      </div>
    );
  }

  const width  = 600;
  const height = 200;
  const padL   = 20;
  const padR   = 20;
  const padT   = 20;
  const padB   = 30;
  const chartW = width  - padL - padR;
  const chartH = height - padT - padB;

  const maxVal = Math.max(...monthlyData.map((d) => d.income));
  const range  = maxVal || 1;

  const getX = (i)   => padL + (i / (monthlyData.length - 1)) * chartW;
  const getY = (val) => padT + chartH - (val / range) * chartH;

  const buildPath = (key) =>
    monthlyData
      .map((d, i) => `${i === 0 ? "M" : "L"} ${getX(i).toFixed(1)} ${getY(d[key]).toFixed(1)}`)
      .join(" ");

  const buildArea = (key) => {
    const line   = buildPath(key);
    const lastX  = getX(monthlyData.length - 1).toFixed(1);
    const firstX = getX(0).toFixed(1);
    const baseY  = (padT + chartH).toFixed(1);
    return `${line} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const incomeColor  = "#3d8bff";
  const expenseColor = "#a855f7";
  const balanceColor = "#10b981";

  return (
    <div className="chart-card">
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Balance Trend</h3>
          <p className="chart-sub">Income, expenses and net balance — last 12 months</p>
        </div>
      </div>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-dot" style={{ background: incomeColor }}></div>
          <span>Income</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: expenseColor }}></div>
          <span>Expense</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot" style={{ background: balanceColor }}></div>
          <span>Balance</span>
        </div>
      </div>

      {tooltip && (
        <div
          className="chart-tooltip-fixed"
          style={{ top: tooltip.y - 140, left: tooltip.x }}
        >
          <div className="btt-month">{tooltip.d.month}</div>
          <div className="btt-row">
            <span className="btt-dot" style={{ background: incomeColor }}></span>
            <span className="btt-label">Income</span>
            <span className="btt-value income">
              ₹{(tooltip.d.income / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="btt-row">
            <span className="btt-dot" style={{ background: expenseColor }}></span>
            <span className="btt-label">Expense</span>
            <span className="btt-value expense">
              ₹{(tooltip.d.expenses / 1000).toFixed(1)}k
            </span>
          </div>
          <div className="btt-row">
            <span className="btt-dot" style={{ background: balanceColor }}></span>
            <span className="btt-label">Balance</span>
            <span className={`btt-value ${tooltip.d.balance >= 0 ? "income" : "expense"}`}>
              ₹{(tooltip.d.balance / 1000).toFixed(1)}k
            </span>
          </div>
        </div>
      )}

      <div
        className="line-chart-wrap"
        onMouseLeave={() => setTooltip(null)}
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="line-chart-svg"
          style={{ overflow: "visible" }}
        >
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={incomeColor}  stopOpacity="0.2"  />
              <stop offset="100%" stopColor={incomeColor}  stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={expenseColor} stopOpacity="0.15" />
              <stop offset="100%" stopColor={expenseColor} stopOpacity="0.01" />
            </linearGradient>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={balanceColor} stopOpacity="0.15" />
              <stop offset="100%" stopColor={balanceColor} stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <line
              key={t}
              x1={padL}          y1={padT + chartH * (1 - t)}
              x2={padL + chartW} y2={padT + chartH * (1 - t)}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          ))}

          <path d={buildArea("income")}   fill="url(#incomeGrad)"  />
          <path d={buildArea("expenses")} fill="url(#expenseGrad)" />
          <path d={buildArea("balance")}  fill="url(#balanceGrad)" />

          <path d={buildPath("income")}   fill="none" stroke={incomeColor}  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={buildPath("expenses")} fill="none" stroke={expenseColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={buildPath("balance")}  fill="none" stroke={balanceColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          {monthlyData.map((d, i) => (
            <g key={i}>
              <rect
                x={getX(i) - 18} y={padT}
                width={36} height={chartH}
                fill="transparent"
                style={{ cursor: "crosshair" }}
                onMouseEnter={(e) => setTooltip({ d, i, x: e.clientX, y: e.clientY })}
                onMouseMove={(e) =>
                  setTooltip((prev) => prev ? { ...prev, x: e.clientX, y: e.clientY } : null)
                }
              />

              {tooltip?.i === i && (
                <line
                  x1={getX(i)} y1={padT}
                  x2={getX(i)} y2={padT + chartH}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                  style={{ pointerEvents: "none" }}
                />
              )}

              <circle
                cx={getX(i)} cy={getY(d.income)}
                r={tooltip?.i === i ? 5 : 3}
                fill={incomeColor} stroke="var(--bg-card)" strokeWidth="2"
                style={{ transition: "r 0.15s", pointerEvents: "none" }}
              />
              <circle
                cx={getX(i)} cy={getY(d.expenses)}
                r={tooltip?.i === i ? 5 : 3}
                fill={expenseColor} stroke="var(--bg-card)" strokeWidth="2"
                style={{ transition: "r 0.15s", pointerEvents: "none" }}
              />
              <circle
                cx={getX(i)} cy={getY(d.balance)}
                r={tooltip?.i === i ? 5 : 3}
                fill={balanceColor} stroke="var(--bg-card)" strokeWidth="2"
                style={{ transition: "r 0.15s", pointerEvents: "none" }}
              />

              <text
                x={getX(i)} y={height - 6}
                textAnchor="middle" fontSize="10"
                fill="var(--text-muted)"
                style={{ pointerEvents: "none" }}
              >
                {d.month}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
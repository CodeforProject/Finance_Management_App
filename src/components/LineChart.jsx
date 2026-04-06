import { useState } from "react";

export default function LineChart({ monthlyData }) {
  const [tooltip, setTooltip] = useState(null);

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
          <p className="chart-sub">Income, expenses and net balance over time</p>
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

      <div className="line-chart-wrap" onMouseLeave={() => setTooltip(null)}>
        <svg viewBox={`0 0 ${width} ${height}`} className="line-chart-svg">
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={incomeColor}  stopOpacity="0.2" />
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

          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t) => (
            <line
              key={t}
              x1={padL}          y1={padT + chartH * (1 - t)}
              x2={padL + chartW} y2={padT + chartH * (1 - t)}
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />
          ))}

          {/* Area fills */}
          <path d={buildArea("income")}   fill="url(#incomeGrad)"  />
          <path d={buildArea("expenses")} fill="url(#expenseGrad)" />
          <path d={buildArea("balance")}  fill="url(#balanceGrad)" />

          {/* ── All solid lines — no strokeDasharray ── */}
          <path
            d={buildPath("income")}
            fill="none"
            stroke={incomeColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={buildPath("expenses")}
            fill="none"
            stroke={expenseColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d={buildPath("balance")}
            fill="none"
            stroke={balanceColor}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dots + hover zones */}
          {monthlyData.map((d, i) => (
            <g key={i}>
              <rect
                x={getX(i) - 18} y={padT}
                width={36} height={chartH}
                fill="transparent"
                style={{ cursor: "crosshair" }}
                onMouseEnter={() => setTooltip({ d, i })}
              />

              {/* Income dot */}
              <circle
                cx={getX(i)} cy={getY(d.income)}
                r={tooltip?.i === i ? 5 : 3}
                fill={incomeColor}
                stroke="var(--bg-card)"
                strokeWidth="2"
                style={{ transition: "r 0.15s", pointerEvents: "none" }}
              />
              {/* Expense dot */}
              <circle
                cx={getX(i)} cy={getY(d.expenses)}
                r={tooltip?.i === i ? 5 : 3}
                fill={expenseColor}
                stroke="var(--bg-card)"
                strokeWidth="2"
                style={{ transition: "r 0.15s", pointerEvents: "none" }}
              />
              {/* Balance dot */}
              <circle
                cx={getX(i)} cy={getY(d.balance)}
                r={tooltip?.i === i ? 5 : 3}
                fill={balanceColor}
                stroke="var(--bg-card)"
                strokeWidth="2"
                style={{ transition: "r 0.15s", pointerEvents: "none" }}
              />

              {/* Vertical hover line */}
              {tooltip?.i === i && (
                <line
                  x1={getX(i)} y1={padT}
                  x2={getX(i)} y2={padT + chartH}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
              )}

              {/* Month label */}
              <text
                x={getX(i)} y={height - 6}
                textAnchor="middle"
                fontSize="10"
                fill="var(--text-muted)"
              >
                {d.month}
              </text>
            </g>
          ))}
        </svg>

        {/* Floating tooltip */}
        {tooltip && (
          <div
            className="line-tooltip"
            style={{
              left: `calc(${(tooltip.i / (monthlyData.length - 1)) * 100}% )`,
              top: "10px",
            }}
          >
            <div className="btt-month">{tooltip.d.month}</div>
            <div className="btt-row">
              <span className="btt-dot" style={{ background: incomeColor }}></span>
              <span className="btt-label">Income</span>
              <span className="btt-value income">₹{(tooltip.d.income / 1000).toFixed(1)}k</span>
            </div>
            <div className="btt-row">
              <span className="btt-dot" style={{ background: expenseColor }}></span>
              <span className="btt-label">Expense</span>
              <span className="btt-value expense">₹{(tooltip.d.expenses / 1000).toFixed(1)}k</span>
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
      </div>
    </div>
  );
}
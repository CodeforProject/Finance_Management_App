import { useState } from "react";
import { formatCurrency } from "../data/mockData";

export default function Reports({ role, transactions }) {

  const [dateRange, setDateRange] = useState("all");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");

  // ─── Get date limit ───────────────────────────────────────────
  const getDateLimit = () => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    switch (dateRange) {
      case "1day": {
        const d = new Date(now);
        d.setDate(d.getDate() - 1);
        return d;
      }
      case "1week": {
        const d = new Date(now);
        d.setDate(d.getDate() - 7);
        return d;
      }
      case "1month": {
        const d = new Date(now);
        d.setMonth(d.getMonth() - 1);
        return d;
      }
      case "1year": {
        const d = new Date(now);
        d.setFullYear(d.getFullYear() - 1);
        return d;
      }
      default: return null;
    }
  };

  // ─── Filter transactions ──────────────────────────────────────
  const filteredTransactions = transactions.filter((t) => {
    const txDate = new Date(t.date);
    txDate.setHours(0, 0, 0, 0);

    if (dateRange === "custom") {
      let match = true;
      if (customFrom) {
        const from = new Date(customFrom);
        from.setHours(0, 0, 0, 0);
        match = txDate >= from;
      }
      if (customTo) {
        const to = new Date(customTo);
        to.setHours(23, 59, 59, 999);
        match = match && txDate <= to;
      }
      return match;
    }

    const limit = getDateLimit();
    if (limit) return txDate >= limit;
    return true;
  });

  // ─── Summary ──────────────────────────────────────────────────
  const filteredIncome  = filteredTransactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const filteredExpense = filteredTransactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const filteredBalance = filteredIncome - filteredExpense;

  // ─── Is leap year ─────────────────────────────────────────────
  const isLeapYear = (year) =>
    (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

  // ─── Days in last month ───────────────────────────────────────
  const getDaysInLastMonth = () => {
    const now   = new Date();
    const year  = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
    const month = now.getMonth() === 0 ? 12 : now.getMonth();
    return new Date(year, month, 0).getDate();
  };

  // ─── Group transactions — only days/months WITH transactions ─
  const groupTransactions = () => {

    // ── 1 DAY — hour by hour, only hours with transactions ──
    if (dateRange === "1day") {
      const hourMap = {};
      filteredTransactions.forEach((t) => {
        const h     = new Date(t.date).getHours();
        const label = `${String(h).padStart(2, "0")}:00`;
        if (!hourMap[label]) hourMap[label] = { period: label, income: 0, expenses: 0, count: 0 };
        if (t.type === "income")  hourMap[label].income   += t.amount;
        if (t.type === "expense") hourMap[label].expenses += t.amount;
        hourMap[label].count++;
      });
      return Object.values(hourMap)
        .sort((a, b) => b.period.localeCompare(a.period))
        .map(m => ({ ...m, balance: m.income - m.expenses }));
    }

    // ── 1 WEEK / 1 MONTH — day by day, only days with transactions ──
    if (dateRange === "1week" || dateRange === "1month") {
      const dayMap = {};
      filteredTransactions.forEach((t) => {
        const d     = new Date(t.date);
        const key   = t.date.slice(0, 10);
        const label = d.toLocaleDateString("en-IN", {
          day: "2-digit", month: "short", year: "numeric",
        });
        if (!dayMap[key]) dayMap[key] = { period: label, key, income: 0, expenses: 0, count: 0 };
        if (t.type === "income")  dayMap[key].income   += t.amount;
        if (t.type === "expense") dayMap[key].expenses += t.amount;
        dayMap[key].count++;
      });
      return Object.values(dayMap)
        .sort((a, b) => b.key.localeCompare(a.key))
        .map(({ key, ...rest }) => ({ ...rest, balance: rest.income - rest.expenses }));
    }

    // ── CUSTOM — day if ≤60 days else month, only periods with transactions ──
    if (dateRange === "custom" && customFrom && customTo) {
      const diffDays = Math.ceil(
        (new Date(customTo) - new Date(customFrom)) / (1000 * 60 * 60 * 24)
      );

      if (diffDays <= 60) {
        const dayMap = {};
        filteredTransactions.forEach((t) => {
          const d     = new Date(t.date);
          const key   = t.date.slice(0, 10);
          const label = d.toLocaleDateString("en-IN", {
            day: "2-digit", month: "short", year: "numeric",
          });
          if (!dayMap[key]) dayMap[key] = { period: label, key, income: 0, expenses: 0, count: 0 };
          if (t.type === "income")  dayMap[key].income   += t.amount;
          if (t.type === "expense") dayMap[key].expenses += t.amount;
          dayMap[key].count++;
        });
        return Object.values(dayMap)
          .sort((a, b) => b.key.localeCompare(a.key))
          .map(({ key, ...rest }) => ({ ...rest, balance: rest.income - rest.expenses }));
      } else {
        const monthMap = {};
        filteredTransactions.forEach((t) => {
          const d     = new Date(t.date);
          const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
          const label = `${d.toLocaleString("en-IN", { month: "short" })} ${d.getFullYear()}`;
          if (!monthMap[key]) monthMap[key] = { period: label, key, income: 0, expenses: 0, count: 0 };
          if (t.type === "income")  monthMap[key].income   += t.amount;
          if (t.type === "expense") monthMap[key].expenses += t.amount;
          monthMap[key].count++;
        });
        return Object.values(monthMap)
          .sort((a, b) => b.key.localeCompare(a.key))
          .map(({ key, ...rest }) => ({ ...rest, balance: rest.income - rest.expenses }));
      }
    }

    // ── 1 YEAR / ALL TIME — month by month, only months with transactions ──
    const monthMap = {};
    filteredTransactions.forEach((t) => {
      const d     = new Date(t.date);
      const key   = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      const label = `${d.toLocaleString("en-IN", { month: "short" })} ${d.getFullYear()}`;
      if (!monthMap[key]) monthMap[key] = { period: label, key, income: 0, expenses: 0, count: 0 };
      if (t.type === "income")  monthMap[key].income   += t.amount;
      if (t.type === "expense") monthMap[key].expenses += t.amount;
      monthMap[key].count++;
    });
    return Object.values(monthMap)
      .sort((a, b) => b.key.localeCompare(a.key))
      .map(({ key, ...rest }) => ({ ...rest, balance: rest.income - rest.expenses }));
  };

  const groupedData = groupTransactions();
  const chartData   = [...groupedData].reverse();
  const maxValue    = chartData.length > 0
    ? Math.max(...chartData.map(d => Math.max(d.income, d.expenses)))
    : 1;
  const bestPeriod  = groupedData.length > 0
    ? [...groupedData].sort((a, b) => b.balance - a.balance)[0]
    : null;

  // ─── Period label ─────────────────────────────────────────────
  const getPeriodLabel = () => {
    if (dateRange === "1day")   return "Hour";
    if (dateRange === "1week")  return "Day";
    if (dateRange === "1month") return "Day";
    if (dateRange === "1year")  return "Month";
    if (dateRange === "custom" && customFrom && customTo) {
      const diff = Math.ceil(
        (new Date(customTo) - new Date(customFrom)) / (1000 * 60 * 60 * 24)
      );
      return diff <= 60 ? "Day" : "Month";
    }
    return "Month";
  };

  // ─── Period count label ───────────────────────────────────────
  const getPeriodCount = () => {
    if (dateRange === "1week")  return "7 days";
    if (dateRange === "1month") return `${getDaysInLastMonth()} days`;
    if (dateRange === "1year") {
      const days = isLeapYear(new Date().getFullYear()) ? 366 : 365;
      return `${days} days`;
    }
    if (dateRange === "custom" && customFrom && customTo) {
      const diff = Math.ceil(
        (new Date(customTo) - new Date(customFrom)) / (1000 * 60 * 60 * 24)
      );
      return `${diff} days`;
    }
    return null;
  };

  const periodCount = getPeriodCount();

  // ─── Download CSV ─────────────────────────────────────────────
  const downloadCSV = () => {
    const headers = [
      getPeriodLabel(),
      "Income (₹)",
      "Expenses (₹)",
      "Net Balance (₹)",
      "Transactions",
      "Savings Rate (%)",
      "Status",
    ];

    const rows = groupedData.map((d) => {
      const savingsRate = d.income > 0
        ? (((d.income - d.expenses) / d.income) * 100).toFixed(1)
        : "0.0";
      return [
        d.period,
        d.income,
        d.expenses,
        d.balance,
        d.count,
        savingsRate,
        d.balance >= 0 ? "Good" : "Low",
      ];
    });

    const summaryRows = [
      [],
      ["SUMMARY"],
      ["Total Income",   filteredIncome],
      ["Total Expenses", filteredExpense],
      ["Net Balance",    filteredBalance],
      ["Period",         dateRange === "all" ? "All Time" : dateRange],
    ];

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(",")),
      ...summaryRows.map(r => r.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url  = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href     = url;
    link.download = `paycent_report_${dateRange}_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ─── Download JSON ────────────────────────────────────────────
  const downloadJSON = () => {
    const data = {
      generated:    new Date().toISOString(),
      period:       dateRange,
      summary: {
        totalIncome:   filteredIncome,
        totalExpenses: filteredExpense,
        netBalance:    filteredBalance,
        transactions:  filteredTransactions.length,
      },
      breakdown: groupedData,
      transactions: filteredTransactions,
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url  = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href     = url;
    link.download = `paycent_report_${dateRange}_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // ─── Bar label ────────────────────────────────────────────────
  const BarLabel = ({ period }) => {
    const parts = period.split(" ");
    if (parts.length === 2) {
      return (
        <span className="bar-label-two-line">
          <span>{parts[0]}</span>
          <span>{parts[1]}</span>
        </span>
      );
    }
    return <span className="bar-label">{period}</span>;
  };

  return (
    <div className="reports-page">

      {/* ── Filter Bar ── */}
      <div className="reports-filter-bar">
        <h2 className="section-title">Reports</h2>
        <div className="reports-filter-controls">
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

          {dateRange === "custom" && (
            <>
              <input
                className="form-input custom-date-input"
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
              />
              <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>→</span>
              <input
                className="form-input custom-date-input"
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
              />
            </>
          )}

          {/* Download buttons — visible to all, or admin only based on role */}
          <div className="download-btn-group">
            <button className="download-btn csv" onClick={downloadCSV}>
              ⬇ CSV
            </button>
            <button className="download-btn json" onClick={downloadJSON}>
              ⬇ JSON
            </button>
          </div>
        </div>
      </div>

      {/* ── Summary Cards ── */}
      <div className="tx-summary-row">
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📈</span>
          <div>
            <div className="tx-summary-label">Total Income</div>
            <div className="tx-summary-value income">{formatCurrency(filteredIncome)}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">📉</span>
          <div>
            <div className="tx-summary-label">Total Expenses</div>
            <div className="tx-summary-value expense">{formatCurrency(filteredExpense)}</div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">💰</span>
          <div>
            <div className="tx-summary-label">Net Balance</div>
            <div className={`tx-summary-value ${filteredBalance >= 0 ? "income" : "expense"}`}>
              {formatCurrency(filteredBalance)}
            </div>
          </div>
        </div>
        <div className="tx-summary-card">
          <span className="tx-summary-icon">🏆</span>
          <div>
            <div className="tx-summary-label">Best {getPeriodLabel()}</div>
            <div className="tx-summary-value">
              {bestPeriod
                ? `${bestPeriod.period} — ${formatCurrency(bestPeriod.balance)}`
                : "N/A"}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bar Chart ── */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Income vs Expenses</h3>
            <p className="chart-sub">
              {dateRange === "1day"
                ? "Hourly breakdown — today"
                : dateRange === "1week"
                ? "Daily breakdown — last 7 days"
                : dateRange === "1month"
                ? `Daily breakdown — last ${getDaysInLastMonth()} days`
                : dateRange === "1year"
                ? `Monthly breakdown — last ${isLeapYear(new Date().getFullYear()) ? 366 : 365} days`
                : dateRange === "custom" && customFrom && customTo
                ? `Breakdown from ${customFrom} to ${customTo}`
                : "All time monthly breakdown"}
            </p>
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

        <div className="bar-chart-scroll-wrap">
          {chartData.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">📊</span>
              <p>No transactions found for selected period</p>
            </div>
          ) : (
            <div
              className="bar-chart reports-bar-chart"
              style={{ minWidth: `${chartData.length * 60}px` }}
            >
              {chartData.map((d) => {
                const incomeH  = maxValue > 0 ? (d.income   / maxValue) * 100 : 0;
                const expenseH = maxValue > 0 ? (d.expenses / maxValue) * 100 : 0;
                return (
                  <div className="bar-group" key={d.period}>
                    <div className="bars">
                      <div className="bar income-bar"  style={{ height: `${incomeH}%` }}></div>
                      <div className="bar expense-bar" style={{ height: `${expenseH}%` }}></div>
                    </div>
                    <BarLabel period={d.period} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* ── Summary Table ── */}
      <div className="transaction-section">
        <div className="section-header">
          <div>
            <h3 className="section-title">
              {getPeriodLabel() === "Day" ? "Day-wise Summary" : "Month-wise Summary"}
            </h3>
            <p className="section-sub">
              {groupedData.length} {getPeriodLabel().toLowerCase()}
              {groupedData.length !== 1 ? "s" : ""} with transactions
              {periodCount ? ` — within ${periodCount}` : ""}
              {" "}— latest on top
            </p>
          </div>
        </div>

        <div className="transaction-table-wrap">
          <table className="transaction-table">
            <thead>
              <tr>
                <th>{getPeriodLabel()}</th>
                <th>Income</th>
                <th>Expenses</th>
                <th>Net Balance</th>
                <th>Transactions</th>
                <th>Savings Rate</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {groupedData.length === 0 ? (
                <tr>
                  <td colSpan={7}>
                    <div className="empty-state">
                      <span className="empty-icon">🔎</span>
                      <p>No transactions found for selected period</p>
                      <span>Try changing the date range</span>
                    </div>
                  </td>
                </tr>
              ) : (
                groupedData.map((d, i) => {
                  const savingsRate = d.income > 0
                    ? (((d.income - d.expenses) / d.income) * 100).toFixed(1)
                    : "0.0";
                  const isGood = d.balance >= 0;
                  return (
                    <tr className="transaction-row" key={i}>
                      <td><strong className="t-name">{d.period}</strong></td>
                      <td>
                        <span className="t-amount income">+{formatCurrency(d.income)}</span>
                      </td>
                      <td>
                        <span className="t-amount expense">-{formatCurrency(d.expenses)}</span>
                      </td>
                      <td>
                        <span className={`t-amount ${isGood ? "income" : "expense"}`}>
                          {formatCurrency(d.balance)}
                        </span>
                      </td>
                      <td>
                        <span className="category-badge">{d.count} txns</span>
                      </td>
                      <td>
                        <div className="savings-bar-wrap">
                          <div className="savings-bar-bg">
                            <div
                              className="savings-bar-fill"
                              style={{
                                width: `${Math.min(Math.max(Number(savingsRate), 0), 100)}%`,
                              }}
                            ></div>
                          </div>
                          <span className="savings-rate-text">{savingsRate}%</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${isGood ? "success" : "pending"}`}>
                          {isGood ? "✓ Good" : "⚠ Low"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
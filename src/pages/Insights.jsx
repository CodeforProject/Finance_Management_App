import { formatCurrency } from "../data/mockData";

export default function Insights({ transactions, stats }) {
  const spendingByCategory = stats.spendingByCategory || [];
  const monthlyData        = stats.monthlyData        || [];

  const topCategory   = [...spendingByCategory].sort((a, b) => b.amount - a.amount)[0];
  const leastCategory = [...spendingByCategory].sort((a, b) => a.amount - b.amount)[0];
  const bestMonth     = [...monthlyData].sort((a, b) => b.balance - a.balance)[0];
  const worstMonth    = [...monthlyData].sort((a, b) => a.balance - b.balance)[0];

  const savingsRate   = stats.income > 0
    ? (((stats.income - stats.expenses) / stats.income) * 100).toFixed(1)
    : "0.0";

  const currentMonth  = monthlyData[monthlyData.length - 1];
  const prevMonth     = monthlyData[monthlyData.length - 2];

  const expenseDiff = currentMonth && prevMonth && prevMonth.expenses > 0
    ? (((currentMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100).toFixed(1)
    : "0.0";

  const incomeDiff = currentMonth && prevMonth && prevMonth.income > 0
    ? (((currentMonth.income - prevMonth.income) / prevMonth.income) * 100).toFixed(1)
    : "0.0";

  const insightCards = [
    {
      icon: "🔥",
      title: "Highest Spending Category",
      value: topCategory ? topCategory.category : "N/A",
      sub: topCategory ? `${formatCurrency(topCategory.amount)} — ${topCategory.percent}% of total expenses` : "No expense data",
      color: "var(--accent-red)",
      bg: "rgba(239,68,68,0.08)",
    },
    {
      icon: "✅",
      title: "Lowest Spending Category",
      value: leastCategory ? leastCategory.category : "N/A",
      sub: leastCategory ? `${formatCurrency(leastCategory.amount)} — ${leastCategory.percent}% of total` : "No expense data",
      color: "var(--accent-green)",
      bg: "rgba(16,185,129,0.08)",
    },
    {
      icon: "🏆",
      title: "Best Saving Month",
      value: bestMonth ? bestMonth.month : "N/A",
      sub: bestMonth ? `Saved ${formatCurrency(bestMonth.balance)} — highest net balance` : "No data",
      color: "var(--accent-blue)",
      bg: "rgba(61,139,255,0.08)",
    },
    {
      icon: "⚠️",
      title: "Lowest Saving Month",
      value: worstMonth ? worstMonth.month : "N/A",
      sub: worstMonth ? `Only ${formatCurrency(worstMonth.balance)} saved — review expenses` : "No data",
      color: "var(--accent-yellow)",
      bg: "rgba(245,158,11,0.08)",
    },
    {
      icon: "💡",
      title: "Savings Rate",
      value: `${savingsRate}%`,
      sub: `You save ${savingsRate}% of your total income`,
      color: "var(--accent-purple)",
      bg: "rgba(168,85,247,0.08)",
    },
    {
      icon: "📅",
      title: "Month-over-Month Expenses",
      value: `${expenseDiff > 0 ? "+" : ""}${expenseDiff}%`,
      sub: `Expenses ${expenseDiff > 0 ? "increased" : "decreased"} vs last month`,
      color: expenseDiff > 0 ? "var(--accent-red)" : "var(--accent-green)",
      bg: expenseDiff > 0 ? "rgba(239,68,68,0.08)" : "rgba(16,185,129,0.08)",
    },
  ];

  return (
    <div className="insights-page">

      <div className="insights-grid">
        {insightCards.map((card) => (
          <div className="insight-card" key={card.title}
            style={{ background: card.bg, borderColor: card.color + "33" }}
          >
            <div className="insight-icon">{card.icon}</div>
            <div className="insight-content">
              <div className="insight-title">{card.title}</div>
              <div className="insight-value" style={{ color: card.color }}>{card.value}</div>
              <div className="insight-sub">{card.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {currentMonth && prevMonth && (
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Month-over-Month Comparison</h3>
              <p className="chart-sub">{prevMonth.month} vs {currentMonth.month} — from your transactions</p>
            </div>
          </div>
          <div className="mom-grid">
            <div className="mom-card">
              <div className="mom-label">Income Change</div>
              <div className={`mom-value ${incomeDiff >= 0 ? "income" : "expense"}`}>
                {incomeDiff >= 0 ? "↑" : "↓"} {Math.abs(incomeDiff)}%
              </div>
              <div className="mom-detail">
                {prevMonth.month}: {formatCurrency(prevMonth.income)} → {currentMonth.month}: {formatCurrency(currentMonth.income)}
              </div>
            </div>
            <div className="mom-card">
              <div className="mom-label">Expense Change</div>
              <div className={`mom-value ${expenseDiff <= 0 ? "income" : "expense"}`}>
                {expenseDiff >= 0 ? "↑" : "↓"} {Math.abs(expenseDiff)}%
              </div>
              <div className="mom-detail">
                {prevMonth.month}: {formatCurrency(prevMonth.expenses)} → {currentMonth.month}: {formatCurrency(currentMonth.expenses)}
              </div>
            </div>
            <div className="mom-card">
              <div className="mom-label">Net Balance</div>
              <div className="mom-value income">{formatCurrency(stats.totalBalance)}</div>
              <div className="mom-detail">Total net balance across all transactions</div>
            </div>
          </div>
        </div>
      )}

      <div className="chart-card">
        <div className="chart-header">
          <div>
            <h3 className="chart-title">Smart Tips</h3>
            <p className="chart-sub">Based on your actual spending patterns</p>
          </div>
        </div>
        <div className="tips-list">
          {[
            {
              icon: "✂️",
              tip: topCategory
                ? `Your highest expense is ${topCategory.category} at ${topCategory.percent}% of spending. Consider setting a monthly limit.`
                : "Add some expense transactions to see spending tips.",
              type: "warning",
            },
            {
              icon: "🎯",
              tip: `You saved ${savingsRate}% of your income. Financial experts recommend saving at least 20%.`,
              type: Number(savingsRate) >= 20 ? "success" : "warning",
            },
            {
              icon: "📆",
              tip: bestMonth
                ? `${bestMonth.month} was your best month with ${formatCurrency(bestMonth.balance)} saved. Try to replicate that pattern.`
                : "Keep adding transactions to track your best saving month.",
              type: "success",
            },
            {
              icon: "🔔",
              tip: `You have ${transactions.filter(t => t.status === "pending").length} pending transactions. Review them to keep your records accurate.`,
              type: "info",
            },
          ].map((tip, i) => (
            <div className={`tip-item tip-${tip.type}`} key={i}>
              <span className="tip-icon">{tip.icon}</span>
              <p className="tip-text">{tip.tip}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
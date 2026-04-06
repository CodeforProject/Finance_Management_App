import { formatCurrency } from "../data/mockData";

const cardConfig = [
  {
    title: "Total Balance",
    key: "totalBalance",
    changeKey: "totalBalanceChange",
    icon: "💰",
    gradient: "grad-blue",
  },
  {
    title: "Total Income",
    key: "income",
    changeKey: "incomeChange",
    icon: "📈",
    gradient: "grad-green",
  },
  {
    title: "Total Expenses",
    key: "expenses",
    changeKey: "expensesChange",
    icon: "📉",
    gradient: "grad-red",
  },
  {
    title: "Credit",
    key: "credit",
    changeKey: "creditChange",
    icon: "💳",
    gradient: "grad-purple",
  },
];

export default function SummaryCards({ stats }) {
  return (
    <div className="summary-cards">
      {cardConfig.map((card) => {
        const value      = stats[card.key];
        const change     = stats[card.changeKey];
        const isPositive = change >= 0;

        return (
          <div className={`summary-card ${card.gradient}`} key={card.key}>
            <div className="card-top">
              <div className="card-icon-wrap">
                <span className="card-icon">{card.icon}</span>
              </div>
              <div className={`card-change ${isPositive ? "positive" : "negative"}`}>
                <span className="change-arrow">{isPositive ? "↑" : "↓"}</span>
                <span>{Math.abs(change)}%</span>
              </div>
            </div>
            <div className="card-value">{formatCurrency(value)}</div>
            <div className="card-title">{card.title}</div>
            <div className="card-subtitle">
              {isPositive ? "+" : ""}{change}% vs last month
            </div>
          </div>
        );
      })}
    </div>
  );
}
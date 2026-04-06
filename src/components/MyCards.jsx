const quickActions = [
  { icon: "+", label: "Add" },
  { icon: "↑", label: "Send" },
  { icon: "↓", label: "Received" },
  { icon: "🕐", label: "History" },
];

export default function MyCards({ role }) {
  return (
    <div className="mycards-card">
      <div className="chart-header">
        <h3 className="chart-title">My Cards</h3>
        {role === "admin" && (
          <button className="add-card-btn">+ Add Card</button>
        )}
      </div>

      <div className="card-display">
        <div className="bank-card card-grad-1">
          <div className="bank-card-top">
            <div className="bank-card-logo">State Bank Of India</div>
            <div className="bank-card-chip">▣</div>
          </div>
          <div className="bank-card-number">
            <span>6219</span>
            <span>8610</span>
            <span>2888</span>
            <span>8075</span>
          </div>
          <div className="bank-card-bottom">
            <div>
              <div className="bank-card-label">Card Holder</div>
              <div className="bank-card-value">Abhishek Kumar</div>
            </div>
            <div>
              <div className="bank-card-label">Expires</div>
              <div className="bank-card-value">12/2026</div>
            </div>
            <div className="bank-card-type">MC</div>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        {quickActions.map((a) => (
          <div className="quick-action" key={a.label}>
            <div className="qa-icon">{a.icon}</div>
            <span className="qa-label">{a.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
import { useState } from "react";

const faqs = [
  {
    q: "How do I add a new transaction?",
    a: "Switch your role to Admin using the role dropdown in the top bar. Then go to the Transactions page and click the '+ Add Transaction' button.",
  },
  {
    q: "How do I switch between dark and light mode?",
    a: "Click the ☀️/🌙 icon in the top-right corner of the topbar to toggle between dark and light mode.",
  },
  {
    q: "What is the difference between Viewer and Admin roles?",
    a: "Viewers can only view data. Admins can add, edit, and delete transactions. You can switch roles from the topbar dropdown or from Settings.",
  },
  {
    q: "Where can I see my spending breakdown?",
    a: "Go to the Expenses page to see a full donut chart and category breakdown of all your expenses.",
  },
  {
    q: "How are the insights calculated?",
    a: "Insights are derived from your transaction data — highest spending category, best saving month, savings rate, and month-over-month comparisons.",
  },
  {
    q: "Can I export my data?",
    a: "Yes! On the Reports page, Admin users can see an Export CSV button to download their financial data.",
  },
];

export default function Support() {
  const [openFaq, setOpenFaq]   = useState(null);
  const [form, setForm]         = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="support-page">

      {/* ─── Header Banner ────────────────────────────────────── */}
      <div className="support-banner">
        <div className="support-banner-icon">🛟</div>
        <div>
          <h2 className="support-banner-title">How can we help you?</h2>
          <p className="support-banner-sub">
            Browse FAQs or send us a message and we'll get back to you shortly.
          </p>
        </div>
      </div>

      {/* ─── Quick Links ──────────────────────────────────────── */}
      <div className="support-quick-links">
        {[
          { icon: "📖", title: "Documentation",  sub: "Browse user guides" },
          { icon: "💬", title: "Live Chat",       sub: "Chat with support" },
          { icon: "📧", title: "Email Support",   sub: "support@paycent.com" },
          { icon: "🐛", title: "Report a Issue",    sub: "Help us improve" },
        ].map((item) => (
          <div className="support-quick-card" key={item.title}>
            <div className="support-quick-icon">{item.icon}</div>
            <div className="support-quick-title">{item.title}</div>
            <div className="support-quick-sub">{item.sub}</div>
          </div>
        ))}
      </div>

      {/* ─── Two Column ───────────────────────────────────────── */}
      <div className="support-grid">

        {/* FAQ */}
        <div className="settings-section">
          <div className="settings-section-header">
            <div className="settings-section-icon">❓</div>
            <div>
              <h3 className="settings-section-title">Frequently Asked Questions</h3>
              <p className="settings-section-sub">Quick answers to common questions</p>
            </div>
          </div>
          <div className="settings-body">
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div className="faq-item" key={i}>
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-arrow">{openFaq === i ? "▲" : "▼"}</span>
                  </button>
                  {openFaq === i && (
                    <div className="faq-answer">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="settings-section">
          <div className="settings-section-header">
            <div className="settings-section-icon">✉️</div>
            <div>
              <h3 className="settings-section-title">Contact Us</h3>
              <p className="settings-section-sub">Send us a message directly</p>
            </div>
          </div>
          <div className="settings-body">
            {submitted ? (
              <div className="support-success">
                <div className="support-success-icon">✅</div>
                <h4>Message Sent!</h4>
                <p>We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      className="form-input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      className="form-input"
                      type="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input
                    className="form-input"
                    placeholder="e.g. Issue with transactions"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    className="form-input form-textarea"
                    placeholder="Describe your issue or question..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button className="settings-save-btn" onClick={handleSubmit}>
                  Send Message →
                </button>
              </>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
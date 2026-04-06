import { useState } from "react";

const sections = [
  { id: "profile",       label: "Profile Settings",   icon: "👤" },
  { id: "appearance",    label: "Appearance",          icon: "🎨" },
  { id: "password",      label: "Password & Security", icon: "🔒" },
  { id: "notifications", label: "Notifications",       icon: "🔔" },
];

export default function Settings({ role, setRole, theme, toggleTheme }) {
  const [openSection, setOpenSection] = useState(null);
  const [name, setName]               = useState(role === "admin" ? "Admin User" : "Viewer User");
  const [email, setEmail]             = useState("user@paycent.com");
  const [currency, setCurrency]       = useState("INR");
  const [language, setLanguage]       = useState("English");
  const [showLogout, setShowLogout]   = useState(false);
  const [saved, setSaved]             = useState(false);

  const [showCurrentPwd, setShowCurrentPwd] = useState(false);
  const [showNewPwd, setShowNewPwd]         = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [currentPwd, setCurrentPwd]         = useState("");
  const [newPwd, setNewPwd]                 = useState("");
  const [confirmPwd, setConfirmPwd]         = useState("");

  const [notifications, setNotifications] = useState({
    email:    true,
    push:     true,
    sms:      false,
    monthly:  true,
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id));
  };

  const pwdStrength = () => {
    if (!newPwd) return null;
    if (newPwd.length < 6)  return { label: "Weak",   color: "var(--accent-red)",    width: "25%" };
    if (newPwd.length < 10) return { label: "Medium", color: "var(--accent-yellow)", width: "60%" };
    return                         { label: "Strong", color: "var(--accent-green)",  width: "100%" };
  };

  const strength = pwdStrength();

  return (
    <div className="settings-page">

      {/* ── Section Accordions ── */}
      {sections.map((sec) => (
        <div className="settings-accordion" key={sec.id}>

          {/* Header — clickable dropdown trigger */}
          <button
            className={`settings-accordion-header ${openSection === sec.id ? "open" : ""}`}
            onClick={() => toggleSection(sec.id)}
          >
            <div className="settings-accordion-left">
              <div className="settings-section-icon">{sec.icon}</div>
              <div>
                <div className="settings-section-title">{sec.label}</div>
                <div className="settings-section-sub">
                  {sec.id === "profile"       && "Manage your personal information"}
                  {sec.id === "appearance"    && "Customize how the dashboard looks"}
                  {sec.id === "password"      && "Update your password and security"}
                  {sec.id === "notifications" && "Control what alerts you receive"}
                </div>
              </div>
            </div>
            <div className={`settings-accordion-arrow ${openSection === sec.id ? "rotated" : ""}`}>
              ▼
            </div>
          </button>

          {/* Body — shown when open */}
          {openSection === sec.id && (
            <div className="settings-accordion-body">

              {/* ── Profile ── */}
              {sec.id === "profile" && (
                <>
                  <div className="settings-avatar-row">
                    <div className="settings-avatar">
                      {role === "admin" ? "A" : "V"}
                    </div>
                    <div>
                      <div className="settings-avatar-name">{name}</div>
                      <div className="settings-avatar-role">{role}</div>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Full Name</label>
                      <input
                        className="form-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>Email Address</label>
                      <input
                        className="form-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Role</label>
                      <select
                        className="form-input"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                      >
                        <option value="viewer">👁 Viewer</option>
                        <option value="admin">⚡ Admin</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Currency</label>
                      <select
                        className="form-input"
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      >
                        <option value="INR">₹ INR — Indian Rupee</option>
                        {/* <option value="USD">$ USD — US Dollar</option>
                        <option value="EUR">€ EUR — Euro</option>
                        <option value="GBP">£ GBP — British Pound</option> */}
                      </select>
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Language</label>
                      <select
                        className="form-input"
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                      >
                        <option>English</option>
                        <option>Hindi</option>
                        {/* <option>Spanish</option>
                        <option>French</option> */}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* ── Appearance ── */}
              {sec.id === "appearance" && (
                <div className="settings-row">
                  <div>
                    <div className="settings-row-title">Theme Mode</div>
                    <div className="settings-row-sub">
                      Currently using <strong>{theme === "dark" ? "Dark" : "Light"}</strong> mode
                    </div>
                  </div>
                  <div className="theme-options">
                    <button
                      className={`theme-option-btn ${theme === "dark" ? "active" : ""}`}
                      onClick={() => theme !== "dark" && toggleTheme()}
                    >
                      🌙 Dark
                    </button>
                    <button
                      className={`theme-option-btn ${theme === "light" ? "active" : ""}`}
                      onClick={() => theme !== "light" && toggleTheme()}
                    >
                      ☀️ Light
                    </button>
                  </div>
                </div>
              )}

              {/* ── Password ── */}
              {sec.id === "password" && (
                <>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Current Password</label>
                      <div className="pwd-input-wrap">
                        <input
                          className="form-input"
                          type={showCurrentPwd ? "text" : "password"}
                          placeholder="••••••••"
                          value={currentPwd}
                          onChange={(e) => setCurrentPwd(e.target.value)}
                        />
                        <button
                          className="pwd-eye-btn"
                          onClick={() => setShowCurrentPwd(!showCurrentPwd)}
                          type="button"
                        >
                          {showCurrentPwd ? "Hide" : "👁"}
                        </button>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>New Password</label>
                      <div className="pwd-input-wrap">
                        <input
                          className="form-input"
                          type={showNewPwd ? "text" : "password"}
                          placeholder="••••••••"
                          value={newPwd}
                          onChange={(e) => setNewPwd(e.target.value)}
                        />
                        <button
                          className="pwd-eye-btn"
                          onClick={() => setShowNewPwd(!showNewPwd)}
                          type="button"
                        >
                          {showNewPwd ? "Hide" : "👁"}
                        </button>
                      </div>
                      {/* Password strength bar */}
                      {newPwd && (
                        <div className="pwd-strength-wrap">
                          <div className="pwd-strength-bar">
                            <div
                              className="pwd-strength-fill"
                              style={{
                                width: strength?.width,
                                background: strength?.color,
                              }}
                            ></div>
                          </div>
                          <span
                            className="pwd-strength-label"
                            style={{ color: strength?.color }}
                          >
                            {strength?.label}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Confirm New Password</label>
                      <div className="pwd-input-wrap">
                        <input
                          className="form-input"
                          type={showConfirmPwd ? "text" : "password"}
                          placeholder="••••••••"
                          value={confirmPwd}
                          onChange={(e) => setConfirmPwd(e.target.value)}
                        />
                        <button
                          className="pwd-eye-btn"
                          onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                          type="button"
                        >
                          {showConfirmPwd ? "Hide" : "👁"}
                        </button>
                      </div>
                      {/* Match indicator */}
                      {confirmPwd && (
                        <div
                          className="pwd-match-label"
                          style={{
                            color: confirmPwd === newPwd
                              ? "var(--accent-green)"
                              : "var(--accent-red)",
                          }}
                        >
                          {confirmPwd === newPwd ? "✓ Passwords match" : "✕ Passwords do not match"}
                        </div>
                      )}
                    </div>
                    {/* <div className="form-group">
                      <label>Two-Factor Authentication</label>
                      <div
                        className="form-input"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ color: "var(--text-muted)", fontSize: "13px" }}>
                          Not enabled
                        </span>
                        <span className="coming-soon-badge">Coming Soon</span>
                      </div>
                    </div> */}
                  </div>
                </>
              )}

              {/* ── Notifications ── */}
              {sec.id === "notifications" && (
                <>
                  {[
                    { key: "email",   label: "Email Notifications",  sub: "Receive alerts via email" },
                    { key: "push",    label: "Push Notifications",    sub: "Browser push notifications" },
                    { key: "sms",     label: "SMS Notifications",     sub: "Text message alerts" },
                    { key: "monthly", label: "Monthly Report",        sub: "Get a monthly summary report" },
                  ].map((item) => (
                    <div className="settings-row" key={item.key}>
                      <div>
                        <div className="settings-row-title">{item.label}</div>
                        <div className="settings-row-sub">{item.sub}</div>
                      </div>
                      <button
                        className={`toggle-switch ${notifications[item.key] ? "on" : "off"}`}
                        onClick={() =>
                          setNotifications((prev) => ({
                            ...prev,
                            [item.key]: !prev[item.key],
                          }))
                        }
                      >
                        <div className="toggle-thumb"></div>
                      </button>
                    </div>
                  ))}
                </>
              )}

            </div>
          )}
        </div>
      ))}

      {/* ── Save + Logout ── */}
      <div className="settings-actions">
        <button className="settings-save-btn" onClick={handleSave}>
          {saved ? "✓ Saved!" : "Save Changes"}
        </button>
        <button className="settings-logout-btn" onClick={() => setShowLogout(true)}>
          🚪 Logout
        </button>
      </div>

      {/* ── Logout Modal ── */}
      {showLogout && (
        <div className="modal-overlay" onClick={() => setShowLogout(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Confirm Logout</h3>
              <button className="modal-close" onClick={() => setShowLogout(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="logout-confirm-content">
                <div className="logout-icon">🚪</div>
                <p>Are you sure you want to logout from <strong>Paycent</strong>?</p>
                <span>You will need to log back in to access your dashboard.</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-cancel" onClick={() => setShowLogout(false)}>
                Cancel
              </button>
              <button
                className="modal-save"
                style={{ background: "linear-gradient(135deg, #ef4444, #f97316)" }}
                onClick={() => {
                  setShowLogout(false);
                  alert("Logged out successfully!");
                }}
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";

const CATEGORIES = [
  {
    title: "Account Opening",
    icon: "fa-user-plus",
    items: ["Online Account Opening", "Offline Account Opening", "NRI Account Opening", "Minor Account Opening", "Charges at Zerodha"],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-user-shield",
    items: ["Login Credentials", "Account Modification", "DP ID & Bank Details", "Your Profile", "Transfer & Conversion of Shares"],
  },
  {
    title: "Kite & Trading",
    icon: "fa-chart-line",
    items: ["Margin / Leverage & Order Types", "Kite Web and Mobile", "Trading FAQs", "Corporate Actions", "Sentinel & Alerts"],
  },
  {
    title: "Funds & Margins",
    icon: "fa-wallet",
    items: ["Adding Funds via UPI", "Fund Withdrawal", "eMandates", "Adding Bank Accounts", "Collateral Margin"],
  },
  {
    title: "Console & Reports",
    icon: "fa-file-invoice-dollar",
    items: ["Reports & Downloads", "Ledger & Statements", "Portfolio & Holdings", "Tax P&L Report", "IPO Applications"],
  },
  {
    title: "Coin & Mutual Funds",
    icon: "fa-coins",
    items: ["Understanding Mutual Funds", "Buying & Selling on Coin", "SIP Setup & Pause", "Managing Your Portfolio", "NPS & Bonds"],
  },
];

function SupportPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CATEGORIES;
    return CATEGORIES.map((c) => ({
      ...c,
      items: c.items.filter(
        (item) => item.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)
      ),
    })).filter((c) => c.items.length > 0);
  }, [query]);

  return (
    <>
      <section className="section-pad grid-bg">
        <div className="container">
          <div className="glass-card p-4 p-lg-5" style={{ background: "radial-gradient(circle at 85% 20%, rgba(56,126,209,0.28) 0%, rgba(11,15,24,0.95) 60%)" }}>
            <div className="row g-4 align-items-center">
              <div className="col-lg-8">
                <span className="section-eyebrow">Support Portal</span>
                <h1 style={{ fontSize: "clamp(2rem, 3.8vw, 3rem)", marginBottom: 12 }}>
                  Search for an answer or{" "}
                  <span className="text-gradient">browse help topics.</span>
                </h1>
                <div className="position-relative mt-4">
                  <i
                    className="fa-solid fa-magnifying-glass"
                    style={{
                      position: "absolute",
                      left: 18,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--text-muted)",
                    }}
                  />
                  <input
                    type="text"
                    className="trade-input"
                    style={{ padding: "16px 20px 16px 46px", fontSize: "0.98rem", borderRadius: 14 }}
                    placeholder="Try: 'UPI', 'margin', 'F&O', 'tax', 'SIP'..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-lg-4">
                <div className="p-4" style={{ borderRadius: 16, background: "rgba(7,9,14,0.65)", border: "1px solid var(--border-subtle)" }}>
                  <div className="mono mb-2" style={{ fontSize: "0.72rem", color: "var(--accent-blue-bright)", letterSpacing: "0.08em" }}>
                    QUICK ACTIONS
                  </div>
                  <div className="d-flex flex-column gap-2">
                    <Link to="/signup" style={{ color: "var(--text-primary)", fontSize: "0.9rem" }}>→ Track account opening</Link>
                    <a href="http://localhost:3001" style={{ color: "var(--text-primary)", fontSize: "0.9rem" }}>→ Launch Kite Web</a>
                    <Link to="/pricing" style={{ color: "var(--text-primary)", fontSize: "0.9rem" }}>→ View brokerage calculator</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container">
          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <p style={{ color: "var(--text-secondary)" }}>No topics found matching &ldquo;{query}&rdquo;.</p>
              <button className="btn-z-ghost" type="button" onClick={() => setQuery("")}>
                Clear search
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {filtered.map((cat) => (
                <div className="col-md-6 col-lg-4" key={cat.title}>
                  <div className="bento-card h-100">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <div className="bento-icon mb-0" style={{ width: 40, height: 40 }}>
                        <i className={`fa-solid ${cat.icon}`} style={{ fontSize: "0.95rem" }} />
                      </div>
                      <h3 className="mb-0" style={{ fontSize: "1.15rem" }}>{cat.title}</h3>
                    </div>
                    <div className="d-flex flex-column gap-2">
                      {cat.items.map((item) => (
                        <Link
                          key={item}
                          to="/signup"
                          style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default SupportPage;

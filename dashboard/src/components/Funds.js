import React, { useState } from "react";

const Funds = () => {
  const [balance, setBalance] = useState(4043.1);
  const [amount, setAmount] = useState(1000);
  const [toast, setToast] = useState("");

  const handleTransfer = (type) => {
    const val = Math.max(0, Number(amount) || 0);
    if (val <= 0) return;
    if (type === "add") {
      setBalance((b) => Number((b + val).toFixed(2)));
      setToast(`Added ₹${val.toLocaleString("en-IN")} instantly via UPI.`);
    } else {
      if (val > balance) {
        setToast("Insufficient withdrawable balance.");
        return;
      }
      setBalance((b) => Number((b - val).toFixed(2)));
      setToast(`Withdrawal request for ₹${val.toLocaleString("en-IN")} initiated.`);
    }
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Funds &amp; Margin</h1>
          <p className="page-subtitle">Instant, zero-cost fund transfers via UPI.</p>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <input
            type="number"
            min="100"
            step="100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              width: 130,
              padding: "9px 12px",
              borderRadius: 10,
              border: "1px solid var(--border-strong)",
              background: "#0c1018",
              color: "#fff",
              fontFamily: "var(--font-mono)",
              fontSize: "0.88rem",
            }}
          />
          <button type="button" className="pro-btn pro-btn-green" onClick={() => handleTransfer("add")}>
            + Add Funds
          </button>
          <button type="button" className="pro-btn pro-btn-ghost" onClick={() => handleTransfer("withdraw")}>
            Withdraw
          </button>
        </div>
      </div>

      {toast && (
        <div
          style={{
            marginBottom: 18,
            padding: "12px 16px",
            borderRadius: 10,
            background: "var(--profit-bg)",
            color: "var(--profit)",
            border: "1px solid rgba(0,208,156,0.3)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
          }}
        >
          {toast}
        </div>
      )}

      <div className="two-col-grid">
        <div className="pro-card">
          <div className="kpi-label" style={{ marginBottom: 12 }}>Equity Segment</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.9rem" }}>
            {[
              { label: "Available margin", val: balance.toFixed(2), color: "var(--accent-blue-bright)", big: true },
              { label: "Used margin", val: "3,757.30", big: true },
              { label: "Available cash", val: balance.toFixed(2), big: true },
              { label: "Opening balance", val: "3,736.40" },
              { label: "Payin", val: "4,064.00" },
              { label: "SPAN", val: "0.00" },
              { label: "Delivery margin", val: "0.00" },
              { label: "Exposure", val: "0.00" },
              { label: "Options premium", val: "0.00" },
              { label: "Total Collateral", val: "0.00" },
            ].map((r) => (
              <div
                key={r.label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingBottom: 10,
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span style={{ color: "var(--text-secondary)" }}>{r.label}</span>
                <span
                  className="mono"
                  style={{
                    color: r.color || "var(--text-primary)",
                    fontSize: r.big ? "1.05rem" : "0.88rem",
                    fontWeight: r.big ? 700 : 500,
                  }}
                >
                  ₹{r.val}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pro-card" style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: 36 }}>
          <div style={{ fontSize: "2.4rem", marginBottom: 12 }}>🪙</div>
          <h3 style={{ fontSize: "1.2rem", marginBottom: 8 }}>Commodity Segment</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", maxWidth: 280, marginBottom: 20 }}>
            You don&apos;t have an active commodity account yet. Activate it in minutes to trade gold, silver, and crude oil.
          </p>
          <a href="http://localhost:3000/signup" className="pro-btn pro-btn-blue">
            Activate Commodity Account
          </a>
        </div>
      </div>
    </>
  );
};

export default Funds;

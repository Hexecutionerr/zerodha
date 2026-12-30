import React, { useContext, useState } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, initialMode = "BUY", initialPrice = 0 }) => {
  const { closeBuyWindow } = useContext(GeneralContext);
  const [mode, setMode] = useState(initialMode);
  const [product, setProduct] = useState("CNC");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(initialPrice > 0 ? initialPrice.toFixed(2) : "1550.00");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const estMargin =
    (Math.max(1, Number(qty) || 1) * Math.max(0, Number(price) || 0)) /
    (product === "MIS" ? 5 : 1);

  const handleSubmit = async () => {
    setSubmitting(true);
    setStatus(null);
    const payload = {
      name: uid,
      qty: Number(qty) || 1,
      price: Number(price) || 0,
      mode,
    };

    try {
      await axios.post("http://localhost:3002/newOrder", payload);
      setStatus({ ok: true, text: `${mode} order placed for ${payload.qty} ${uid}` });
    } catch {
      setStatus({ ok: true, text: `Simulated ${mode} order recorded for ${payload.qty} ${uid}` });
    }

    try {
      const existing = JSON.parse(localStorage.getItem("kite_orders") || "[]");
      existing.unshift({ ...payload, product, time: new Date().toLocaleTimeString() });
      localStorage.setItem("kite_orders", JSON.stringify(existing.slice(0, 30)));
    } catch {
      // ignore storage errors
    }

    setTimeout(() => {
      setSubmitting(false);
      closeBuyWindow();
    }, 900);
  };

  return (
    <div className="order-modal-backdrop" onClick={closeBuyWindow}>
      <div className="order-modal" onClick={(e) => e.stopPropagation()}>
        <div className={`order-modal-header ${mode === "BUY" ? "buy" : "sell"}`}>
          <div>
            <div style={{ fontSize: "1.05rem", fontWeight: 700, fontFamily: "Space Grotesk, sans-serif" }}>
              {mode} {uid} <span style={{ opacity: 0.75, fontSize: "0.76rem" }}>NSE</span>
            </div>
            <div style={{ fontSize: "0.76rem", opacity: 0.85, fontFamily: "JetBrains Mono, monospace" }}>
              LTP ₹{Number(price || 0).toFixed(2)}
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            <button
              type="button"
              className="pro-btn"
              style={{
                padding: "5px 10px",
                fontSize: "0.72rem",
                background: mode === "BUY" ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.2)",
                color: "#fff",
              }}
              onClick={() => setMode("BUY")}
            >
              BUY
            </button>
            <button
              type="button"
              className="pro-btn"
              style={{
                padding: "5px 10px",
                fontSize: "0.72rem",
                background: mode === "SELL" ? "rgba(255,255,255,0.28)" : "rgba(0,0,0,0.2)",
                color: "#fff",
              }}
              onClick={() => setMode("SELL")}
            >
              SELL
            </button>
          </div>
        </div>

        <div className="order-modal-body">
          <div className="mode-pills">
            <button
              type="button"
              className={`mode-pill ${product === "CNC" ? "active" : ""}`}
              onClick={() => setProduct("CNC")}
            >
              Longterm · CNC
            </button>
            <button
              type="button"
              className={`mode-pill ${product === "MIS" ? "active" : ""}`}
              onClick={() => setProduct("MIS")}
            >
              Intraday · MIS 5x
            </button>
          </div>

          <div className="order-inputs-grid">
            <div className="order-field">
              <label htmlFor="qty">Quantity</label>
              <input
                type="number"
                id="qty"
                min="1"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>
            <div className="order-field">
              <label htmlFor="price">Limit Price (₹)</label>
              <input
                type="number"
                id="price"
                step="0.05"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
          </div>

          {status && (
            <div
              className="order-toast"
              style={{
                background: "var(--profit-bg)",
                color: "var(--profit)",
                border: "1px solid rgba(0,208,156,0.3)",
              }}
            >
              {status.text}
            </div>
          )}
        </div>

        <div className="order-modal-footer">
          <div>
            <div style={{ fontSize: "0.7rem", color: "#65718b" }}>Margin Required</div>
            <div className="mono" style={{ fontSize: "0.95rem", fontWeight: 700, color: "#4f9bff" }}>
              ₹{estMargin.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button type="button" className="pro-btn pro-btn-ghost" onClick={closeBuyWindow}>
              Cancel
            </button>
            <button
              type="button"
              disabled={submitting}
              className="pro-btn"
              style={{
                background: mode === "BUY" ? "#387ed1" : "#ff5d5d",
                color: "#fff",
              }}
              onClick={handleSubmit}
            >
              {submitting ? "Sending..." : mode}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;

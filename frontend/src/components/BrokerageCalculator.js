import React, { useMemo, useState } from "react";
import { formatINR } from "../data/marketData";

const SEGMENTS = [
  { id: "delivery", label: "Equity Delivery" },
  { id: "intraday", label: "Equity Intraday" },
  { id: "futures", label: "F&O Futures" },
  { id: "options", label: "F&O Options" },
];

function BrokerageCalculator({ compact = false }) {
  const [segment, setSegment] = useState("intraday");
  const [buyPrice, setBuyPrice] = useState(1850);
  const [sellPrice, setSellPrice] = useState(1915);
  const [qty, setQty] = useState(100);

  const calc = useMemo(() => {
    const buyVal = Math.max(0, Number(buyPrice) || 0) * Math.max(0, Number(qty) || 0);
    const sellVal = Math.max(0, Number(sellPrice) || 0) * Math.max(0, Number(qty) || 0);
    const turnover = buyVal + sellVal;

    let brokerage = 0;
    let stt = 0;
    let exchTxn = 0;
    let stamp = 0;

    if (segment === "delivery") {
      brokerage = 0;
      stt = turnover * 0.001;
      exchTxn = turnover * 0.0000297;
      stamp = buyVal * 0.00015;
    } else if (segment === "intraday") {
      brokerage = Math.min(20, buyVal * 0.0003) + Math.min(20, sellVal * 0.0003);
      stt = sellVal * 0.00025;
      exchTxn = turnover * 0.0000297;
      stamp = buyVal * 0.00003;
    } else if (segment === "futures") {
      brokerage = Math.min(20, buyVal * 0.0003) + Math.min(20, sellVal * 0.0003);
      stt = sellVal * 0.0002;
      exchTxn = turnover * 0.0000173;
      stamp = buyVal * 0.00002;
    } else {
      brokerage = (buyVal > 0 ? 20 : 0) + (sellVal > 0 ? 20 : 0);
      stt = sellVal * 0.001;
      exchTxn = turnover * 0.0003503;
      stamp = buyVal * 0.00003;
    }

    const sebi = turnover * 0.000001;
    const gst = (brokerage + exchTxn + sebi) * 0.18;
    const totalTax = brokerage + stt + exchTxn + sebi + gst + stamp;
    const grossPnl = sellVal - buyVal;
    const netPnl = grossPnl - totalTax;
    const breakeven = qty > 0 ? totalTax / qty : 0;

    return { turnover, brokerage, stt, exchTxn, sebi, gst, stamp, totalTax, grossPnl, netPnl, breakeven };
  }, [segment, buyPrice, sellPrice, qty]);

  const isProfit = calc.netPnl >= 0;

  return (
    <div className="glass-card" style={{ padding: compact ? "28px" : "36px" }}>
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
        <div>
          <span className="mono" style={{ fontSize: "0.72rem", color: "var(--accent-blue-bright)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Live Charge Estimator
          </span>
          <h3 className="mb-0 mt-1" style={{ fontSize: "1.35rem" }}>
            Brokerage &amp; Net P&amp;L Calculator
          </h3>
        </div>
        <div className="d-flex flex-wrap gap-2">
          {SEGMENTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSegment(s.id)}
              className={`symbol-pill ${segment === s.id ? "active" : ""}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-lg-6 d-flex flex-column justify-content-between gap-3">
          <div>
            <div className="d-flex justify-content-between mb-1">
              <label style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>Buy Price (₹)</label>
              <span className="mono" style={{ fontSize: "0.84rem", color: "#fff" }}>₹{formatINR(buyPrice, 0)}</span>
            </div>
            <input
              type="number"
              className="trade-input mb-2"
              value={buyPrice}
              min="0"
              onChange={(e) => setBuyPrice(e.target.value)}
            />
            <input
              type="range"
              className="z-range"
              min="50"
              max="5000"
              step="10"
              value={Math.min(5000, buyPrice)}
              onChange={(e) => setBuyPrice(Number(e.target.value))}
            />
          </div>

          <div>
            <div className="d-flex justify-content-between mb-1">
              <label style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>Sell Price (₹)</label>
              <span className="mono" style={{ fontSize: "0.84rem", color: "#fff" }}>₹{formatINR(sellPrice, 0)}</span>
            </div>
            <input
              type="number"
              className="trade-input mb-2"
              value={sellPrice}
              min="0"
              onChange={(e) => setSellPrice(e.target.value)}
            />
            <input
              type="range"
              className="z-range"
              min="50"
              max="5000"
              step="10"
              value={Math.min(5000, sellPrice)}
              onChange={(e) => setSellPrice(Number(e.target.value))}
            />
          </div>

          <div>
            <div className="d-flex justify-content-between mb-1">
              <label style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>Quantity</label>
              <span className="mono" style={{ fontSize: "0.84rem", color: "#fff" }}>{qty} shares</span>
            </div>
            <input
              type="number"
              className="trade-input mb-2"
              value={qty}
              min="1"
              onChange={(e) => setQty(e.target.value)}
            />
            <input
              type="range"
              className="z-range"
              min="1"
              max="1000"
              step="1"
              value={Math.min(1000, qty)}
              onChange={(e) => setQty(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="col-lg-6">
          <div
            style={{
              height: "100%",
              padding: "24px",
              borderRadius: "16px",
              background: "rgba(7, 9, 14, 0.78)",
              border: "1px solid var(--border-subtle)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "0.88rem" }}>
                <span style={{ color: "var(--text-secondary)" }}>Turnover</span>
                <span className="mono">₹{formatINR(calc.turnover)}</span>
              </div>
              <div className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "0.88rem" }}>
                <span style={{ color: "var(--text-secondary)" }}>Zerodha Brokerage</span>
                <span className="mono text-profit">₹{formatINR(calc.brokerage)}</span>
              </div>
              <div className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "0.88rem" }}>
                <span style={{ color: "var(--text-secondary)" }}>STT / CTT</span>
                <span className="mono">₹{formatINR(calc.stt)}</span>
              </div>
              <div className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "0.88rem" }}>
                <span style={{ color: "var(--text-secondary)" }}>Exchange Txn + SEBI</span>
                <span className="mono">₹{formatINR(calc.exchTxn + calc.sebi)}</span>
              </div>
              <div className="d-flex justify-content-between py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", fontSize: "0.88rem" }}>
                <span style={{ color: "var(--text-secondary)" }}>GST (18%) + Stamp Duty</span>
                <span className="mono">₹{formatINR(calc.gst + calc.stamp)}</span>
              </div>
              <div className="d-flex justify-content-between py-2" style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                <span>Total Taxes &amp; Charges</span>
                <span className="mono">₹{formatINR(calc.totalTax)}</span>
              </div>
            </div>

            <div
              className="mt-3 p-3"
              style={{
                borderRadius: "12px",
                background: isProfit ? "var(--profit-bg)" : "var(--loss-bg)",
                border: `1px solid ${isProfit ? "rgba(0,208,156,0.3)" : "rgba(255,93,93,0.3)"}`,
              }}
            >
              <div className="d-flex justify-content-between align-items-end">
                <div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                    Net P&amp;L
                  </div>
                  <div className={`mono ${isProfit ? "text-profit" : "text-loss"}`} style={{ fontSize: "1.6rem", fontWeight: 700, lineHeight: 1.15 }}>
                    {isProfit ? "+" : ""}₹{formatINR(calc.netPnl)}
                  </div>
                </div>
                <div className="text-end">
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>Breakeven</div>
                  <div className="mono" style={{ fontSize: "0.92rem", color: "#fff" }}>
                    +₹{formatINR(calc.breakeven)}/sh
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrokerageCalculator;

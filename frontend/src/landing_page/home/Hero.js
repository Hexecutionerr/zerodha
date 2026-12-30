import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  INITIAL_TICKERS,
  TERMINAL_SYMBOLS,
  formatINR,
  stepMarket,
} from "../../data/marketData";

function SparkAreaChart({ data, positive }) {
  const width = 460;
  const height = 156;
  const pad = 10;

  const { linePath, areaPath, lastX, lastY } = useMemo(() => {
    if (!data || data.length < 2) return { linePath: "", areaPath: "", lastX: 0, lastY: 0 };
    const min = Math.min(...data);
    const max = Math.max(...data);
    const span = max - min || 1;
    const pts = data.map((v, i) => {
      const x = pad + (i / (data.length - 1)) * (width - pad * 2);
      const y = height - pad - ((v - min) / span) * (height - pad * 2);
      return [x, y];
    });
    const l = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
    const a = `${l} L${pts[pts.length - 1][0].toFixed(1)},${height} L${pts[0][0].toFixed(1)},${height} Z`;
    return { linePath: l, areaPath: a, lastX: pts[pts.length - 1][0], lastY: pts[pts.length - 1][1] };
  }, [data]);

  const stroke = positive ? "#00d09c" : "#ff5d5d";
  const gradId = positive ? "heroGradUp" : "heroGradDown";

  return (
    <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto", display: "block" }}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.34" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((r) => (
        <line
          key={r}
          x1="0"
          y1={height * r}
          x2={width}
          y2={height * r}
          stroke="rgba(255,255,255,0.05)"
          strokeDasharray="4 6"
        />
      ))}
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path d={linePath} fill="none" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lastX} cy={lastY} r="7" fill={stroke} opacity="0.25" />
      <circle cx={lastX} cy={lastY} r="3.5" fill={stroke} />
    </svg>
  );
}

function Hero() {
  const [tickers, setTickers] = useState(INITIAL_TICKERS);
  const [selected, setSelected] = useState("RELIANCE");
  const [side, setSide] = useState("BUY");
  const [qty, setQty] = useState(10);
  const [orderToast, setOrderToast] = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      setTickers((prev) => stepMarket(prev));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  const activeStock = useMemo(
    () => tickers.find((t) => t.symbol === selected) || tickers[0],
    [tickers, selected]
  );

  const isUp = activeStock.pct >= 0;
  const estMargin = (activeStock.price * Math.max(1, Number(qty) || 1)) / (side === "BUY" ? 5 : 5);

  const placeDemoOrder = () => {
    setOrderToast({
      side,
      symbol: activeStock.symbol,
      qty: Math.max(1, Number(qty) || 1),
      price: activeStock.price,
    });
    setTimeout(() => setOrderToast(null), 3200);
  };

  return (
    <section className="hero-section grid-bg">
      <div className="container">
        <div className="row g-5 align-items-center">
          {/* Left Copy Column */}
          <div className="col-lg-6">
            <div className="section-eyebrow">
              <span className="live-dot" style={{ width: 6, height: 6 }} />
              Next-Gen Markets Platform · 2026
            </div>

            <h1 className="hero-title">
              Invest at the{" "}
              <span className="text-gradient">speed of thought.</span>
            </h1>

            <p className="hero-desc">
              India&apos;s flagship platform for equities, derivatives, direct mutual funds, ETFs, and bonds — rebuilt with institutional execution, zero clutter, and flat ₹20 pricing.
            </p>

            <div className="d-flex flex-wrap gap-3">
              <Link to="/signup" className="btn-z-primary">
                Open free account
                <i className="fa-solid fa-arrow-right" />
              </Link>
              <a href="http://localhost:3001" className="btn-z-ghost">
                <i className="fa-solid fa-terminal" style={{ color: "var(--accent-blue-bright)" }} />
                Launch live terminal
              </a>
            </div>

            <div className="hero-stat-strip">
              <div>
                <div className="hero-stat-val">1.6+ Cr</div>
                <div className="hero-stat-lbl">Active investors</div>
              </div>
              <div>
                <div className="hero-stat-val">₹6L Cr+</div>
                <div className="hero-stat-lbl">Assets under custody</div>
              </div>
              <div>
                <div className="hero-stat-val text-profit">₹0</div>
                <div className="hero-stat-lbl">Equity delivery fee</div>
              </div>
              <div>
                <div className="hero-stat-val">15%</div>
                <div className="hero-stat-lbl">Daily retail volume</div>
              </div>
            </div>
          </div>

          {/* Right Live Interactive Mini Kite Terminal */}
          <div className="col-lg-6">
            <div className="terminal-shell">
              <div className="terminal-header">
                <div className="d-flex align-items-center gap-3">
                  <div className="terminal-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <span className="mono" style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                    kite-web / live-preview
                  </span>
                </div>
                <span className="pill-badge mono" style={{ padding: "3px 10px", fontSize: "0.68rem", color: "var(--profit)" }}>
                  <span className="live-dot" style={{ width: 6, height: 6 }} />
                  STREAMING
                </span>
              </div>

              <div className="p-3 p-sm-4">
                {/* Symbol Switcher */}
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {TERMINAL_SYMBOLS.map((sym) => (
                    <button
                      key={sym}
                      type="button"
                      onClick={() => setSelected(sym)}
                      className={`symbol-pill ${selected === sym ? "active" : ""}`}
                    >
                      {sym}
                    </button>
                  ))}
                </div>

                {/* Price Header */}
                <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-3">
                  <div>
                    <div className="d-flex align-items-center gap-2">
                      <span style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 700 }}>
                        {activeStock.symbol}
                      </span>
                      <span className="mono" style={{ fontSize: "0.7rem", color: "var(--text-muted)", padding: "2px 6px", border: "1px solid var(--border-subtle)", borderRadius: 4 }}>
                        {activeStock.exchange}
                      </span>
                    </div>
                    <div className="mono mt-1" style={{ fontSize: "2rem", fontWeight: 700, lineHeight: 1.1 }}>
                      ₹{formatINR(activeStock.price)}
                    </div>
                  </div>
                  <div className={`ticker-chg ${isUp ? "up" : "down"} mono`} style={{ fontSize: "0.86rem", padding: "5px 10px", borderRadius: 8 }}>
                    {isUp ? "▲ +" : "▼ "}
                    {formatINR(Math.abs(activeStock.change))} ({isUp ? "+" : ""}
                    {activeStock.pct.toFixed(2)}%)
                  </div>
                </div>

                {/* Live Chart */}
                <div
                  className="mb-4 p-2"
                  style={{
                    borderRadius: 14,
                    background: "rgba(5,7,11,0.7)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <SparkAreaChart data={activeStock.history} positive={isUp} />
                </div>

                {/* Quick Demo Execution Bar */}
                <div
                  className="p-3"
                  style={{
                    borderRadius: 14,
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div className="d-flex gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setSide("BUY")}
                      className="symbol-pill flex-fill text-center"
                      style={{
                        background: side === "BUY" ? "var(--profit-bg)" : "transparent",
                        borderColor: side === "BUY" ? "rgba(0,208,156,0.45)" : "var(--border-subtle)",
                        color: side === "BUY" ? "var(--profit)" : "var(--text-secondary)",
                      }}
                    >
                      BUY
                    </button>
                    <button
                      type="button"
                      onClick={() => setSide("SELL")}
                      className="symbol-pill flex-fill text-center"
                      style={{
                        background: side === "SELL" ? "var(--loss-bg)" : "transparent",
                        borderColor: side === "SELL" ? "rgba(255,93,93,0.45)" : "var(--border-subtle)",
                        color: side === "SELL" ? "var(--loss)" : "var(--text-secondary)",
                      }}
                    >
                      SELL
                    </button>
                  </div>

                  <div className="row g-2 align-items-end">
                    <div className="col-5">
                      <label style={{ fontSize: "0.72rem", color: "var(--text-muted)", display: "block", marginBottom: 4 }}>
                        QTY (MIS 5x)
                      </label>
                      <input
                        type="number"
                        min="1"
                        className="trade-input"
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                      />
                    </div>
                    <div className="col-7">
                      <div className="d-flex justify-content-between mb-1" style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                        <span>Req. Margin</span>
                        <span className="mono" style={{ color: "#fff" }}>₹{formatINR(estMargin, 0)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={placeDemoOrder}
                        className={side === "BUY" ? "btn-buy" : "btn-sell"}
                      >
                        {side} {activeStock.symbol}
                      </button>
                    </div>
                  </div>

                  {orderToast && (
                    <div
                      className="mt-3 p-2 text-center mono"
                      style={{
                        fontSize: "0.76rem",
                        borderRadius: 8,
                        background: orderToast.side === "BUY" ? "var(--profit-bg)" : "var(--loss-bg)",
                        color: orderToast.side === "BUY" ? "var(--profit)" : "var(--loss)",
                        border: `1px solid ${orderToast.side === "BUY" ? "rgba(0,208,156,0.3)" : "rgba(255,93,93,0.3)"}`,
                      }}
                    >
                      Simulated {orderToast.side}: {orderToast.qty} {orderToast.symbol} @ ₹{formatINR(orderToast.price)}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

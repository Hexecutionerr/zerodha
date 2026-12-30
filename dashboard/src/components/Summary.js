import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { holdings as fallbackHoldings } from "../data/data";

const EQUITY_CURVE = [28400, 29120, 28950, 29680, 30140, 29890, 30420, 30880, 30610, 31120, 31428];

const PortfolioCurve = ({ values }) => {
  const w = 520;
  const h = 160;
  const pad = 12;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => [
    pad + (i / (values.length - 1)) * (w - pad * 2),
    h - pad - ((v - min) / span) * (h - pad * 2),
  ]);
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${h} L${pts[0][0].toFixed(1)},${h} Z`;
  const last = pts[pts.length - 1];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: "auto", display: "block" }}>
      <defs>
        <linearGradient id="portGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00d09c" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#00d09c" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((r) => (
        <line key={r} x1="0" y1={h * r} x2={w} y2={h * r} stroke="rgba(255,255,255,0.05)" strokeDasharray="4 6" />
      ))}
      <path d={area} fill="url(#portGrad)" />
      <path d={line} fill="none" stroke="#00d09c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="6" fill="#00d09c" opacity="0.25" />
      <circle cx={last[0]} cy={last[1]} r="3.5" fill="#00d09c" />
    </svg>
  );
};

const Summary = () => {
  const [holdings, setHoldings] = useState(fallbackHoldings);

  const user = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setHoldings(res.data);
        }
      })
      .catch(() => {
        // gracefully keep fallback holdings
      });
  }, []);

  const stats = useMemo(() => {
    const investment = holdings.reduce((acc, s) => acc + s.avg * s.qty, 0);
    const current = holdings.reduce((acc, s) => acc + s.price * s.qty, 0);
    const pnl = current - investment;
    const pnlPct = investment > 0 ? (pnl / investment) * 100 : 0;
    return { investment, current, pnl, pnlPct };
  }, [holdings]);

  const topMovers = useMemo(
    () =>
      [...holdings]
        .sort((a, b) => (b.price - b.avg) * b.qty - (a.price - a.avg) * a.qty)
        .slice(0, 5),
    [holdings]
  );

  const isProfit = stats.pnl >= 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Hi, {user?.name || "Trader"}</h1>
          <p className="page-subtitle">Real-time snapshot of your equity margin, holdings, and portfolio P&amp;L.</p>
        </div>
        <span className="live-pill">
          <span className="live-dot" />
          NSE · BSE STREAMING
        </span>
      </div>

      {/* KPI Row */}
      <div className="kpi-grid">
        <div className="pro-card">
          <div className="kpi-label">Margin Available</div>
          <div className="kpi-value">₹4,043.10</div>
          <div className="kpi-meta">Opening balance: ₹3,736.40</div>
        </div>
        <div className="pro-card">
          <div className="kpi-label">Current Value</div>
          <div className="kpi-value">
            ₹{stats.current.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </div>
          <div className="kpi-meta">Across {holdings.length} active holdings</div>
        </div>
        <div className="pro-card">
          <div className="kpi-label">Total Investment</div>
          <div className="kpi-value">
            ₹{stats.investment.toLocaleString("en-IN", { maximumFractionDigits: 0 })}
          </div>
          <div className="kpi-meta">Cost basis (CNC delivery)</div>
        </div>
        <div className="pro-card">
          <div className="kpi-label">Overall P&amp;L</div>
          <div className={`kpi-value ${isProfit ? "up" : "down"}`}>
            {isProfit ? "+" : ""}₹{stats.pnl.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className="kpi-meta">
            <span className={`badge-soft ${isProfit ? "badge-up" : "badge-down"}`}>
              {isProfit ? "▲ +" : "▼ "}
              {stats.pnlPct.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      {/* Two Column Analytics */}
      <div className="two-col-grid">
        <div className="pro-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div className="kpi-label" style={{ marginBottom: 2 }}>Portfolio Performance</div>
              <h3 style={{ fontSize: "1.1rem" }}>Equity Growth Curve</h3>
            </div>
            <span className="badge-soft badge-up">+{stats.pnlPct.toFixed(2)}% ALL</span>
          </div>
          <div style={{ background: "rgba(7,9,14,0.6)", borderRadius: 12, padding: 12, border: "1px solid var(--border-subtle)" }}>
            <PortfolioCurve values={EQUITY_CURVE} />
          </div>
        </div>

        <div className="pro-card" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <div className="kpi-label" style={{ marginBottom: 4 }}>Equity Margin Utilization</div>
            <h3 style={{ fontSize: "1.1rem", marginBottom: 18 }}>Capital Overview</h3>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: 6 }}>
                <span style={{ color: "var(--text-secondary)" }}>Used Margin</span>
                <span className="mono">₹3,757.30 / ₹7,800.40</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: "48%" }} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: "0.84rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 8 }}>
                <span style={{ color: "var(--text-secondary)" }}>Available Cash</span>
                <span className="mono">₹4,043.10</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 8 }}>
                <span style={{ color: "var(--text-secondary)" }}>Collateral (Equity)</span>
                <span className="mono">₹0.00</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>Payin Today</span>
                <span className="mono up">+₹4,064.00</span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
            <Link to="/funds" className="pro-btn pro-btn-green" style={{ flex: 1 }}>Add Funds</Link>
            <Link to="/holdings" className="pro-btn pro-btn-ghost" style={{ flex: 1 }}>View Holdings</Link>
          </div>
        </div>
      </div>

      {/* Top Holdings Table */}
      <div className="pro-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <h3 style={{ fontSize: "1.1rem" }}>Top Gainers in Your Portfolio</h3>
          <Link to="/holdings" style={{ fontSize: "0.82rem", color: "var(--accent-blue-bright)" }}>
            See all ({holdings.length}) →
          </Link>
        </div>
        <div className="table-wrap">
          <table className="pro-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg. Cost</th>
                <th>LTP</th>
                <th>P&amp;L</th>
                <th>Net Chg</th>
              </tr>
            </thead>
            <tbody>
              {topMovers.map((s) => {
                const pnl = (s.price - s.avg) * s.qty;
                const up = pnl >= 0;
                return (
                  <tr key={s.name}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{s.name}</td>
                    <td className="mono">{s.qty}</td>
                    <td className="mono">₹{s.avg.toFixed(2)}</td>
                    <td className="mono">₹{s.price.toFixed(2)}</td>
                    <td className={`mono ${up ? "up" : "down"}`}>
                      {up ? "+" : ""}₹{pnl.toFixed(2)}
                    </td>
                    <td>
                      <span className={`badge-soft ${up ? "badge-up" : "badge-down"}`}>{s.net}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default Summary;

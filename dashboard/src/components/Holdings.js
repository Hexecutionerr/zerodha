import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { holdings as fallbackHoldings } from "../data/data";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState(fallbackHoldings);

  useEffect(() => {
    axios
      .get("http://localhost:3002/allHoldings")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setAllHoldings(res.data);
        }
      })
      .catch(() => {
        // use local fallback
      });
  }, []);

  const totals = useMemo(() => {
    const investment = allHoldings.reduce((acc, s) => acc + s.avg * s.qty, 0);
    const current = allHoldings.reduce((acc, s) => acc + s.price * s.qty, 0);
    const pnl = current - investment;
    const pct = investment > 0 ? (pnl / investment) * 100 : 0;
    return { investment, current, pnl, pct };
  }, [allHoldings]);

  const data = useMemo(
    () => ({
      labels: allHoldings.map((s) => s.name),
      datasets: [
        {
          label: "Current Value (₹)",
          data: allHoldings.map((s) => Number((s.price * s.qty).toFixed(2))),
          backgroundColor: "rgba(79, 155, 255, 0.72)",
          borderRadius: 6,
        },
        {
          label: "Invested (₹)",
          data: allHoldings.map((s) => Number((s.avg * s.qty).toFixed(2))),
          backgroundColor: "rgba(0, 208, 156, 0.48)",
          borderRadius: 6,
        },
      ],
    }),
    [allHoldings]
  );

  const isProfit = totals.pnl >= 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Holdings ({allHoldings.length})</h1>
          <p className="page-subtitle">Long-term CNC equity investments in your Demat account.</p>
        </div>
      </div>

      <div className="kpi-grid" style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
        <div className="pro-card">
          <div className="kpi-label">Total Investment</div>
          <div className="kpi-value">
            ₹{totals.investment.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="pro-card">
          <div className="kpi-label">Current Value</div>
          <div className="kpi-value">
            ₹{totals.current.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
        <div className="pro-card">
          <div className="kpi-label">Total P&amp;L</div>
          <div className={`kpi-value ${isProfit ? "up" : "down"}`}>
            {isProfit ? "+" : ""}₹{totals.pnl.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="kpi-meta">
            <span className={`badge-soft ${isProfit ? "badge-up" : "badge-down"}`}>
              {isProfit ? "+" : ""}
              {totals.pct.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      <div className="pro-card" style={{ marginBottom: 22 }}>
        <div className="table-wrap">
          <table className="pro-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg. Cost</th>
                <th>LTP</th>
                <th>Cur. Val</th>
                <th>P&amp;L</th>
                <th>Net Chg.</th>
                <th>Day Chg.</th>
              </tr>
            </thead>
            <tbody>
              {allHoldings.map((stock, index) => {
                const curValue = stock.price * stock.qty;
                const pnl = curValue - stock.avg * stock.qty;
                const up = pnl >= 0;
                return (
                  <tr key={stock.name || index}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{stock.name}</td>
                    <td className="mono">{stock.qty}</td>
                    <td className="mono">₹{stock.avg.toFixed(2)}</td>
                    <td className="mono">₹{stock.price.toFixed(2)}</td>
                    <td className="mono">₹{curValue.toFixed(2)}</td>
                    <td className={`mono ${up ? "up" : "down"}`}>
                      {up ? "+" : ""}₹{pnl.toFixed(2)}
                    </td>
                    <td>
                      <span className={`badge-soft ${up ? "badge-up" : "badge-down"}`}>{stock.net}</span>
                    </td>
                    <td className={`mono ${stock.isLoss ? "down" : "up"}`}>{stock.day}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="pro-card">
        <div className="kpi-label" style={{ marginBottom: 12 }}>Invested vs Current Value by Instrument</div>
        <div style={{ height: 280 }}>
          <VerticalGraph data={data} />
        </div>
      </div>
    </>
  );
};

export default Holdings;

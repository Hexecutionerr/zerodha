import React from "react";
import { positions } from "../data/data";

const Positions = () => {
  const totalPnl = positions.reduce((acc, s) => acc + (s.price - s.avg) * s.qty, 0);
  const isProfit = totalPnl >= 0;

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Positions ({positions.length})</h1>
          <p className="page-subtitle">Open intraday and carryover positions across segments.</p>
        </div>
        <div className="pro-card" style={{ padding: "10px 18px" }}>
          <span style={{ fontSize: "0.74rem", color: "var(--text-muted)", marginRight: 10 }}>TOTAL P&amp;L</span>
          <span className={`mono ${isProfit ? "up" : "down"}`} style={{ fontWeight: 700, fontSize: "1rem" }}>
            {isProfit ? "+" : ""}₹{totalPnl.toFixed(2)}
          </span>
        </div>
      </div>

      <div className="pro-card">
        <div className="table-wrap">
          <table className="pro-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg.</th>
                <th>LTP</th>
                <th>P&amp;L</th>
                <th>Chg.</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((stock, index) => {
                const pnl = (stock.price - stock.avg) * stock.qty;
                const up = pnl >= 0;
                return (
                  <tr key={index}>
                    <td>
                      <span className="badge-soft badge-blue">{stock.product}</span>
                    </td>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{stock.name}</td>
                    <td className="mono">{stock.qty}</td>
                    <td className="mono">₹{stock.avg.toFixed(2)}</td>
                    <td className="mono">₹{stock.price.toFixed(2)}</td>
                    <td className={`mono ${up ? "up" : "down"}`}>
                      {up ? "+" : ""}₹{pnl.toFixed(2)}
                    </td>
                    <td>
                      <span className={`badge-soft ${stock.isLoss ? "badge-down" : "badge-up"}`}>
                        {stock.day}
                      </span>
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

export default Positions;

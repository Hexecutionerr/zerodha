import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    let localOrders = [];
    try {
      localOrders = JSON.parse(localStorage.getItem("kite_orders") || "[]");
    } catch {
      localOrders = [];
    }

    axios
      .get("http://localhost:3002/allOrders")
      .then((res) => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setOrders(res.data);
        } else {
          setOrders(localOrders);
        }
      })
      .catch(() => {
        setOrders(localOrders);
      });
  }, []);

  return (
    <>
      <div className="page-header">
        <div>
          <h1 className="page-title">Orders ({orders.length})</h1>
          <p className="page-subtitle">Executed and pending orders routed through your trading session.</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="pro-card" style={{ padding: "64px 24px", textAlign: "center" }}>
          <div style={{ fontSize: "2.4rem", marginBottom: 12 }}>⚡</div>
          <h3 style={{ fontSize: "1.25rem", marginBottom: 8 }}>No orders placed today</h3>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: 22 }}>
            Hover any stock in the Watchlist on the left and hit <strong>B</strong> (Buy) or <strong>S</strong> (Sell) to execute an order.
          </p>
          <Link to="/" className="pro-btn pro-btn-blue">
            Back to Dashboard
          </Link>
        </div>
      ) : (
        <div className="pro-card">
          <div className="table-wrap">
            <table className="pro-table">
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Type</th>
                  <th>Product</th>
                  <th>Qty</th>
                  <th>Price</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{o.name}</td>
                    <td>
                      <span className={`badge-soft ${o.mode === "SELL" ? "badge-down" : "badge-up"}`}>
                        {o.mode || "BUY"}
                      </span>
                    </td>
                    <td>
                      <span className="badge-soft badge-blue">{o.product || "CNC"}</span>
                    </td>
                    <td className="mono">{o.qty}</td>
                    <td className="mono">₹{Number(o.price || 0).toFixed(2)}</td>
                    <td>
                      <span className="badge-soft badge-up">COMPLETE</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
};

export default Orders;

import React from "react";
import BrokerageCalculator from "../../components/BrokerageCalculator";
import OpenAccount from "../OpenAccount";

const CHARGE_ROWS = [
  { item: "Equity Delivery", eq: "₹0 (Free)", intra: "—", fno: "—" },
  { item: "Brokerage", eq: "₹0", intra: "0.03% or ₹20/order", fno: "Flat ₹20/order" },
  { item: "STT / CTT", eq: "0.1% on buy & sell", intra: "0.025% on sell", fno: "0.02% Fut / 0.1% Opt" },
  { item: "Transaction Charges", eq: "NSE 0.00297%", intra: "NSE 0.00297%", fno: "NSE 0.00173% Fut" },
  { item: "GST", eq: "18% on (brk + txn)", intra: "18% on (brk + txn)", fno: "18% on (brk + txn)" },
  { item: "SEBI Charges", eq: "₹10 / crore", intra: "₹10 / crore", fno: "₹10 / crore" },
  { item: "Stamp Duty", eq: "0.015% on buy", intra: "0.003% on buy", fno: "0.002% Fut / 0.003% Opt" },
];

function PricingPage() {
  return (
    <>
      <section className="section-pad grid-bg">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-eyebrow">Transparent Pricing</span>
            <h1 className="hero-title" style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)" }}>
              Simple, flat <span className="text-gradient">no-surprise</span> charges.
            </h1>
            <p className="section-subtitle mx-auto">
              Zero equity delivery fees. Zero direct mutual fund commissions. Flat ₹20 for intraday and F&amp;O.
            </p>
          </div>

          <div className="row g-4 mb-5">
            {[
              {
                price: "₹0",
                color: "var(--profit)",
                title: "Free equity delivery",
                desc: "All equity delivery investments (NSE, BSE) are absolutely free — ₹0 brokerage.",
              },
              {
                price: "₹20",
                color: "var(--accent-blue-bright)",
                title: "Intraday and F&O trades",
                desc: "Flat ₹20 or 0.03% (whichever is lower) per executed order on intraday across equity, currency, and commodities.",
              },
              {
                price: "₹0",
                color: "var(--profit)",
                title: "Free direct MF",
                desc: "All direct mutual fund investments are absolutely free — ₹0 commissions & DP charges.",
              },
            ].map((card) => (
              <div className="col-md-4" key={card.title}>
                <div className="bento-card h-100 text-center">
                  <div className="mono" style={{ fontSize: "3.2rem", fontWeight: 700, color: card.color, lineHeight: 1.1 }}>
                    {card.price}
                  </div>
                  <h3 className="mt-3 mb-2" style={{ fontSize: "1.25rem" }}>{card.title}</h3>
                  <p className="mb-0" style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <BrokerageCalculator />
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="glass-card" style={{ padding: "32px", overflowX: "auto" }}>
            <h2 className="mb-4" style={{ fontSize: "1.55rem" }}>Statutory &amp; Regulatory Charges</h2>
            <table className="z-table">
              <thead>
                <tr>
                  <th>Charge Type</th>
                  <th>Equity Delivery</th>
                  <th>Equity Intraday</th>
                  <th>F&amp;O</th>
                </tr>
              </thead>
              <tbody>
                {CHARGE_ROWS.map((row) => (
                  <tr key={row.item}>
                    <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>{row.item}</td>
                    <td className="mono">{row.eq}</td>
                    <td className="mono">{row.intra}</td>
                    <td className="mono">{row.fno}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <OpenAccount />
    </>
  );
}

export default PricingPage;

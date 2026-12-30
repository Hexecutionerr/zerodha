import React from "react";
import { Link } from "react-router-dom";
import BrokerageCalculator from "../../components/BrokerageCalculator";

function Pricing() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="row g-4 align-items-end mb-5">
          <div className="col-lg-6">
            <span className="section-eyebrow">Unbeatable Pricing</span>
            <h2 className="section-title mb-2">
              Radical fee <span className="text-gradient">transparency.</span>
            </h2>
            <p className="section-subtitle mb-0">
              We pioneered discount broking in India. Flat fees, zero hidden charges, and full clarity before you click buy.
            </p>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              <div className="col-6">
                <div className="glass-card p-3 p-sm-4 text-center">
                  <div className="mono text-profit" style={{ fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.1 }}>₹0</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: 6 }}>
                    Equity delivery &amp; direct MFs
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="glass-card p-3 p-sm-4 text-center">
                  <div className="mono" style={{ fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.1, color: "var(--accent-blue-bright)" }}>₹20</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--text-secondary)", marginTop: 6 }}>
                    Flat intraday &amp; F&amp;O orders
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BrokerageCalculator compact />

        <div className="text-center mt-4">
          <Link to="/pricing" style={{ color: "var(--accent-blue-bright)", fontSize: "0.94rem", fontWeight: 500 }}>
            View full list of charges &amp; DP fees <i className="fa-solid fa-arrow-right ms-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Pricing;

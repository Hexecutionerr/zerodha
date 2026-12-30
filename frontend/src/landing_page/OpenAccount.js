import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="section-pad">
      <div className="container">
        <div
          className="glass-card text-center position-relative overflow-hidden"
          style={{
            padding: "72px 28px",
            background:
              "radial-gradient(circle at 50% 0%, rgba(56,126,209,0.28) 0%, rgba(13,17,26,0.95) 62%)",
          }}
        >
          <span className="section-eyebrow">Start in under 5 minutes</span>
          <h2 className="section-title mx-auto" style={{ maxWidth: 680 }}>
            Open a Zerodha account.{" "}
            <span className="text-gradient">Zero friction.</span>
          </h2>
          <p className="section-subtitle mx-auto mb-4">
            Modern platforms and apps, ₹0 equity delivery investments, and flat ₹20 intraday and F&amp;O trades.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
            <Link to="/signup" className="btn-z-primary">
              Sign up for free
              <i className="fa-solid fa-arrow-right" />
            </Link>
            <a href="http://localhost:3001" className="btn-z-ghost">
              Explore live Kite demo
            </a>
          </div>
          <div className="d-flex flex-wrap justify-content-center gap-4 mt-4" style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            <span><i className="fa-solid fa-shield-halved text-profit me-2" />SEBI Registered</span>
            <span><i className="fa-solid fa-bolt text-profit me-2" />Paperless e-KYC</span>
            <span><i className="fa-solid fa-lock text-profit me-2" />2FA Protected</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;

import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="z-footer">
      <div className="container">
        <div className="row g-5 pb-5">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="z-brand mb-3 d-inline-flex">
              <span className="z-brand-mark" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M4 17L12 5L20 17H15L12 12L9 17H4Z" fill="#fff" />
                </svg>
              </span>
              <span>
                ZERODHA<span style={{ color: "#4f9bff" }}>.</span>
              </span>
            </Link>
            <p className="mb-3" style={{ color: "var(--text-muted)", fontSize: "0.9rem", maxWidth: 320 }}>
              India&apos;s largest stock broker. Built for speed, transparency, and disciplined long-term investing.
            </p>
            <div className="d-flex align-items-center gap-2 mb-3">
              <span className="pill-badge mono" style={{ fontSize: "0.72rem" }}>
                <span className="live-dot" style={{ width: 6, height: 6 }} />
                NSE · BSE · MCX LIVE
              </span>
            </div>
            <p className="mb-0" style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
              © 2010 – 2026, Zerodha Broking Ltd. All rights reserved.
            </p>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <div className="z-footer-heading">Company</div>
            <div className="d-flex flex-column">
              <Link to="/about">About</Link>
              <Link to="/product">Products</Link>
              <Link to="/pricing">Pricing</Link>
              <Link to="/signup">Referral programme</Link>
              <Link to="/about">Careers</Link>
              <Link to="/about">Zerodha Cares (CSR)</Link>
              <Link to="/product">Zerodha.tech</Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 col-6">
            <div className="z-footer-heading">Support</div>
            <div className="d-flex flex-column">
              <Link to="/support">Contact us</Link>
              <Link to="/support">Support portal</Link>
              <Link to="/support">Z-Connect blog</Link>
              <Link to="/pricing">List of charges</Link>
              <Link to="/support">Downloads &amp; resources</Link>
              <Link to="/support">Market overview</Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="z-footer-heading">Account</div>
            <div className="d-flex flex-column">
              <Link to="/signup">Open a free account</Link>
              <a href="http://localhost:3001">Launch Kite Web</a>
              <Link to="/pricing">Brokerage calculator</Link>
              <Link to="/product">Kite Connect API</Link>
              <Link to="/support">Fund transfer</Link>
            </div>
          </div>
        </div>

        <div className="pt-4 z-disclaimer" style={{ borderTop: "1px solid var(--border-subtle)" }}>
          <p>
            Zerodha Broking Ltd.: Member of NSE, BSE &amp; MCX – SEBI Registration no.: INZ000031633. CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019. Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India.
          </p>
          <p>
            Investments in securities market are subject to market risks; read all the related documents carefully before investing. Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-4 pt-3 mt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)", fontSize: "0.78rem" }}>
            <span>NSE</span>
            <span>BSE</span>
            <span>MCX</span>
            <Link to="/support">Terms &amp; conditions</Link>
            <Link to="/support">Policies &amp; procedures</Link>
            <Link to="/support">Privacy policy</Link>
            <Link to="/support">Disclosure</Link>
            <Link to="/support">Investor charter</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

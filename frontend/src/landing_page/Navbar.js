import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { INITIAL_TICKERS, formatINR, stepMarket } from "../data/marketData";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Products" },
  { to: "/pricing", label: "Pricing" },
  { to: "/about", label: "About" },
  { to: "/support", label: "Support" },
];

function Navbar() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tickers, setTickers] = useState(INITIAL_TICKERS);

  useEffect(() => {
    const id = setInterval(() => {
      setTickers((prev) => stepMarket(prev));
    }, 2200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const loopTickers = [...tickers, ...tickers];

  return (
    <header className="z-navbar-wrap">
      <nav className="z-navbar" aria-label="Primary navigation">
        <Link className="z-brand" to="/">
          <span className="z-brand-mark" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 17L12 5L20 17H15L12 12L9 17H4Z" fill="#fff" />
            </svg>
          </span>
          <span>
            ZERODHA<span style={{ color: "#4f9bff" }}>.</span>
          </span>
        </Link>

        <ul className="z-nav-links">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  className={`z-nav-link ${isActive ? "active" : ""}`}
                  to={item.to}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="z-nav-actions desktop-only">
          <a
            href="http://localhost:3001"
            className="btn-z-ghost"
            style={{ padding: "9px 16px", fontSize: "0.86rem", borderRadius: "10px" }}
          >
            <span className="live-dot" style={{ width: 6, height: 6 }} />
            Kite Web
          </a>
          <Link
            to="/signup"
            className="btn-z-primary"
            style={{ padding: "9px 18px", fontSize: "0.86rem", borderRadius: "10px" }}
          >
            Open Account
            <i className="fa-solid fa-arrow-right" style={{ fontSize: "0.75rem" }} />
          </Link>
        </div>

        <button
          className="z-mobile-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
        </button>
      </nav>

      {menuOpen && (
        <div className="z-mobile-drawer">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`z-nav-link ${pathname === item.to ? "active" : ""}`}
              style={{ justifyContent: "space-between" }}
            >
              {item.label}
              <i className="fa-solid fa-chevron-right" style={{ fontSize: "0.72rem", opacity: 0.5 }} />
            </Link>
          ))}
          <div className="d-flex gap-2 mt-2 pt-2" style={{ borderTop: "1px solid var(--border-subtle)" }}>
            <a href="http://localhost:3001" className="btn-z-ghost flex-fill" style={{ padding: "10px 14px", fontSize: "0.88rem" }}>
              Launch Kite
            </a>
            <Link to="/signup" className="btn-z-primary flex-fill" style={{ padding: "10px 14px", fontSize: "0.88rem" }}>
              Open Account
            </Link>
          </div>
        </div>
      )}

      {/* Live scrolling market ticker tape */}
      <div className="ticker-bar" aria-label="Live market ticker">
        <div className="ticker-track">
          {loopTickers.map((t, idx) => {
            const up = t.pct >= 0;
            return (
              <div className="ticker-item" key={`${t.symbol}-${idx}`}>
                <span className="ticker-sym">{t.symbol}</span>
                <span className="ticker-price">₹{formatINR(t.price)}</span>
                <span className={`ticker-chg ${up ? "up" : "down"}`}>
                  {up ? "▲" : "▼"} {up ? "+" : ""}
                  {t.pct.toFixed(2)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </header>
  );
}

export default Navbar;

import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const INITIAL_INDICES = [
  { name: "NIFTY 50", value: 24852.45, pct: 0.58 },
  { name: "SENSEX", value: 81741.34, pct: 0.58 },
];

const NAV_ITEMS = [
  { to: "/", label: "Overview" },
  { to: "/orders", label: "Orders" },
  { to: "/holdings", label: "Holdings" },
  { to: "/positions", label: "Positions" },
  { to: "/funds", label: "Funds" },
  { to: "/apps", label: "Apps" },
];

const TopBar = () => {
  const { pathname } = useLocation();
  const [indices, setIndices] = useState(INITIAL_INDICES);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setIndices((prev) =>
        prev.map((idx) => {
          const drift = (Math.random() - 0.485) * 0.0005;
          const nextVal = Number((idx.value * (1 + drift)).toFixed(2));
          const nextPct = Number((idx.pct + drift * 100).toFixed(2));
          return { ...idx, value: nextVal, pct: nextPct };
        })
      );
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const user = useMemo(() => {
    try {
      const raw = localStorage.getItem("user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }, []);

  const displayName = user?.name || "Trader";
  const initials = displayName
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "http://localhost:3000/signup";
  };

  return (
    <header className="topbar-container">
      <div className="topbar-left">
        <Link to="/" className="brand-lockup">
          <span className="brand-mark" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M4 17L12 5L20 17H15L12 12L9 17H4Z" fill="#0a0a0d" />
            </svg>
          </span>
          <span>KITE</span>
        </Link>

        <div className="indices-strip">
          {indices.map((idx) => {
            const up = idx.pct >= 0;
            return (
              <div className="index-chip" key={idx.name}>
                <span className="index-name">{idx.name}</span>
                <span className="index-val">
                  {idx.value.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </span>
                <span className={`index-pct ${up ? "up" : "down"}`}>
                  {up ? "+" : ""}
                  {idx.pct.toFixed(2)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="menus">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className={`menu-link ${pathname === item.to ? "selected" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="profile-wrap">
          <div className="profile" onClick={() => setDropdownOpen((v) => !v)}>
            <div className="avatar">{initials || "ZU"}</div>
            <span className="username">{displayName}</span>
          </div>

          {dropdownOpen && (
            <div className="profile-dropdown">
              <div style={{ padding: "8px 12px 10px", borderBottom: "1px solid var(--border-subtle)", marginBottom: 4 }}>
                <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "#fff" }}>{displayName}</div>
                <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
                  {user?.email || "kite@zerodha.in"}
                </div>
              </div>
              <Link to="/funds" className="profile-dropdown-item" onClick={() => setDropdownOpen(false)}>
                Funds &amp; Margin <span>₹</span>
              </Link>
              <a href="http://localhost:3000" className="profile-dropdown-item">
                Back to Website <span>↗</span>
              </a>
              <button
                type="button"
                className="profile-dropdown-item"
                style={{ color: "var(--loss)" }}
                onClick={handleLogout}
              >
                Sign out <span>→</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default TopBar;

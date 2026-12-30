import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard" },
  { to: "/orders", label: "Orders" },
  { to: "/holdings", label: "Holdings" },
  { to: "/positions", label: "Positions" },
  { to: "/funds", label: "Funds" },
  { to: "/apps", label: "Apps" },
];

const Menu = () => {
  const { pathname } = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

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
    <div className="menu-container">
      <Link to="/" className="brand-lockup">
        <span className="brand-mark" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M4 17L12 5L20 17H15L12 12L9 17H4Z" fill="#fff" />
          </svg>
        </span>
        <span>
          KITE <span style={{ color: "#4f9bff", fontWeight: 500, fontSize: "0.75rem" }}>PRO</span>
        </span>
      </Link>

      <div className="menus">
        <ul>
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.to;
            return (
              <li key={item.to}>
                <Link to={item.to} className={`menu-link ${active ? "selected" : ""}`}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="nav-divider" />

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
                  {user?.email || "kite-demo@zerodha.in"}
                </div>
              </div>
              <Link
                to="/funds"
                className="profile-dropdown-item"
                onClick={() => setDropdownOpen(false)}
              >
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
    </div>
  );
};

export default Menu;

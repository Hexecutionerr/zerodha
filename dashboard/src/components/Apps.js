import React from "react";

const FLAGSHIP_APPS = [
  {
    name: "Console",
    category: "Analytics",
    desc: "Portfolio heatmaps, P&L insights, and tax-ready statements.",
    image: "/images/app-console.jpg",
    href: "http://localhost:3000/product",
  },
  {
    name: "Coin",
    category: "Mutual Funds",
    desc: "Commission-free direct mutual funds delivered to Demat.",
    image: "/images/app-coin.jpg",
    href: "http://localhost:3000/product",
  },
  {
    name: "Kite Connect",
    category: "Developer APIs",
    desc: "High-speed REST & WebSocket APIs for algorithmic trading.",
    image: "/images/app-kiteconnect.jpg",
    href: "http://localhost:3000/product",
  },
  {
    name: "Varsity",
    category: "Education",
    desc: "Structured stock market lessons from basics to derivatives.",
    image: "/images/app-varsity.jpg",
    href: "http://localhost:3000/product",
  },
];

const PARTNER_APPS = [
  { name: "Sensibull", tag: "Options", desc: "Option chains & payoff builders." },
  { name: "Streak", tag: "Algo", desc: "No-code strategy backtesting." },
  { name: "Smallcase", tag: "Baskets", desc: "Thematic equity & ETF baskets." },
  { name: "Ditto", tag: "Insurance", desc: "Unbiased health & term advice." },
];

const Apps = () => {
  return (
    <div className="apps-page">
      <div className="page-header" style={{ marginBottom: 28 }}>
        <div>
          <h1 className="page-title">Apps &amp; Ecosystem</h1>
          <p className="page-subtitle">
            Connected platforms built for analytics, investing, APIs, and learning.
          </p>
        </div>
      </div>

      {/* Clean 2x2 Flagship Showcase with crisp HDR visuals */}
      <div className="flagship-apps-grid">
        {FLAGSHIP_APPS.map((app) => (
          <a
            key={app.name}
            href={app.href}
            className="flagship-app-card"
          >
            <div className="flagship-app-media">
              <img src={app.image} alt={app.name} loading="eager" />
            </div>
            <div className="flagship-app-body">
              <div className="flagship-app-top">
                <h3>{app.name}</h3>
                <span className="flagship-app-cat">{app.category}</span>
              </div>
              <p>{app.desc}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Minimal Partner Ecosystem Strip */}
      <div style={{ marginTop: 36 }}>
        <div className="kpi-label" style={{ marginBottom: 14 }}>Partner Integrations</div>
        <div className="partner-apps-grid">
          {PARTNER_APPS.map((p) => (
            <a
              key={p.name}
              href="http://localhost:3000/product"
              className="partner-app-tile"
            >
              <div className="partner-app-head">
                <span className="partner-app-name">{p.name}</span>
                <span className="partner-app-arrow">↗</span>
              </div>
              <span className="partner-app-desc">{p.desc}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Apps;

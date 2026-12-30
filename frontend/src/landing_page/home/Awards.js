import React, { useState } from "react";
import { Link } from "react-router-dom";

const PLATFORMS = [
  {
    id: "kite",
    name: "Kite",
    tag: "Flagship Trading",
    desc: "Ultra-fast trading terminal with streaming market data, advanced charts, keyboard shortcuts, and sleek mobile apps.",
    image: "/media/images/kite.png",
    highlights: ["< 20ms execution", "100+ indicators", "Web, iOS & Android"],
  },
  {
    id: "console",
    name: "Console",
    tag: "Portfolio Analytics",
    desc: "Your central dashboard with in-depth P&L reports, tax harvesting insights, heatmaps, and tradebook visualisations.",
    image: "/media/images/console.png",
    highlights: ["Tax-ready P&L", "Portfolio heatmaps", "Realised insights"],
  },
  {
    id: "coin",
    name: "Coin",
    tag: "Direct Mutual Funds",
    desc: "Invest in commission-free direct mutual funds delivered straight to your Demat account with automated SIPs.",
    image: "/media/images/coin.png",
    highlights: ["0% commission", "Direct to Demat", "Smart SIP control"],
  },
  {
    id: "api",
    name: "Kite Connect API",
    tag: "Algorithmic Trading",
    desc: "Super simple HTTP/JSON and WebSocket APIs for building custom trading bots, dashboards, and fintech products.",
    image: "/media/images/kiteconnect.png",
    highlights: ["REST & WebSocket", "Historical data", "Startup friendly"],
  },
];

function Awards() {
  const [activeId, setActiveId] = useState("kite");
  const active = PLATFORMS.find((p) => p.id === activeId) || PLATFORMS[0];

  return (
    <section className="section-pad">
      <div className="container">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
          <div>
            <span className="section-eyebrow">The Zerodha Ecosystem</span>
            <h2 className="section-title mb-0">
              One universe. <span className="text-gradient">Zero bloat.</span>
            </h2>
          </div>
          <Link to="/product" className="btn-z-ghost" style={{ padding: "10px 18px", fontSize: "0.88rem" }}>
            Explore all products
            <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-lg-5 d-flex flex-column gap-2">
            {PLATFORMS.map((p) => {
              const isSelected = p.id === activeId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveId(p.id)}
                  className={`platform-tab ${isSelected ? "active" : ""}`}
                >
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem", fontWeight: 600 }}>
                      {p.name}
                    </span>
                    <span className="mono" style={{ fontSize: "0.68rem", color: isSelected ? "var(--accent-blue-bright)" : "var(--text-muted)" }}>
                      {p.tag}
                    </span>
                  </div>
                  <p className="mb-0" style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                    {p.desc}
                  </p>
                  {isSelected && (
                    <div className="d-flex flex-wrap gap-2 mt-3">
                      {p.highlights.map((h) => (
                        <span key={h} className="pill-badge mono" style={{ padding: "3px 10px", fontSize: "0.68rem", color: "var(--profit)" }}>
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="col-lg-7">
            <div className="screenshot-frame">
              <img src={active.image} alt={active.name} />
            </div>
          </div>
        </div>

        {/* Press logos strip */}
        <div
          className="mt-5 pt-4 text-center"
          style={{ borderTop: "1px solid var(--border-subtle)" }}
        >
          <p className="mono mb-3" style={{ fontSize: "0.72rem", letterSpacing: "0.14em", color: "var(--text-muted)", textTransform: "uppercase" }}>
            Featured across India&apos;s leading financial press
          </p>
          <div className="d-inline-block p-3" style={{ borderRadius: 12, background: "rgba(255,255,255,0.92)" }}>
            <img
              src="/media/images/pressLogos.png"
              alt="Press coverage logos"
              style={{ maxWidth: "min(620px, 100%)", height: "auto", display: "block" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;

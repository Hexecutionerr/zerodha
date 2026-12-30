import React from "react";
import { Link } from "react-router-dom";

function Stats() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="mb-5">
          <span className="section-eyebrow">Trust With Confidence</span>
          <h2 className="section-title">
            Engineered for <span className="text-gradient">serious investors.</span>
          </h2>
          <p className="section-subtitle">
            No gimmicks, no spam, no gamified traps. Just rock-solid infrastructure that puts your capital and clarity first.
          </p>
        </div>

        <div className="bento-grid">
          <div className="bento-card bento-col-7">
            <div className="bento-icon">
              <i className="fa-solid fa-shield-halved" />
            </div>
            <h3 style={{ fontSize: "1.45rem", marginBottom: 10 }}>Customer-first always</h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: 24, maxWidth: 520 }}>
              1.6+ crore customers trust Zerodha with ~₹6 lakh crores of equity investments, contributing to 15% of daily retail exchange volumes across India.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <span className="pill-badge mono">Futures &amp; Options</span>
              <span className="pill-badge mono">Stocks &amp; IPOs</span>
              <span className="pill-badge mono">Direct Mutual Funds</span>
              <span className="pill-badge mono">Commodity Derivatives</span>
              <span className="pill-badge mono">Currency &amp; Bonds</span>
            </div>
          </div>

          <div
            className="bento-card bento-col-5 d-flex flex-column justify-content-between"
            style={{
              background:
                "radial-gradient(circle at 80% 15%, rgba(0,208,156,0.18) 0%, rgba(12,17,28,0.95) 60%)",
            }}
          >
            <div>
              <div className="bento-icon" style={{ color: "var(--profit)", background: "var(--profit-bg)", borderColor: "rgba(0,208,156,0.3)" }}>
                <i className="fa-solid fa-bolt" />
              </div>
              <div className="mono text-profit" style={{ fontSize: "2.6rem", fontWeight: 700, lineHeight: 1 }}>
                0.02s
              </div>
              <div className="mt-2 mb-3" style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                Median order routing latency with resilient infrastructure built in Bengaluru.
              </div>
            </div>
            <a href="http://localhost:3001" className="btn-z-ghost" style={{ alignSelf: "flex-start", padding: "9px 16px", fontSize: "0.86rem" }}>
              Try Kite Web <i className="fa-solid fa-arrow-up-right-from-square ms-1" />
            </a>
          </div>

          <div className="bento-card bento-col-4">
            <div className="bento-icon">
              <i className="fa-solid fa-ban" />
            </div>
            <h3 style={{ fontSize: "1.25rem" }}>No spam or gimmicks</h3>
            <p className="mb-0" style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
              No annoying push notifications, confetti pops, or forced trading prompts. Calm, focused tools you use at your own pace.
            </p>
          </div>

          <div className="bento-card bento-col-4">
            <div className="bento-icon">
              <i className="fa-solid fa-cubes" />
            </div>
            <h3 style={{ fontSize: "1.25rem" }}>The Zerodha universe</h3>
            <p className="mb-0" style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
              Not just an app, a complete ecosystem. Investments in 30+ fintech startups like Smallcase, Sensibull, Streak, and Ditto.
            </p>
          </div>

          <div className="bento-card bento-col-4">
            <div className="bento-icon">
              <i className="fa-solid fa-heart-pulse" />
            </div>
            <h3 style={{ fontSize: "1.25rem" }}>Do better with money</h3>
            <p className="mb-3" style={{ color: "var(--text-secondary)", fontSize: "0.92rem" }}>
              With initiatives like Nudge and Kill Switch, we actively help you protect capital and build smarter habits.
            </p>
            <Link to="/about" style={{ color: "var(--accent-blue-bright)", fontSize: "0.88rem", fontWeight: 500 }}>
              Read our philosophy →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;

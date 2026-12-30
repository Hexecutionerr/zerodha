import React from "react";
import { Link } from "react-router-dom";

const MODULES = [
  "Stock Market Basics",
  "Technical Analysis",
  "Fundamental Analysis",
  "Futures & Options",
  "Risk Management",
  "Personal Finance",
];

function Education() {
  return (
    <section className="section-pad">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-6">
            <div className="bento-card h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="section-eyebrow">Varsity</span>
                <h3 style={{ fontSize: "1.8rem", marginBottom: 12 }}>
                  Free and open market education
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
                  The world&apos;s largest online stock market education library — covering everything from first-principles investing to advanced derivatives.
                </p>
                <div className="d-flex flex-wrap gap-2 mb-4">
                  {MODULES.map((m) => (
                    <span key={m} className="pill-badge" style={{ fontSize: "0.78rem" }}>
                      {m}
                    </span>
                  ))}
                </div>
              </div>
              <Link to="/product" style={{ color: "var(--accent-blue-bright)", fontWeight: 600, fontSize: "0.94rem" }}>
                Explore Varsity mobile <i className="fa-solid fa-arrow-right ms-1" />
              </Link>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="bento-card h-100 d-flex flex-column justify-content-between">
              <div>
                <span className="section-eyebrow">TradingQ&amp;A</span>
                <h3 style={{ fontSize: "1.8rem", marginBottom: 12 }}>
                  India&apos;s most active trading community
                </h3>
                <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
                  Ask questions, dissect market structures, clarify taxation rules, and learn alongside millions of active retail traders and investors.
                </p>
                <div className="p-3 mb-4" style={{ borderRadius: 14, background: "rgba(255,255,255,0.94)", maxWidth: 260 }}>
                  <img
                    src="/media/images/education.svg"
                    alt="Market education illustration"
                    style={{ width: "100%", height: "auto", display: "block" }}
                  />
                </div>
              </div>
              <Link to="/support" style={{ color: "var(--accent-blue-bright)", fontWeight: 600, fontSize: "0.94rem" }}>
                Visit Support &amp; Q&amp;A <i className="fa-solid fa-arrow-right ms-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;

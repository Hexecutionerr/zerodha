import React from "react";
import OpenAccount from "../OpenAccount";

const MILESTONES = [
  { year: "2010", title: "Founded in Bengaluru", desc: "Launched with the mission to break all barriers of cost, support, and technology for Indian traders." },
  { year: "2015", title: "Kite Goes Live", desc: "Redefined retail trading with a blazing-fast HTML5 web platform and clean minimalist design." },
  { year: "2020", title: "India's #1 Broker", desc: "Became the largest retail stock broker in India purely through word-of-mouth and zero ad spend." },
  { year: "2026", title: "1.6+ Crore Investors", desc: "Over ₹6 lakh crores in equity investments entrusted to our resilient, open-architecture ecosystem." },
];

function AboutPage() {
  return (
    <>
      <section className="section-pad grid-bg">
        <div className="container">
          <div className="mx-auto text-center" style={{ maxWidth: 820 }}>
            <span className="section-eyebrow">Our Story</span>
            <h1 className="hero-title" style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)" }}>
              We pioneered discount broking in India. Now we&apos;re{" "}
              <span className="text-gradient">breaking ground with technology.</span>
            </h1>
          </div>

          <div className="row g-4 mt-5">
            {MILESTONES.map((m) => (
              <div className="col-md-6 col-lg-3" key={m.year}>
                <div className="bento-card h-100">
                  <div className="mono text-gradient" style={{ fontSize: "1.9rem", fontWeight: 700 }}>{m.year}</div>
                  <h3 className="mt-2 mb-2" style={{ fontSize: "1.15rem" }}>{m.title}</h3>
                  <p className="mb-0" style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="glass-card p-4 p-lg-5">
            <div className="row g-5 align-items-center">
              <div className="col-lg-4 text-center">
                <img
                  src="/media/images/nithinKamath.jpg"
                  alt="Nithin Kamath"
                  style={{
                    width: 220,
                    height: 220,
                    objectFit: "cover",
                    borderRadius: "50%",
                    border: "3px solid rgba(79,155,255,0.4)",
                    boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
                  }}
                />
                <h3 className="mt-4 mb-1" style={{ fontSize: "1.35rem" }}>Nithin Kamath</h3>
                <div className="mono" style={{ fontSize: "0.8rem", color: "var(--accent-blue-bright)" }}>Founder &amp; CEO</div>
              </div>
              <div className="col-lg-8">
                <span className="section-eyebrow">Leadership</span>
                <h2 className="mb-3">Built by traders, for investors.</h2>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem" }}>
                  Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade-long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
                </p>
                <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem" }}>
                  He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC). Rainmatter, our fintech fund and incubator, has invested in several fintech startups with the goal of growing Indian capital markets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OpenAccount />
    </>
  );
}

export default AboutPage;

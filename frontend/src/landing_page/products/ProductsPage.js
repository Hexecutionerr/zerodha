import React from "react";
import { Link } from "react-router-dom";
import OpenAccount from "../OpenAccount";

const PRODUCTS = [
  {
    name: "Kite",
    tag: "Flagship Trading",
    desc: "Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and seamless web & mobile apps.",
    image: "/media/images/kite.png",
    cta: { label: "Launch Kite Web", href: "http://localhost:3001" },
  },
  {
    name: "Console",
    tag: "Analytics & Reports",
    desc: "The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.",
    image: "/media/images/console.png",
    cta: { label: "Open Account", to: "/signup" },
  },
  {
    name: "Coin",
    tag: "Direct Mutual Funds",
    desc: "Buy direct mutual funds online, commission-free, delivered directly to your Demat account on web, Android, and iOS.",
    image: "/media/images/coin.png",
    cta: { label: "Start Investing", to: "/signup" },
  },
  {
    name: "Kite Connect API",
    tag: "Developer Platform",
    desc: "Build powerful trading platforms and experiences with our super simple HTTP/JSON and WebSocket APIs.",
    image: "/media/images/kiteconnect.png",
    code: `// Place a live limit order via Kite Connect
const order = await kite.placeOrder("regular", {
  exchange: "NSE",
  tradingsymbol: "RELIANCE",
  transaction_type: "BUY",
  quantity: 10,
  product: "CNC",
  order_type: "LIMIT",
  price: 2948.50
});`,
    cta: { label: "Get API Access", to: "/signup" },
  },
  {
    name: "Varsity Mobile",
    tag: "Free Education",
    desc: "An easy-to-grasp collection of stock market lessons broken down into bite-size cards so you can learn on the go.",
    image: "/media/images/varsity.png",
    cta: { label: "Start Learning", to: "/support" },
  },
];

const UNIVERSE = [
  { img: "/media/images/zerodhaFundhouse.png", desc: "Simple and transparent index funds for long-term goals." },
  { img: "/media/images/sensibullLogo.svg", desc: "Options trading platform with strategies and analytics." },
  { img: "/media/images/streakLogo.png", desc: "Systematic trading without writing a line of code." },
  { img: "/media/images/smallcaseLogo.png", desc: "Thematic investment baskets for modern portfolios." },
  { img: "/media/images/dittoLogo.png", desc: "Personalized advice on life and health insurance." },
  { img: "/media/images/goldenpiLogo.png", desc: "Fixed income bonds and debt securities marketplace." },
];

function ProductsPage() {
  return (
    <>
      <section className="section-pad grid-bg text-center">
        <div className="container">
          <span className="section-eyebrow">Technology Stack</span>
          <h1 className="hero-title" style={{ fontSize: "clamp(2.4rem, 4.6vw, 4rem)" }}>
            Sleek, modern, and <span className="text-gradient">built for speed.</span>
          </h1>
          <p className="section-subtitle mx-auto">
            Intuitive platforms powering over 15% of India&apos;s daily retail trading volume.
          </p>
        </div>
      </section>

      <section className="section-pad pt-0">
        <div className="container d-flex flex-column gap-5">
          {PRODUCTS.map((p, i) => {
            const reverse = i % 2 === 1;
            return (
              <div
                key={p.name}
                className="glass-card p-4 p-lg-5"
              >
                <div className={`row g-5 align-items-center ${reverse ? "flex-lg-row-reverse" : ""}`}>
                  <div className="col-lg-6">
                    <span className="section-eyebrow">{p.tag}</span>
                    <h2 style={{ fontSize: "2rem", marginBottom: 14 }}>{p.name}</h2>
                    <p style={{ color: "var(--text-secondary)", fontSize: "1.02rem", marginBottom: 24 }}>
                      {p.desc}
                    </p>
                    {p.code && (
                      <pre className="code-window mb-4">
                        <code>{p.code}</code>
                      </pre>
                    )}
                    {p.cta.href ? (
                      <a href={p.cta.href} className="btn-z-primary">
                        {p.cta.label} <i className="fa-solid fa-arrow-up-right-from-square ms-1" />
                      </a>
                    ) : (
                      <Link to={p.cta.to} className="btn-z-primary">
                        {p.cta.label} <i className="fa-solid fa-arrow-right ms-1" />
                      </Link>
                    )}
                  </div>
                  <div className="col-lg-6">
                    <div className="screenshot-frame">
                      <img src={p.image} alt={p.name} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-pad">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-eyebrow">Partner Ecosystem</span>
            <h2 className="section-title">The Zerodha Universe</h2>
            <p className="section-subtitle mx-auto">
              Extend your trading and investment experience with our partner platforms.
            </p>
          </div>
          <div className="row g-4">
            {UNIVERSE.map((u) => (
              <div className="col-md-6 col-lg-4" key={u.desc}>
                <div className="bento-card h-100 text-center d-flex flex-column align-items-center justify-content-center">
                  <div
                    className="mb-3 px-4 py-2 d-flex align-items-center justify-content-center"
                    style={{ background: "rgba(255,255,255,0.95)", borderRadius: 12, height: 56, minWidth: 160 }}
                  >
                    <img src={u.img} alt="Partner platform" style={{ maxHeight: 34, maxWidth: 130, objectFit: "contain" }} />
                  </div>
                  <p className="mb-0" style={{ color: "var(--text-secondary)", fontSize: "0.88rem" }}>
                    {u.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OpenAccount />
    </>
  );
}

export default ProductsPage;

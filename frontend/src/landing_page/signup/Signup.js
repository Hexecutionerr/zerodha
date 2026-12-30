import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleMode = () => {
    setIsLogin((v) => !v);
    setMessage("");
    setIsError(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setIsError(false);

    try {
      const endpoint = isLogin
        ? "http://localhost:3002/login"
        : "http://localhost:3002/signup";
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const res = await axios.post(endpoint, payload);
      setMessage(`${isLogin ? "Login" : "Account created"} successfully! Redirecting to Kite Dashboard...`);
      if (res.data?.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      setFormData({ name: "", email: "", password: "" });
      setTimeout(() => {
        window.location.href = "http://localhost:3001";
      }, 1100);
    } catch (error) {
      const errText =
        error.response?.data?.details ||
        error.response?.data?.error ||
        `${isLogin ? "Login" : "Signup"} failed. Please check your credentials and try again.`;
      setIsError(true);
      setMessage(errText);
      setLoading(false);
    }
  };

  return (
    <section className="grid-bg" style={{ minHeight: "calc(100vh - 120px)", padding: "72px 0" }}>
      <div className="container">
        <div className="row g-5 align-items-center justify-content-center">
          <div className="col-lg-6">
            <span className="section-eyebrow">
              <span className="live-dot" style={{ width: 6, height: 6 }} />
              Free Demat &amp; Trading Account
            </span>
            <h1 className="hero-title" style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)" }}>
              Start investing in{" "}
              <span className="text-gradient">under 5 minutes.</span>
            </h1>
            <p className="hero-desc">
              Join 1.6+ crore investors using India&apos;s most trusted, fast, and transparent trading ecosystem.
            </p>
            <div className="d-flex flex-column gap-3 mt-4" style={{ maxWidth: 440 }}>
              {[
                { icon: "fa-bolt", title: "₹0 Equity Delivery", desc: "Long-term investing and direct mutual funds stay free." },
                { icon: "fa-gauge-high", title: "Flat ₹20 Intraday & F&O", desc: "Never pay percentage-based brokerage again." },
                { icon: "fa-shield-halved", title: "Institutional Security", desc: "Protected authentication linked directly to Kite Web." },
              ].map((b) => (
                <div key={b.title} className="d-flex gap-3 align-items-start">
                  <div className="bento-icon mb-0" style={{ flexShrink: 0, width: 40, height: 40 }}>
                    <i className={`fa-solid ${b.icon}`} style={{ fontSize: "0.95rem" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.96rem" }}>{b.title}</div>
                    <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{b.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-5">
            <div className="glass-card" style={{ padding: "36px 32px" }}>
              <div className="d-flex gap-2 p-1 mb-4" style={{ background: "rgba(7,9,14,0.8)", borderRadius: 12, border: "1px solid var(--border-subtle)" }}>
                <button
                  type="button"
                  onClick={() => { setIsLogin(false); setMessage(""); }}
                  className={`symbol-pill flex-fill text-center ${!isLogin ? "active" : ""}`}
                  style={{ padding: "9px 12px" }}
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  onClick={() => { setIsLogin(true); setMessage(""); }}
                  className={`symbol-pill flex-fill text-center ${isLogin ? "active" : ""}`}
                  style={{ padding: "9px 12px" }}
                >
                  Log In
                </button>
              </div>

              <h2 className="mb-1" style={{ fontSize: "1.6rem" }}>
                {isLogin ? "Welcome back" : "Create your account"}
              </h2>
              <p className="mb-4" style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                {isLogin
                  ? "Access your Kite portfolio, watchlist, and orders."
                  : "Get instant access to the Kite trading dashboard."}
              </p>

              <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
                {!isLogin && (
                  <div>
                    <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: 6, display: "block" }}>
                      Full Name
                    </label>
                    <input
                      className="trade-input"
                      type="text"
                      name="name"
                      placeholder="e.g. Aarav Sharma"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}

                <div>
                  <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: 6, display: "block" }}>
                    Email Address
                  </label>
                  <input
                    className="trade-input"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-1">
                    <label style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Password</label>
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      style={{
                        background: "none",
                        border: "none",
                        padding: 0,
                        color: "var(--accent-blue-bright)",
                        fontSize: "0.78rem",
                        cursor: "pointer",
                      }}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                  <input
                    className="trade-input"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button className="btn-z-primary w-100 mt-2" type="submit" disabled={loading}>
                  {loading
                    ? isLogin
                      ? "Logging in..."
                      : "Creating account..."
                    : isLogin
                    ? "Log In to Kite"
                    : "Open Free Account"}
                  {!loading && <i className="fa-solid fa-arrow-right" />}
                </button>
              </form>

              {message && (
                <div
                  className="mt-3 p-3"
                  style={{
                    borderRadius: 10,
                    fontSize: "0.84rem",
                    background: isError ? "var(--loss-bg)" : "var(--profit-bg)",
                    color: isError ? "var(--loss)" : "var(--profit)",
                    border: `1px solid ${isError ? "rgba(255,93,93,0.3)" : "rgba(0,208,156,0.3)"}`,
                  }}
                >
                  {message}
                </div>
              )}

              <div className="text-center mt-4" style={{ fontSize: "0.84rem", color: "var(--text-secondary)" }}>
                {isLogin ? "New to Zerodha?" : "Already have an account?"}{" "}
                <button
                  type="button"
                  onClick={toggleMode}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--accent-blue-bright)",
                    fontWeight: 600,
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  {isLogin ? "Sign up free" : "Log in"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Signup;

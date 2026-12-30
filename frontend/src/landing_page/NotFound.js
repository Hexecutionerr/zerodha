import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="section-pad grid-bg text-center" style={{ minHeight: "60vh", display: "flex", alignItems: "center" }}>
      <div className="container">
        <div className="mono text-gradient" style={{ fontSize: "5rem", fontWeight: 700, lineHeight: 1 }}>404</div>
        <h1 className="mt-3 mb-2">Page not found</h1>
        <p className="section-subtitle mx-auto mb-4">
          The route you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className="btn-z-primary">
          Back to Home <i className="fa-solid fa-arrow-right ms-1" />
        </Link>
      </div>
    </section>
  );
}

export default NotFound;

import React, { useEffect, useMemo, useState, useContext } from "react";
import GeneralContext from "./GeneralContext";
import { watchlist as initialWatchlist } from "../data/data";

function makeSpark(seedPrice, isDown) {
  const pts = [];
  let v = seedPrice * (isDown ? 1.008 : 0.992);
  for (let i = 0; i < 8; i++) {
    const step = (Math.random() - (isDown ? 0.58 : 0.42)) * seedPrice * 0.004;
    v = i === 7 ? seedPrice : v + step;
    pts.push(v);
  }
  return pts;
}

const MiniSpark = ({ values, positive }) => {
  const w = 48;
  const h = 18;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const d = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - 2 - ((v - min) / span) * (h - 4);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <path
        d={d}
        fill="none"
        stroke={positive ? "#34d399" : "#f87171"}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.82"
      />
    </svg>
  );
};

const WatchList = () => {
  const [stocks, setStocks] = useState(
    initialWatchlist.map((s) => {
      const pctNum = parseFloat(String(s.percent).replace("%", "")) || 0;
      return {
        ...s,
        pctNum,
        history: makeSpark(s.price, s.isDown),
      };
    })
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    const id = setInterval(() => {
      setStocks((prev) =>
        prev.map((s) => {
          const drift = (Math.random() - 0.49) * 0.0018;
          const nextPrice = Math.max(10, Number((s.price * (1 + drift)).toFixed(2)));
          const nextPct = Number((s.pctNum + drift * 100).toFixed(2));
          return {
            ...s,
            price: nextPrice,
            pctNum: nextPct,
            percent: `${nextPct >= 0 ? "+" : ""}${nextPct.toFixed(2)}%`,
            isDown: nextPct < 0,
            history: [...s.history.slice(-7), nextPrice],
          };
        })
      );
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return stocks;
    return stocks.filter((s) => s.name.toLowerCase().includes(q));
  }, [stocks, query]);

  const upCount = stocks.filter((s) => !s.isDown).length;
  const downCount = stocks.length - upCount;
  const upPct = stocks.length > 0 ? (upCount / stocks.length) * 100 : 50;

  return (
    <aside className="watchlist-container">
      <div className="search-box">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search symbols..."
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="search-count">{filtered.length}/50</span>
      </div>

      <div className="watchlist-head">
        <span>Instrument</span>
        <span>LTP</span>
      </div>

      <div className="watchlist-scroll">
        <ul className="wl-list">
          {filtered.map((stock) => (
            <WatchListItem stock={stock} key={stock.name} />
          ))}
        </ul>
        {filtered.length === 0 && (
          <div style={{ padding: 24, textAlign: "center", color: "var(--text-muted)", fontSize: "0.82rem" }}>
            No symbols match &ldquo;{query}&rdquo;
          </div>
        )}
      </div>

      {/* Quiet luxury Market Breadth footer (replaces rainbow doughnut) */}
      <div className="wl-footer">
        <div className="wl-breadth-top">
          <span>MARKET BREADTH</span>
          <span>
            <span className="up">{upCount}</span> / <span className="down">{downCount}</span>
          </span>
        </div>
        <div className="wl-breadth-bar">
          <div className="wl-breadth-up" style={{ width: `${upPct}%` }} />
          <div className="wl-breadth-down" style={{ width: `${100 - upPct}%` }} />
        </div>
        <div className="wl-status-row">
          <span>NSE · BSE</span>
          <span className="wl-live-tag">
            <span className="live-dot" />
            LIVE
          </span>
        </div>
      </div>
    </aside>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [hovered, setHovered] = useState(false);
  const { openBuyWindow } = useContext(GeneralContext);

  return (
    <li
      className="wl-row"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="wl-left">
        <span className="wl-sym">{stock.name}</span>
        <span className="wl-exch">NSE</span>
      </div>

      <div className="wl-mid">
        <MiniSpark values={stock.history} positive={!stock.isDown} />
      </div>

      <div className="wl-right">
        <span className="wl-price">{stock.price.toFixed(2)}</span>
        <span className={`wl-pct ${stock.isDown ? "down" : "up"}`}>{stock.percent}</span>
      </div>

      {hovered && (
        <div className="wl-actions">
          <button
            type="button"
            className="action-btn buy"
            onClick={() => openBuyWindow(stock.name, "BUY", stock.price)}
          >
            Buy
          </button>
          <button
            type="button"
            className="action-btn sell"
            onClick={() => openBuyWindow(stock.name, "SELL", stock.price)}
          >
            Sell
          </button>
        </div>
      )}
    </li>
  );
};

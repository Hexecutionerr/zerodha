<div align="center">

<img src="docs/banners/hero-banner.jpg" alt="Zerodha Full-Stack Trading Platform Hero Banner" width="100%" />

<br />
<br />

# **ZERODHA · KITE PRO**

### *An obsidian-dark, full-stack trading ecosystem engineered for speed, clarity, and real-time precision.*

<br />

<p align="center">
  <img src="https://img.shields.io/badge/React-18%20%7C%2019-0a0a0d?style=for-the-badge&logo=react&logoColor=6ea8fe" alt="React" />
  <img src="https://img.shields.io/badge/Express-5.x-0a0a0d?style=for-the-badge&logo=express&logoColor=f2f3f5" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose%209-0a0a0d?style=for-the-badge&logo=mongodb&logoColor=34d399" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Chart.js-4.x-0a0a0d?style=for-the-badge&logo=chartdotjs&logoColor=34d399" alt="Chart.js" />
  <img src="https://img.shields.io/badge/UI-Obsidian%20Dark%202026-13141a?style=for-the-badge" alt="UI" />
  <img src="https://img.shields.io/badge/License-ISC-0a0a0d?style=for-the-badge" alt="License" />
</p>

<p align="center">
  <a href="#-the-ecosystem">Ecosystem</a> ·
  <a href="#-consumer-portal">Portal</a> ·
  <a href="#-kite-pro-terminal">Terminal</a> ·
  <a href="#-architecture">Architecture</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-api-reference">API</a>
</p>

</div>

---

## ⚡ Why This Build Stands Out

| Layer | Port | Stack | Experience |
| :--- | :---: | :--- | :--- |
| **Consumer Portal** | `:3000` | React 19 · Router v7 | Live ticker tape, Mini Kite Hero Terminal, interactive Brokerage & Net P&L Calculator, split-screen dark auth |
| **Kite Pro Terminal** | `:3001` | React 18 · Chart.js · MUI | Quiet-luxury graphite shell, inline SVG sparklines, Market Breadth bar, CNC/MIS order modal, HDR `/apps` |
| **REST API Engine** | `:3002` | Express 5 · Mongoose 9 · Passport | Dual-mode MongoDB (Atlas + local fallback), auth routing, orders, holdings & positions endpoints |

---

## 🌐 The Ecosystem

<table>
  <tr>
    <td width="50%" align="center">
      <img src="dashboard/public/images/app-console.jpg" alt="Console Analytics" width="100%" />
      <br />
      <strong>Console</strong> — <sub>Portfolio heatmaps, P&L insights & tax-ready reports</sub>
    </td>
    <td width="50%" align="center">
      <img src="dashboard/public/images/app-coin.jpg" alt="Coin Direct Mutual Funds" width="100%" />
      <br />
      <strong>Coin</strong> — <sub>Commission-free direct mutual funds delivered to Demat</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="dashboard/public/images/app-kiteconnect.jpg" alt="Kite Connect API" width="100%" />
      <br />
      <strong>Kite Connect</strong> — <sub>REST & WebSocket APIs for algorithmic trading systems</sub>
    </td>
    <td width="50%" align="center">
      <img src="dashboard/public/images/app-varsity.jpg" alt="Varsity Education" width="100%" />
      <br />
      <strong>Varsity</strong> — <sub>Structured market education from first principles to F&O</sub>
    </td>
  </tr>
</table>

---

## 🖥️ Consumer Portal (`localhost:3000`)

> Redesigned from the ground up with **Space Grotesk**, **Inter**, and **JetBrains Mono** (`tabular-nums`).

- **Live Market Ticker Tape** — Continuous real-time stream pinned beneath the glassmorphic sticky navbar (`NIFTY 50`, `SENSEX`, `BANKNIFTY`, `RELIANCE`, `TCS`, `HDFCBANK`, `INFY`, `TATAMOTORS`, `ICICIBANK`, `ZOMATO`).
- **Interactive Mini Kite Hero Terminal** — Switch symbols right inside the hero, track live animated SVG area sparklines, toggle `BUY` / `SELL`, adjust MIS 5x quantity, view estimated margin, and execute simulated orders.
- **Live Brokerage & Net P&L Calculator** — Shared interactive estimator across `/` and `/pricing` covering **Equity Delivery**, **Intraday**, **F&O Futures**, and **F&O Options** with brokerage, STT, exchange fees, SEBI turnover, GST, stamp duty, breakeven, and Net P&L.
- **Cohesive Multi-Page Experience** — Tabbed product showcase (`/product`), developer API snippet preview, milestone timeline (`/about`), live-filtering help search (`/support`), and split-screen dark auth (`/signup`) connected to `:3002`.

---

<div align="center">
  <img src="docs/banners/analytics-banner.jpg" alt="Kite Pro Analytics & Terminal Banner" width="100%" />
</div>

<br />

## 📈 Kite Pro Terminal (`localhost:3001`)

> A calm, quiet-luxury obsidian-graphite trading interface — zero visual clutter, zero rainbow distractions.

- **Unified Minimal Topbar** — Monochrome **KITE** mark, inline live `NIFTY 50` & `SENSEX` ticks, sleek route pills (`Overview`, `Orders`, `Holdings`, `Positions`, `Funds`, `Apps`), and user profile menu synced via `localStorage`.
- **Calm Watchlist Rail** — Alabaster ticker names, subtle `NSE` tags, inline SVG sparklines, muted emerald/rose percentage changes, real-time search filtering, hover **Buy / Sell** triggers, and a refined **Market Breadth** bar (`up / down`).
- **Fixed Buy / Sell Execution Modal** — Shared `GeneralContext` supporting **BUY** & **SELL**, **CNC** / **MIS 5x** product toggle, live margin math, backend routing (`POST /newOrder`), and session order history.
- **Dynamic Portfolio Analytics** — Real-time computed Holdings totals, SVG equity growth curve, capital utilization bar, and dark-themed **Chart.js** Invested vs Current Value bar chart (with graceful local fallback if MongoDB is offline).
- **Interactive Funds & Margin** — Mock UPI **Add Funds** and **Withdraw** controls updating available equity margin live.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Client["Client Applications"]
        F["Consumer Portal (:3000)<br/>React 19 · Router v7"]
        D["Kite Pro Terminal (:3001)<br/>React 18 · Chart.js · MUI"]
    end

    subgraph API["REST API (:3002)"]
        B["Express 5 · Passport · Mongoose 9"]
    end

    subgraph DB["Persistence Layer"]
        A[("MongoDB Atlas Cloud")]
        L[("Local MongoDB Fallback")]
    end

    F -- "POST /signup · /login" --> B
    D -- "GET /allHoldings · /allPositions<br/>POST /newOrder" --> B
    B --> A
    B -. "auto fallback" .-> L
```

---

## ⚡ Quick Start

```bash
# 1. Clone repository
git clone https://github.com/Hexecutionerr/zerodha.git
cd zerodha

# 2. Backend API (port 3002)
cd backend && npm install
# Copy .env.example -> .env and set MONGO_URL & PORT=3002
npm start

# 3. Kite Pro Terminal (port 3001) — new terminal
cd dashboard && npm install && npm start

# 4. Consumer Portal (port 3000) — new terminal
cd frontend && npm install && npm start
```

> **Note:** Both the dashboard and frontend include graceful fallback data, so the full UI works smoothly even when MongoDB isn't running locally.

---

## 📡 API Reference

Base URL: `http://localhost:3002`

| Method | Endpoint | Description | Payload |
| :--- | :--- | :--- | :--- |
| `GET` | `/allHoldings` | Fetch all equity holdings | — |
| `GET` | `/allPositions` | Fetch open intraday / CNC positions | — |
| `POST` | `/newOrder` | Place a Buy or Sell order | `{ name, qty, price, mode }` |
| `POST` | `/signup` | Register a new user account | `{ name, email, password }` |
| `POST` | `/login` | Authenticate an existing user | `{ email, password }` |

<details>
<summary><b>Sample Order Payload & Response</b></summary>

```json
// POST /newOrder
{
  "name": "INFY",
  "qty": 5,
  "price": 1555.45,
  "mode": "BUY"
}
```

```json
// 201 Created
{
  "message": "Order placed successfully",
  "order": {
    "name": "INFY",
    "qty": 5,
    "price": 1555.45,
    "mode": "BUY"
  }
}
```

</details>

<details>
<summary><b>Project Structure</b></summary>

```text
zerodha/
├── docs/banners/                  # Custom HDR README banners
├── frontend/                      # Consumer Portal (:3000)
│   └── src/
│       ├── data/marketData.js     # Simulated live ticker engine
│       ├── components/
│       │   └── BrokerageCalculator.js
│       └── landing_page/          # Navbar, Footer, Home, About, Products, Pricing, Signup, Support
├── dashboard/                     # Kite Pro Terminal (:3001)
│   ├── public/images/             # Crisp 16:9 HDR renders (Console, Coin, Kite Connect, Varsity)
│   └── src/components/            # TopBar, WatchList, Summary, Holdings, Orders, Positions, Funds, Apps
└── backend/                       # Express 5 REST API (:3002)
    ├── index.js                   # Routes & dual-mode DB setup
    ├── model/                     # Mongoose models
    └── schemas/                   # Mongoose schemas
```

</details>

---

## 🗺️ Roadmap

- [x] Obsidian-Dark 2026 UI overhaul across both Portal (`:3000`) and Terminal (`:3001`)
- [x] Interactive Brokerage & Net P&L Calculator with full statutory breakdown
- [x] Live ticker strip, inline watchlist sparklines & Market Breadth bar
- [x] Fixed `BUY`/`SELL` order modal with CNC / MIS 5x margin math
- [x] Custom 16:9 HDR visuals across `/apps` and README banners
- [x] BOM-free, clean formatting across all 59 source files
- [ ] Live WebSocket market feed adapter (`Socket.io`)
- [ ] Embedded TradingView candlestick charts
- [ ] Razorpay / real UPI webhook integration
- [ ] Full order lifecycle (`PENDING` → `EXECUTED` / `CANCELLED`)

---

<div align="center">

### Crafted by **Hasnain Khan**

[![GitHub](https://img.shields.io/badge/GitHub-@Hexecutionerr-0a0a0d?style=for-the-badge&logo=github&logoColor=f2f3f5)](https://github.com/Hexecutionerr)
[![Repo](https://img.shields.io/badge/Repository-zerodha-13141a?style=for-the-badge&logo=git&logoColor=34d399)](https://github.com/Hexecutionerr/zerodha)

<br />
<sub>ISC Licensed · If this project inspired you, drop a ⭐ on GitHub.</sub>

</div>

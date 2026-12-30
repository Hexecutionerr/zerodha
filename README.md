<div align="center">

  <img src="frontend/public/media/images/logo.svg" alt="Zerodha Logo" width="220" />

  # Zerodha Full-Stack Trading Platform & Kite Pro Terminal

  **A sleek, 2026 obsidian-dark full-stack trading ecosystem — featuring a high-conversion marketing portal, live brokerage calculator, interactive Mini Kite hero terminal, and the Kite Pro trading dashboard.**

  <p align="center">
    <a href="#-highlights">Highlights</a> •
    <a href="#-architecture">Architecture</a> •
    <a href="#-project-structure">Structure</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-api-reference">API</a> •
    <a href="#-roadmap">Roadmap</a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-18%20%7C%2019-111318?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Express.js-5.x-111318?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-111318?style=for-the-badge&logo=mongodb&logoColor=47A248" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Chart.js-4.x-111318?style=for-the-badge&logo=chartdotjs&logoColor=34D399" alt="Chart.js" />
    <img src="https://img.shields.io/badge/Design-Obsidian%20Dark%202026-0a0a0d?style=for-the-badge" alt="Obsidian Dark UI" />
    <img src="https://img.shields.io/badge/License-ISC-387ed1?style=for-the-badge" alt="License" />
  </p>

</div>

---

## ✨ Highlights

### 1. Consumer Portal & Marketing Site (`localhost:3000`)
- **Obsidian-Dark Fintech Aesthetic** — Custom design system built with **Space Grotesk**, **Inter**, and **JetBrains Mono** (`tabular-nums`), hairline glass borders, and responsive mobile navigation.
- **Live Scrolling Market Ticker Tape** — Pinned beneath the sticky glass navbar, streaming simulated real-time ticks for `NIFTY 50`, `SENSEX`, `BANKNIFTY`, `RELIANCE`, `TCS`, `HDFCBANK`, `INFY`, `TATAMOTORS`, `ICICIBANK`, and `ZOMATO`.
- **Interactive Mini Kite Hero Terminal** — Switch symbols right inside the hero, track an animated SVG area sparkline chart, toggle `BUY`/`SELL`, adjust MIS 5x quantity, preview estimated margin, and trigger simulated order confirmations.
- **Live Brokerage & Net P&L Calculator** — Reusable calculator across `/` and `/pricing` supporting **Equity Delivery**, **Intraday**, **F&O Futures**, and **F&O Options** with instant brokerage, STT, exchange fees, SEBI turnover, GST, stamp duty, breakeven, and Net P&L.
- **Interactive Ecosystem Tabs** — Switch smoothly between **Kite**, **Console**, **Coin**, and **Kite Connect API** previews.
- **Upgraded Subpages** — Split-screen dark auth portal (`/signup` wired to `:3002`), developer code snippet showcase (`/product`), milestone timeline (`/about`), live-filtering help search (`/support`), and themed `404` page.

### 2. Kite Pro Trading Terminal (`localhost:3001`)
- **Quiet-Luxury Graphite Shell** — Unified single-row topbar with monochrome **KITE** lockup, inline live `NIFTY 50` / `SENSEX` indices, clean route pills (`Overview`, `Orders`, `Holdings`, `Positions`, `Funds`, `Apps`), and user dropdown synced with `localStorage`.
- **Refined Watchlist Sidebar** — Calm alabaster instrument names, subtle `NSE` tags, inline SVG micro-sparklines, muted emerald/rose percentage badges, working real-time search filter, hover **Buy / Sell** quick actions, and a minimal **Market Breadth** footer bar (`up / down`).
- **Fixed Buy/Sell Order Modal** — Properly wired `useContext(GeneralContext)` supporting both **BUY** and **SELL**, **CNC** / **MIS 5x** toggle, live margin computation, backend dispatch to `POST /newOrder`, and session order persistence.
- **Portfolio Overview & Holdings** — Live KPI summary cards, SVG equity growth curve, capital utilization bar, dynamically computed Holdings totals (with graceful fallback to local data if MongoDB is offline), and dark-styled **Chart.js** comparison bar chart.
- **Interactive Funds & Margin** — Mock UPI **Add Funds** / **Withdraw** actions updating available equity margin live in state.
- **Clean HDR `/apps` Showcase** — Spacious 2×2 visual grid featuring custom high-resolution 16:9 dark studio renders for **Console**, **Coin**, **Kite Connect**, and **Varsity**, plus a minimal **Partner Integrations** strip (`Sensibull`, `Streak`, `Smallcase`, `Ditto`).

### 3. Backend REST API (`localhost:3002`)
- **Express 5 + Mongoose 9** REST layer serving holdings, positions, order routing, and authentication.
- **Resilient Dual-Mode MongoDB** — Connects to **MongoDB Atlas Cloud** first and gracefully falls back to local MongoDB (`mongodb://127.0.0.1:27017/zerodha`).
- **Passport Local Auth** — Salted password hashing and credential verification via `passport-local-mongoose`.
- **Clean, BOM-Free Codebase** — All 59 source files across `frontend/src`, `dashboard/src`, and `backend` normalized with zero UTF-8 BOM warnings, consistent LF endings, and clean formatting.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    subgraph Client["Client Applications"]
        F["Frontend Portal (:3000)<br/>React 19 · Router v7 · Live Calc"]
        D["Kite Pro Dashboard (:3001)<br/>React 18 · Chart.js · MUI"]
    end

    subgraph API["Backend API (:3002)"]
        B["Express 5 · Passport · Mongoose 9"]
    end

    subgraph DB["Persistence"]
        A[("MongoDB Atlas Cloud")]
        L[("Local MongoDB Fallback")]
    end

    F -- "POST /signup · /login" --> B
    D -- "GET /allHoldings · /allPositions<br/>POST /newOrder" --> B
    B --> A
    B -. "offline fallback" .-> L
```

---

## 📂 Project Structure

```text
zerodha/
├── README.md                          # Up-to-date project documentation
├── .gitignore                         # Ignores node_modules, .env, build/
├── Notes.txt                          # Development notes
│
├── frontend/                          # Consumer Portal (:3000)
│   ├── public/
│   │   ├── index.html                 # Space Grotesk, Inter & JetBrains Mono
│   │   └── media/images/              # Logos, product assets, badges
│   └── src/
│       ├── index.js                   # Router entry
│       ├── index.css                  # Obsidian dark design system
│       ├── data/marketData.js         # Ticker & simulated live market engine
│       ├── components/
│       │   └── BrokerageCalculator.js # Reusable live fee & Net P&L estimator
│       └── landing_page/
│           ├── Navbar.js              # Sticky glass navbar + live ticker tape
│           ├── Footer.js              # Fully linked footer & SEBI disclosures
│           ├── OpenAccount.js         # Final CTA card
│           ├── NotFound.js            # Themed 404 route
│           ├── home/                  # Hero (Mini Terminal), Stats, Awards, Pricing, Education
│           ├── about/                 # Timeline & leadership spotlight
│           ├── products/              # Showcase & API code snippet
│           ├── pricing/               # Pricing cards, calculator & statutory table
│           ├── signup/                # Split-screen dark auth portal
│           └── support/               # Live-filtering support search & topics
│
├── dashboard/                         # Kite Pro Trading Terminal (:3001)
│   ├── public/
│   │   ├── index.html                 # Terminal fonts & metadata
│   │   └── images/                    # Crisp 16:9 HDR renders (Console, Coin, API, Varsity)
│   └── src/
│       ├── index.css                  # Graphite luxury terminal theme
│       ├── data/data.js               # Watchlist, holdings & positions fallback data
│       └── components/
│           ├── TopBar.js              # Unified header, live indices, nav & profile dropdown
│           ├── WatchList.js           # Calm watchlist, sparklines, Buy/Sell & breadth bar
│           ├── GeneralContext.js      # Shared BUY/SELL order modal state
│           ├── BuyActionWindow.js     # CNC/MIS order modal wired to POST /newOrder
│           ├── Summary.js             # KPI overview, SVG equity curve & top gainers
│           ├── Holdings.js            # Dynamic totals table + Chart.js bar graph
│           ├── Orders.js              # Live / session order book
│           ├── Positions.js           # Open positions & P&L badge
│           ├── Funds.js               # Interactive mock UPI Add / Withdraw panel
│           ├── Apps.js                # Clean 2×2 HDR app showcase + partner strip
│           ├── DoughnoutChart.js      # Reusable Chart.js doughnut wrapper
│           └── VerticalGraph.js       # Dark-themed Chart.js bar chart
│
└── backend/                           # REST API Server (:3002)
    ├── .env.example                   # Environment template
    ├── index.js                       # Express routes & dual-mode DB setup
    ├── model/                         # Holdings, Orders, Positions & Users models
    └── schemas/                       # Mongoose schemas
```

---

## ⚡ Quick Start

### Prerequisites
- **Node.js** `v18+`
- **npm**
- **MongoDB** (Local Community Server or [MongoDB Atlas](https://www.mongodb.com/atlas) — dashboard also gracefully displays fallback data when offline)

### 1. Clone the repository
```bash
git clone https://github.com/Hexecutionerr/zerodha.git
cd zerodha
```

### 2. Start Backend API (`:3002`)
```bash
cd backend
npm install
```
Create `backend/.env` from `backend/.env.example`:
```env
PORT=3002
MONGO_URL=mongodb://127.0.0.1:27017/zerodha
# Or MongoDB Atlas:
# MONGO_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/zerodha?retryWrites=true&w=majority
```
```bash
npm start
```

### 3. Start Kite Pro Dashboard (`:3001`)
```bash
cd dashboard
npm install
npm start
```

### 4. Start Marketing Portal (`:3000`)
```bash
cd frontend
npm install
npm start
```

---

## 📡 API Reference

Base URL: `http://localhost:3002`

| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| `GET` | `/allHoldings` | Retrieve current equity holdings | — |
| `GET` | `/allPositions` | Retrieve open positions | — |
| `POST` | `/newOrder` | Place a Buy or Sell order | `{ name, qty, price, mode }` |
| `POST` | `/signup` | Register a new user account | `{ name, email, password }` |
| `POST` | `/login` | Authenticate an existing user | `{ email, password }` |

```json
// Example POST /newOrder
{
  "name": "INFY",
  "qty": 5,
  "price": 1555.45,
  "mode": "BUY"
}
```

---

## 🗺️ Roadmap

- [x] **Obsidian-Dark 2026 Redesign** across both Frontend (`:3000`) and Kite Pro Dashboard (`:3001`)
- [x] **Interactive Brokerage & Net P&L Calculator** with all statutory charges
- [x] **Live Simulated Ticker Strip, Mini Sparklines & Market Breadth Bar**
- [x] **Working Buy / Sell Execution Modal** with CNC / MIS 5x margin math
- [x] **Crisp HDR 16:9 Product Visuals** on `/apps`
- [x] **BOM-Free, Cleanly Formatted Codebase** (0 formatting issues across 59 files)
- [ ] **WebSocket Live Market Feed** (`Socket.io` / exchange API adapter)
- [ ] **TradingView Candlestick Integration** inside Kite Pro
- [ ] **Real Payment Gateway** (Razorpay / UPI webhook simulation)
- [ ] **Order Book Lifecycle** (`PENDING` → `EXECUTED` / `CANCELLED`)

---

## Author

**Hasnain Khan** — [@Hexecutionerr](https://github.com/Hexecutionerr)  
Repository: [github.com/Hexecutionerr/zerodha](https://github.com/Hexecutionerr/zerodha)

<div align="center">
  <sub>Licensed under ISC · If this helped you, drop a ⭐ on the repo!</sub>
</div>

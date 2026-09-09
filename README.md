<div align="center">

  <img src="frontend/public/media/images/logo.svg" alt="Zerodha Logo" width="220" />

  # 📈 Zerodha Full-Stack Trading Platform Clone

  **A comprehensive, production-grade replica of India's premier discount stock broker — Zerodha.**  
  *Built with the modern MERN Stack (MongoDB, Express.js, React, Node.js), Chart.js data visualization, and Kite Web trading interface.*

  <p align="center">
    <a href="#-key-features">Key Features</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-tech-stack">Tech Stack</a> •
    <a href="#-project-structure">Project Structure</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-api-documentation">API Docs</a> •
    <a href="#-contributing">Contributing</a>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/React-18%2F19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express.js-5.x-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Chart.js-Data_Viz-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js" />
    <img src="https://img.shields.io/badge/License-ISC-blue?style=for-the-badge" alt="License" />
  </p>

</div>

---

## 📌 Project Overview

This project is an end-to-end full-stack simulation of **Zerodha's trading ecosystem**, encompassing both the **public consumer-facing platform** and the sophisticated **Kite Web trading dashboard**. 

Designed with modern full-stack web architecture, it separates concerns cleanly across three decoupled applications:
1. **Frontend Marketing Portal** (`:3000`) — High-conversion landing pages, product ecosystem showcases, transparent pricing calculators, and support hub.
2. **Kite Trading Dashboard** (`:3001`) — Real-time market watchlist, stock analytics, order execution modal with real-time margin requirements, portfolio holdings with live P&L, and interactive asset-allocation charts.
3. **Backend REST API** (`:3002`) — Robust Express.js backend with Mongoose ODM, resilient dual-mode database connection (Cloud Atlas + Local Fallback), Passport authentication, and transactional order routing.

---

## 🚀 Key Features

### 📊 1. Kite Trading Dashboard
* **Dynamic Watchlist**: Live-updating market watchlist featuring prominent equities (INFY, TCS, RELIANCE, HDFCBANK, etc.) with real-time LTP, percentage change, and directional color-coding (profit/loss).
* **Interactive Buy/Sell Execution Window**:
  * Seamless modal overlay triggering instant buy/sell orders.
  * Real-time margin requirement calculations based on entered quantity and limit price.
  * Direct order dispatch to the backend REST API with instant UI feedback.
* **Portfolio Holdings Management**:
  * Detailed breakdown of active stock holdings: Instrument, Qty, Avg. Cost, LTP, Current Value, P&L, Net Chg, and Day Chg.
  * Live aggregate portfolio analytics: Total Investment, Current Valuation, Overall P&L percentage.
* **Positions Tracker**: Real-time intraday (MIS) and long-term (CNC) position tracking with profit/loss metrics.
* **Rich Data Visualization**:
  * **Asset Allocation Doughnut Chart**: Visual portfolio diversification breakdown.
  * **Stock Distribution Vertical Bar Chart**: Visual comparison of stock holdings and values using `Chart.js` & `react-chartjs-2`.
* **Funds & Margin Dashboard**:
  * Instant mock UPI transfer integration for equity and commodity segments.
  * Clear overview of available cash, used margin, opening balance, and collateral margins.

### 🌐 2. Marketing & Consumer Portal
* **High-Fidelity UI/UX**: Pixel-perfect layout inspired by Zerodha's clean, minimalist design language with Bootstrap and custom CSS.
* **Product Ecosystem**: Dedicated landing pages showcasing Zerodha's proprietary technology stack:
  * **Kite** — Ultra-fast flagship trading platform.
  * **Console** — Central reporting and analytics dashboard.
  * **Coin** — Zero-commission direct mutual funds.
  * **Kite Connect API** — Algorithmic trading APIs for developers.
  * **Varsity** — In-depth financial market education.
* **Transparent Pricing Engine**: Breakdown of ₹0 equity delivery, flat ₹20 or 0.03% intraday trades, and brokerage calculations.
* **Support Ticket Portal**: Structured help center categories for account opening, trading, orders, and bank transfers.
* **User Authentication Flow**: Signup and login pages integrated with the backend user service.

### ⚡ 3. Backend & Data Layer
* **Resilient Dual-Mode Database Connection**:
  * Automatically attempts connection to **MongoDB Atlas Cloud**.
  * Gracefully falls back to **Local MongoDB** (`mongodb://127.0.0.1:27017/zerodha`) if offline or during network timeouts.
  * Public DNS resolution layer (`8.8.8.8`) configured to resolve SRV record lookup issues on Windows and restrictive ISP networks.
* **Modular Mongoose Data Models**: Typed schemas for Orders, Holdings, Positions, and Users.
* **Secure Authentication Engine**: Powered by `passport` and `passport-local-mongoose` for salted password hashing and credential verification.

---

## 🏗️ System Architecture

```mermaid
graph TD
    subgraph Client Layer
        A[Frontend Portal - Port 3000<br/>React 19 / Bootstrap] 
        B[Kite Dashboard - Port 3001<br/>React 18 / Material UI / Chart.js]
    end

    subgraph API & Services Layer
        C[Backend Express REST API - Port 3002<br/>Node.js / Express 5 / Passport]
    end

    subgraph Data Persistence Layer
        D[(MongoDB Atlas Cloud)]
        E[(Local MongoDB Fallback)]
    end

    A -- REST API Calls --> C
    B -- Watchlist / Orders / Holdings / Funds --> C
    C -- Primary Connection --> D
    C -. Fallback on Disconnect .-> E
```

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Portal** | React 19, React Router DOM v7, Bootstrap 5, FontAwesome, Axios |
| **Trading Dashboard** | React 18, React Router DOM v6, Material-UI (MUI), Chart.js, React-Chartjs-2 |
| **Backend API** | Node.js, Express.js 5, Body-Parser, CORS, Dotenv |
| **Database & ORM** | MongoDB, Mongoose 9 |
| **Authentication** | Passport.js, Passport-Local, Passport-Local-Mongoose |
| **Dev Tools** | Nodemon, Git, Postman, VS Code |

---

## 📂 Project Structure

```bash
ZERODHA/
├── .gitignore                     # Root gitignore for OS, node_modules, and env files
├── README.md                      # Comprehensive project documentation
├── Notes.txt                      # Project learning notes and development references
│
├── backend/                       # REST API Server
│   ├── .env.example               # Environment variables template
│   ├── index.js                   # Express app, routes, database fallback logic
│   ├── package.json               # Backend dependencies and scripts
│   ├── model/                     # Mongoose Models
│   │   ├── HoldingsModel.js
│   │   ├── OrdersModel.js
│   │   ├── PositionsModel.js
│   │   └── UsersModel.js
│   └── schemas/                   # Mongoose Schemas
│       ├── HoldingsSchema.js
│       ├── OrdersSchema.js
│       ├── PositionsSchema.js
│       └── UsersSchema.js
│
├── dashboard/                     # Kite Web Trading Interface
│   ├── package.json               # Dashboard dependencies (MUI, Chart.js)
│   ├── public/                    # Assets and HTML template
│   └── src/
│       ├── index.js               # Entry point
│       ├── index.css              # Kite dashboard custom styling
│       ├── data/                  # Static stock & market mock data
│       └── components/
│           ├── Apps.js            # External ecosystem apps
│           ├── BuyActionWindow.js # Buy/Sell order execution modal
│           ├── Dashboard.js       # Main routing and layout
│           ├── DoughnoutChart.js  # Asset allocation pie chart
│           ├── Funds.js           # Funds and margin breakdown
│           ├── GeneralContext.js  # Global context for order window state
│           ├── Holdings.js        # Holdings table with P&L calculation
│           ├── Home.js            # Top bar and dashboard wrapper
│           ├── Menu.js            # Sidebar navigation menu
│           ├── Orders.js          # Placed orders history
│           ├── Positions.js       # Intraday / Derivatives positions
│           ├── Summary.js         # Account overview & balance summary
│           ├── TopBar.js          # Indices header (NIFTY 50, SENSEX)
│           ├── VerticalGraph.js   # Stock holding bar chart
│           └── WatchList.js       # Dynamic market watchlist
│
└── frontend/                      # Consumer Landing Portal
    ├── package.json               # Landing portal dependencies
    ├── public/
    │   └── media/images/          # Product assets, logos, and badges
    └── src/
        ├── index.js               # Routing and navigation entry
        ├── index.css              # Global styles
        ├── test/                  # Automated component tests (Jest)
        └── landing_page/
            ├── Navbar.js          # Primary site header
            ├── Footer.js          # Comprehensive footer
            ├── NotFound.js        # 404 page
            ├── OpenAccount.js     # CTA section
            ├── home/              # Hero, Stats, Awards, Pricing, Education
            ├── about/             # Company history, Founder story, Team
            ├── products/          # Technology universe & app downloads
            ├── pricing/           # Pricing models & brokerage details
            ├── signup/            # User onboarding & registration
            └── support/           # Help ticket system & knowledgebase
```

---

## ⚡ Quick Start

### Prerequisites
Make sure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (`v18.0.0` or higher)
* [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
* [MongoDB](https://www.mongodb.com/) (Local Community Server or a free [MongoDB Atlas](https://www.mongodb.com/atlas) Cloud Cluster)

---

### 1. Clone the Repository
```bash
git clone https://github.com/Hexecutionerr/zerodha.git
cd zerodha
```

---

### 2. Configure Backend
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory (or copy from `.env.example`):
```env
PORT=3002
MONGO_URL=mongodb://127.0.0.1:27017/zerodha
# For MongoDB Atlas:
# MONGO_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/zerodha?retryWrites=true&w=majority
```

Start the backend server:
```bash
npm start
```
> Server will launch on **http://localhost:3002** with auto-reload via `nodemon`.

---

### 3. Launch Kite Trading Dashboard
Open a new terminal window:
```bash
cd dashboard
npm install
npm start
```
> Dashboard will launch on **http://localhost:3001** (or prompt to run on port 3001 if port 3000 is occupied).

---

### 4. Launch Marketing Portal
Open a third terminal window:
```bash
cd frontend
npm install
npm start
```
> Marketing portal will open automatically at **http://localhost:3000**.

---

## 📡 API Documentation

Base URL: `http://localhost:3002`

| Method | Endpoint | Description | Request Body | Response |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/allHoldings` | Retrieve all current stock holdings | None | `Array<Holding>` |
| `GET` | `/allPositions` | Retrieve all open intraday/derivatives positions | None | `Array<Position>` |
| `POST` | `/newOrder` | Submit a new Buy/Sell order | JSON object (name, qty, price, mode) | `{ message: string, order: Object }` |
| `POST` | `/signup` | Register a new trader account | `{ email, name, password }` | `{ message: string, user: Object }` |
| `POST` | `/login` | Authenticate an existing user | `{ email, password }` | `{ message: string, user: Object }` |

### Sample Order Payload (`POST /newOrder`)
```json
{
  "name": "INFY",
  "qty": 5,
  "price": 1555.45,
  "mode": "BUY"
}
```

### Sample Response (`201 Created`)
```json
{
  "message": "Order placed successfully",
  "order": {
    "_id": "66d98c21a4f10283c71289ab",
    "name": "INFY",
    "qty": 5,
    "price": 1555.45,
    "mode": "BUY",
    "__v": 0
  }
}
```

---

## 🗄️ Database Schemas

### `Holdings` Schema
```javascript
{
  name: String,      // Stock ticker symbol (e.g., "INFY", "TCS")
  qty: Number,       // Quantity held
  avg: Number,       // Average purchase price
  price: Number,     // Current Last Traded Price (LTP)
  net: String,       // Net percentage change
  day: String        // Single day price change
}
```

### `Orders` Schema
```javascript
{
  name: String,      // Stock symbol
  qty: Number,       // Quantity purchased/sold
  price: Number,     // Execution / Limit price
  mode: String       // "BUY" or "SELL"
}
```

### `Positions` Schema
```javascript
{
  product: String,   // "CNC" (Cash & Carry) or "MIS" (Intraday)
  name: String,      // Stock symbol
  qty: Number,       // Open quantity
  avg: Number,       // Average entry price
  price: Number,     // Current LTP
  net: String,       // Net change
  day: String,       // Day change
  isLoss: Boolean    // Profit or Loss flag
}
```

---

## 🗺️ Roadmap & Future Enhancements

- [ ] **WebSockets (Socket.io)**: Real-time tick-by-tick market price updates on the Watchlist.
- [ ] **TradingView Integration**: Embed full interactive candlestick technical charting library.
- [ ] **Payment Gateway**: Integrate Razorpay/Cashfree for real-time wallet balance top-ups.
- [ ] **Sell Execution Modal**: Dedicated sell workflow with holdings deduction and TPIN authorization simulation.
- [ ] **Order Book Status Updates**: Transition orders from `PENDING` to `EXECUTED` / `CANCELLED`.
- [ ] **Dark Mode Toggle**: Sleek dark aesthetic for late-night charting and trading sessions.

---

## 🤝 Contributing

Contributions make the open-source community an inspiring place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📜 License

Distributed under the **ISC License**. See `package.json` for details.

---

## 👨‍💻 Author

**Hasnain Khan**  
* GitHub: [@Hexecutionerr](https://github.com/Hexecutionerr)
* Project Repo: [Hexecutionerr/zerodha](https://github.com/Hexecutionerr/zerodha)

<div align="center">
  <sub>Built with ❤️ by Hasnain Khan. If you found this project helpful, give it a ⭐ on GitHub!</sub>
</div>
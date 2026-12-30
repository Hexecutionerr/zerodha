export const INITIAL_TICKERS = [
  { symbol: "NIFTY 50", exchange: "NSE", price: 24852.45, change: 142.8, pct: 0.58, history: [24710, 24745, 24722, 24788, 24810, 24795, 24830, 24852] },
  { symbol: "SENSEX", exchange: "BSE", price: 81741.34, change: 468.2, pct: 0.58, history: [81280, 81360, 81410, 81390, 81520, 81610, 81690, 81741] },
  { symbol: "BANKNIFTY", exchange: "NSE", price: 52390.15, change: -184.4, pct: -0.35, history: [52580, 52540, 52610, 52490, 52420, 52460, 52410, 52390] },
  { symbol: "RELIANCE", exchange: "NSE", price: 2948.6, change: 34.2, pct: 1.17, history: [2910, 2918, 2925, 2920, 2932, 2939, 2944, 2948.6] },
  { symbol: "TCS", exchange: "NSE", price: 4182.3, change: 52.75, pct: 1.28, history: [4125, 4138, 4145, 4140, 4158, 4166, 4174, 4182.3] },
  { symbol: "HDFCBANK", exchange: "NSE", price: 1714.85, change: -12.4, pct: -0.72, history: [1728, 1726, 1729, 1722, 1719, 1721, 1717, 1714.85] },
  { symbol: "INFY", exchange: "NSE", price: 1896.4, change: 28.9, pct: 1.55, history: [1866, 1871, 1878, 1874, 1882, 1889, 1891, 1896.4] },
  { symbol: "TATAMOTORS", exchange: "NSE", price: 982.55, change: 19.3, pct: 2.0, history: [962, 965, 970, 968, 974, 977, 980, 982.55] },
  { symbol: "ICICIBANK", exchange: "NSE", price: 1294.2, change: 8.6, pct: 0.67, history: [1284, 1286, 1289, 1287, 1290, 1291, 1293, 1294.2] },
  { symbol: "ZOMATO", exchange: "NSE", price: 274.15, change: 9.85, pct: 3.73, history: [264, 265, 267, 266, 269, 271, 272.5, 274.15] },
];

export const TERMINAL_SYMBOLS = ["RELIANCE", "TCS", "INFY", "HDFCBANK", "TATAMOTORS", "NIFTY 50"];

export function formatINR(val, decimals = 2) {
  return Number(val || 0).toLocaleString("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function stepMarket(tickers) {
  return tickers.map((t) => {
    const volatility = t.price > 10000 ? 0.0007 : 0.0018;
    const drift = (Math.random() - 0.485) * volatility;
    const nextPrice = Math.max(10, Number((t.price * (1 + drift)).toFixed(2)));
    const delta = nextPrice - t.price;
    const nextChange = Number((t.change + delta).toFixed(2));
    const base = nextPrice - nextChange;
    const nextPct = Number(((nextChange / base) * 100).toFixed(2));
    const nextHistory = [...t.history.slice(-17), nextPrice];
    return { ...t, price: nextPrice, change: nextChange, pct: nextPct, history: nextHistory };
  });
}

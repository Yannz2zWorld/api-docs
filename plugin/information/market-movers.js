'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "TradingView Market Movers",
  category: "Information",
  path: "/api/information/market/movers",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Overview of Indonesian stock market (IDX) movers from TradingView, featuring technical analysis ratings, market capitalisation, and trading volumes.",
  parameters: [
    {name: "type",required: false,example: "market_cap",description: "Market movers category filter (market_cap, gainers, losers, volume. Default: market_cap)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/market/movers', 'GET', values, cdn);
  }
};

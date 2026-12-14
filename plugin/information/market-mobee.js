'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Mobee Cryptocurrency Market",
  category: "Information",
  path: "/api/information/market/mobee",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Real-time cryptocurrency market data from Mobee Indonesia, including token pricing, 24-hour summary metrics, full 5-level order book depth, and recent trade history.",
  parameters: [
    {name: "symbol",required: true,example: "1MBABYDOGE",description: "symbol"},
    {name: "currency",required: false,example: "IDR",description: "Trading pair quote currency ('IDR' or 'USDT', default: IDR)"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/market/mobee', 'GET', values, cdn);
  }
};

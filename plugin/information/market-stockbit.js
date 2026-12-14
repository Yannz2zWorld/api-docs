'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Stockbit Market",
  category: "Information",
  path: "/api/information/market/stockbit",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Indonesian stock market overview, fundamental valuation, company profile, and community stream discussions from Stockbit.",
  parameters: [
    {name: "ticker",required: true,example: "AADI",description: "ticker"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/market/stockbit', 'GET', values, cdn);
  }
};

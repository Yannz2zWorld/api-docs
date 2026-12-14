'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Netflix Available Countries",
  category: "Premium",
  path: "/api/premium/netflix/countries",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieve available Netflix countries with country names and account counts (Premium: 40/day, VIP: 80/day).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/premium/netflix/countries', 'GET', values, cdn);
  }
};

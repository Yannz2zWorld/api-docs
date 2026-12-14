'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Viu Premium Random Account",
  category: "Premium",
  path: "/api/premium/viu",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Get a random Viu Premium account (Premium: 40/day, VIP: 80/day).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyTheresav('/api/premium/viu', 'GET', values, cdn);
  }
};

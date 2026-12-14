'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Netflix Netcrack Link",
  category: "Premium",
  path: "/api/premium/netflix/link",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Generate Netflix device login links (Premium: 40/day, VIP: 80/day).",
  parameters: [
    {name: "country",required: false,description: "country"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/premium/netflix/link', 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Search Players",
  category: "Games",
  path: "/api/game/hok/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari pemain Honor of Kings berdasarkan nama",
  parameters: [{"name":"name","required":true,"example":"Kyzz"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/search", 'GET', values, cdn);
  }
};

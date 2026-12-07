'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "PUBG Mobile Stalker",
  category: "Stalker",
  path: "/api/stalker/pubg",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk detail akun PUBG Mobile (Username, Level, Rank, Clan) berdasarkan Character ID / User ID",
  parameters: [{"name":"id","required":true,"example":"5123456789"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/pubg", 'GET', values, cdn);
  }
};

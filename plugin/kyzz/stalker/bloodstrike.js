'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Blood Strike Stalker",
  category: "Stalker",
  path: "/api/stalker/bloodstrike",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Stalk detail akun Blood Strike (Username, Level, Rank, Squad) berdasarkan User ID",
  parameters: [{"name":"id","required":true,"example":"12345678"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/bloodstrike", 'GET', values, cdn);
  }
};

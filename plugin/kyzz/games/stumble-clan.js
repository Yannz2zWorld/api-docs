'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Stumble Guys Clan",
  category: "Games",
  path: "/api/game/stumble/clan",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari atau ambil detail clan Stumble Guys",
  parameters: [{"name":"id","required":true,"example":"12345"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/stumble/clan", 'GET', values, cdn);
  }
};

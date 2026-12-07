'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Stumble Guys Ranked",
  category: "Stalker",
  path: "/api/stalker/stumble/ranked",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Riwayat rank musim pemain Stumble Guys",
  parameters: [{"name":"id","required":true,"example":"945989868"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/stumble/ranked", 'GET', values, cdn);
  }
};

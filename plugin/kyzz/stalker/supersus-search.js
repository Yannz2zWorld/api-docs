'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Super Sus SEARCH",
  category: "Stalker",
  path: "/api/stalker/supersus/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari pemain Super Sus via Space ID",
  parameters: [{"name":"id","required":true,"example":"12345678"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/stalker/supersus/search", 'GET', values, cdn);
  }
};

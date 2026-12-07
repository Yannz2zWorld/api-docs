'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HappyMod Search",
  category: "Search",
  path: "/api/search/happymod",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari aplikasi dan game di HappyMod",
  parameters: [{"name":"query","required":true,"example":"minecraft"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/happymod", 'GET', values, cdn);
  }
};

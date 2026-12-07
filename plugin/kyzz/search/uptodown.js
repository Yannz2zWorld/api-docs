'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Uptodown Search",
  category: "Search",
  path: "/api/search/uptodown",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari aplikasi Android di Uptodown berdasarkan keyword",
  parameters: [{"name":"q","required":true,"example":"free fire"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/uptodown", 'GET', values, cdn);
  }
};

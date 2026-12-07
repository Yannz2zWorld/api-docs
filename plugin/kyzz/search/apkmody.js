'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "APKMody Search",
  category: "Search",
  path: "/api/search/apkmody",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari aplikasi dan game mod di APKMody",
  parameters: [{"name":"query","required":true,"example":"gta"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/apkmody", 'GET', values, cdn);
  }
};

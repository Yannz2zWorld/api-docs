'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Pinterest Search V2",
  category: "Search",
  path: "/api/search/pinterest-v2",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari pin Pinterest berdasarkan keyword. Field `image` di tiap hasil dipakai di /api/download/pinterest-v2",
  parameters: [{"name":"q","required":true,"example":"idle rossie"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/search/pinterest-v2", 'GET', values, cdn);
  }
};

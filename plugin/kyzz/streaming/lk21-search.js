'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Search",
  category: "Streaming",
  path: "/api/streaming/lk21/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari film atau series di LK21 berdasarkan keyword",
  parameters: [{"name":"query","required":true},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/search", 'GET', values, cdn);
  }
};

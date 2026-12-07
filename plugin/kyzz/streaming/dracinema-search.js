'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Dracinema Search",
  category: "Streaming",
  path: "/api/streaming/dracinema/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari drama dan film di Dracinema berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"aku ratu"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/dracinema/search", 'GET', values, cdn);
  }
};

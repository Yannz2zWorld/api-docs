'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Loklok Search",
  category: "Streaming",
  path: "/api/streaming/loklok/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari film, drama, atau anime di Loklok berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"Naruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/loklok/search", 'GET', values, cdn);
  }
};

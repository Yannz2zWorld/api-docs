'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "LK21 Browse",
  category: "Streaming",
  path: "/api/streaming/lk21/browse",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jelajahi film / series berdasarkan kategori path tertentu",
  parameters: [{"name":"path","required":false,"example":"/populer"},{"name":"page","required":false,"example":"1"},{"name":"type","required":false,"example":"movie"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/lk21/browse", 'GET', values, cdn);
  }
};

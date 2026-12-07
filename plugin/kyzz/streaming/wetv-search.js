'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "WeTV Search",
  category: "Streaming",
  path: "/api/streaming/wetv/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari drama, serial, film, anime, atau variety show di WeTV Indonesia",
  parameters: [{"name":"q","required":true,"example":"love"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/wetv/search", 'GET', values, cdn);
  }
};

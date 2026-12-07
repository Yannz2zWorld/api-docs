'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili Search",
  category: "Streaming",
  path: "/api/streaming/bilibili/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari video, anime, dan creator di Bilibili Intl",
  parameters: [{"name":"q","required":true,"example":"one piece"},{"name":"locale","required":false},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/search", 'GET', values, cdn);
  }
};

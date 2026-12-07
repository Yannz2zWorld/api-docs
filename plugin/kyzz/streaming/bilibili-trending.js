'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili trending",
  category: "Streaming",
  path: "/api/streaming/bilibili/trending",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Anime trending di Bilibili Intl",
  parameters: [{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/trending", 'GET', values, cdn);
  }
};

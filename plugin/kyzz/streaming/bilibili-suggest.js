'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili Suggest",
  category: "Streaming",
  path: "/api/streaming/bilibili/suggest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Saran kata kunci pencarian Bilibili",
  parameters: [{"name":"q","required":true,"example":"naruto"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/suggest", 'GET', values, cdn);
  }
};

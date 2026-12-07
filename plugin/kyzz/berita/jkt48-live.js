'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "JKT48 Live Streaming",
  category: "Berita",
  path: "/api/news/jkt48-live",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Pantau status siaran live streaming member JKT48 secara real-time di SHOWROOM dan IDN Live",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/news/jkt48-live", 'GET', values, cdn);
  }
};

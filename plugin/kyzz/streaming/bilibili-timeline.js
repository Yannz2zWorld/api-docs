'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili timeline",
  category: "Streaming",
  path: "/api/streaming/bilibili/timeline",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Jadwal rilis anime mingguan Bilibili",
  parameters: [{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/timeline", 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili video",
  category: "Streaming",
  path: "/api/streaming/bilibili/video",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Detail video Bilibili berdasarkan aid",
  parameters: [{"name":"aid","required":true,"example":"123456"},{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/video", 'GET', values, cdn);
  }
};

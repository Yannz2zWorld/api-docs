'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili playurl",
  category: "Streaming",
  path: "/api/streaming/bilibili/playurl",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "URL streaming video & audio DASH Bilibili",
  parameters: [{"name":"aid","required":true,"example":"123456"},{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/playurl", 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili Comments",
  category: "Streaming",
  path: "/api/streaming/bilibili/comments",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Komentar video Bilibili",
  parameters: [{"name":"aid","required":true,"example":"123456"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/comments", 'GET', values, cdn);
  }
};

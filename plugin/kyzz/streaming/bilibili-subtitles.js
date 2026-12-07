'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili subtitles",
  category: "Streaming",
  path: "/api/streaming/bilibili/subtitles",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar subtitle video Bilibili",
  parameters: [{"name":"aid","required":true,"example":"123456"},{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/subtitles", 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili season",
  category: "Streaming",
  path: "/api/streaming/bilibili/season",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Metadata season anime Bilibili",
  parameters: [{"name":"season_id","required":true,"example":"123456"},{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/season", 'GET', values, cdn);
  }
};

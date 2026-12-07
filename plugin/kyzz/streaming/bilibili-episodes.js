'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Bilibili episodes",
  category: "Streaming",
  path: "/api/streaming/bilibili/episodes",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Daftar episode season anime Bilibili",
  parameters: [{"name":"season_id","required":true,"example":"123456"},{"name":"locale","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/streaming/bilibili/episodes", 'GET', values, cdn);
  }
};

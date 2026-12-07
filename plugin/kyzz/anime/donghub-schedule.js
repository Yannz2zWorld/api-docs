'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Donghub Schedule",
  category: "Anime",
  path: "/api/anime/donghub/schedule",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Dapatkan jadwal rilis Donghua mingguan dari Donghub",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/anime/donghub/schedule", 'GET', values, cdn);
  }
};

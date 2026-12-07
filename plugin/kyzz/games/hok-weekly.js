'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Weekly Report",
  category: "Games",
  path: "/api/game/hok/weekly",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Laporan mingguan match, win rate, dan KDA pemain HOK",
  parameters: [{"name":"openid","required":true,"example":"123456"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/weekly", 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Season Honor",
  category: "Games",
  path: "/api/game/hok/honor",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Statistik season honor pemain HOK",
  parameters: [{"name":"openid","required":true,"example":"123456"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/honor", 'GET', values, cdn);
  }
};

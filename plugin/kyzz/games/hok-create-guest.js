'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Create Guest",
  category: "Games",
  path: "/api/game/hok/create-guest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat akun guest Honor of Kings Global",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/create-guest", 'GET', values, cdn);
  }
};

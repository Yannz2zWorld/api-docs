'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Gold and Glory Create Guest",
  category: "Games",
  path: "/api/game/gng/create-guest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat kredensial akun guest Gold and Glory",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/gng/create-guest", 'GET', values, cdn);
  }
};

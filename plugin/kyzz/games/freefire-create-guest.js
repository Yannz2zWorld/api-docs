'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Free Fire V2 Create Guest",
  category: "Games",
  path: "/api/game/freefire/create-guest",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Buat akun guest Garena Free Fire",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/freefire/create-guest", 'GET', values, cdn);
  }
};

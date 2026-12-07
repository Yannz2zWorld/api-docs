'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "HOK Player Detail",
  category: "Games",
  path: "/api/game/hok/player",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil profil pemain Honor of Kings berdasarkan openid",
  parameters: [{"name":"openid","required":true,"example":"123456"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/hok/player", 'GET', values, cdn);
  }
};

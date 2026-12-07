'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game3rb Home Listing",
  category: "Games",
  path: "/api/game/game3rb/home",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar game PC terbaru yang dirilis di Game3rb",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/game3rb/home", 'GET', values, cdn);
  }
};

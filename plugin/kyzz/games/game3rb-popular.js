'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game3rb Popular Games",
  category: "Games",
  path: "/api/game/game3rb/popular",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar game PC paling populer di Game3rb",
  parameters: [{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/game3rb/popular", 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game3rb Search Game",
  category: "Games",
  path: "/api/game/game3rb/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari game PC gratis dan repack di Game3rb",
  parameters: [{"name":"query","required":true,"example":"cyberpunk"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/game3rb/search", 'GET', values, cdn);
  }
};

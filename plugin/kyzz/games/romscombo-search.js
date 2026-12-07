'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsCombo Search",
  category: "Games",
  path: "/api/game/romscombo/search",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Cari game ROM di RomsCombo berdasarkan kata kunci",
  parameters: [{"name":"query","required":true,"example":"mario&page=1"},{"name":"page","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romscombo/search", 'GET', values, cdn);
  }
};

'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "RomsCombo Games by Platform",
  category: "Games",
  path: "/api/game/romscombo/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar game berdasarkan konsol / platform di RomsCombo",
  parameters: [{"name":"platform","required":true,"example":"ps2"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/romscombo/list", 'GET', values, cdn);
  }
};

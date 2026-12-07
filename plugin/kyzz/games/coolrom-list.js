'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "CoolROM Games by Platform",
  category: "Games",
  path: "/api/game/coolrom/list",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar game berdasarkan platform konsol dan inisial huruf (a-z atau 0)",
  parameters: [{"name":"platform","required":true,"example":"psx&letter=t"},{"name":"letter","required":false}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/coolrom/list", 'GET', values, cdn);
  }
};

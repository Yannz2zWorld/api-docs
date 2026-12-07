'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game3rb by Category",
  category: "Games",
  path: "/api/game/game3rb/category",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil daftar game PC berdasarkan kategori atau genre di Game3rb",
  parameters: [{"name":"category","required":true,"example":"action"},{"name":"page","required":false,"example":"1"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/game3rb/category", 'GET', values, cdn);
  }
};

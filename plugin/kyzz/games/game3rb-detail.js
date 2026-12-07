'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game3rb Game Detail",
  category: "Games",
  path: "/api/game/game3rb/detail",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Ambil detail lengkap game PC (deskripsi, screenshot, dan link download)",
  parameters: [{"name":"url","required":true,"example":"white-knuckle-download"}],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/game3rb/detail", 'GET', values, cdn);
  }
};

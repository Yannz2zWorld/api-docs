'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Lengkapi Kalimat",
  category: "Games",
  path: "/api/game/lengkapikalimat",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Kuis melengkapi kalimat rumpang",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/lengkapikalimat", 'GET', values, cdn);
  }
};

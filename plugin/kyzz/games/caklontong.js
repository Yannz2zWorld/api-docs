'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Cak Lontong",
  category: "Games",
  path: "/api/game/caklontong",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Kuis teka-teki logika Cak Lontong yang menjebak dan mengasah otak",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/caklontong", 'GET', values, cdn);
  }
};

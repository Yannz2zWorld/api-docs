'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Asah Otak",
  category: "Games",
  path: "/api/game/asahotak",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Pertanyaan kuis asah otak dan jawabannya",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/asahotak", 'GET', values, cdn);
  }
};

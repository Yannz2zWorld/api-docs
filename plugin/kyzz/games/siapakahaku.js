'use strict';
const { proxyKyzz } = require('../../../lib/kyzzProxy');

module.exports = {
  name: "Game Siapakah Aku",
  category: "Games",
  path: "/api/game/siapakahaku",
  method: 'GET',
  premium: false,
  source: 'kyzz',
  description: "Permainan tebak teka-teki siapakah aku",
  parameters: [],
  async run({ values, cdn }) {
    return proxyKyzz("/api/game/siapakahaku", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Family100 2",
  category: "Games",
  path: "/api/games/family100-2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Family100 2, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/family100-2", 'GET', values, cdn);
  }
};

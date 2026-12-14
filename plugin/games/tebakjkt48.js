'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Jkt48",
  category: "Games",
  path: "/api/games/tebakjkt48",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Jkt48, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakjkt48", 'GET', values, cdn);
  }
};

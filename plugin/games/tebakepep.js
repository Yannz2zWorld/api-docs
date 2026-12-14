'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Epep",
  category: "Games",
  path: "/api/games/tebakepep",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Epep, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakepep", 'GET', values, cdn);
  }
};

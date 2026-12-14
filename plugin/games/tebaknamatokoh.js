'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Namatokoh",
  category: "Games",
  path: "/api/games/tebaknamatokoh",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Namatokoh, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebaknamatokoh", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Pop",
  category: "Games",
  path: "/api/games/tebakpop",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Pop, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakpop", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Jenaka",
  category: "Games",
  path: "/api/games/tebakjenaka",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Jenaka, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakjenaka", 'GET', values, cdn);
  }
};

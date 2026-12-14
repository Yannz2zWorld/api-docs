'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Kode",
  category: "Games",
  path: "/api/games/tebakkode",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Kode, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakkode", 'GET', values, cdn);
  }
};

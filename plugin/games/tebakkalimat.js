'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Kalimat",
  category: "Games",
  path: "/api/games/tebakkalimat",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Kalimat, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakkalimat", 'GET', values, cdn);
  }
};

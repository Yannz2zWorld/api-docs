'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Tempat",
  category: "Games",
  path: "/api/games/tebaktempat",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Tempat, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebaktempat", 'GET', values, cdn);
  }
};

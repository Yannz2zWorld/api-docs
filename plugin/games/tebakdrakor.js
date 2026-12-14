'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Drakor",
  category: "Games",
  path: "/api/games/tebakdrakor",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Drakor, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakdrakor", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tekateki",
  category: "Games",
  path: "/api/games/tekateki-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tekateki, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tekateki", 'GET', values, cdn);
  }
};

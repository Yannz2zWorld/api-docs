'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Pokemon",
  category: "Games",
  path: "/api/games/tebakpokemon",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Pokemon, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakpokemon", 'GET', values, cdn);
  }
};

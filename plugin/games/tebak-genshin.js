'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Genshin",
  category: "Games",
  path: "/api/games/tebak-genshin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Genshin, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebak-genshin", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Chara",
  category: "Games",
  path: "/api/games/tebakchara",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Chara, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakchara", 'GET', values, cdn);
  }
};

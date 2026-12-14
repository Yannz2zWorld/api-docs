'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Emoji",
  category: "Games",
  path: "/api/games/tebakemoji",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Emoji, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakemoji", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Heroml",
  category: "Games",
  path: "/api/games/tebakheroml",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Heroml, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakheroml", 'GET', values, cdn);
  }
};

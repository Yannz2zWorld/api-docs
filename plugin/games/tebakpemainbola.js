'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Pemainbola",
  category: "Games",
  path: "/api/games/tebakpemainbola",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Pemainbola, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakpemainbola", 'GET', values, cdn);
  }
};

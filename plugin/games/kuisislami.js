'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kuisislami",
  category: "Games",
  path: "/api/games/kuisislami",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Kuisislami, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/kuisislami", 'GET', values, cdn);
  }
};

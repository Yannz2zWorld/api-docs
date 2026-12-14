'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kuismerdeka",
  category: "Games",
  path: "/api/games/kuismerdeka",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Kuismerdeka, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/kuismerdeka", 'GET', values, cdn);
  }
};

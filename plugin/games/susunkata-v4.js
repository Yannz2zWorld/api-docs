'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Susunkata",
  category: "Games",
  path: "/api/games/susunkata-v4",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Susunkata, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/susunkata", 'GET', values, cdn);
  }
};

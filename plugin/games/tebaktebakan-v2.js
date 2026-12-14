'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Tebakan",
  category: "Games",
  path: "/api/games/tebaktebakan-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Tebakan, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebaktebakan", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Presiden",
  category: "Games",
  path: "/api/games/tebakpresiden",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Presiden, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakpresiden", 'GET', values, cdn);
  }
};

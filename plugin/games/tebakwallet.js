'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tebak Wallet",
  category: "Games",
  path: "/api/games/tebakwallet",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Soal game Tebak Wallet, lengkap sama jawabannya.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/game/tebakwallet", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kata Senja",
  category: "Random",
  path: "/api/random/katasenja",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kata Senja acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/katasenja", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kata Bucin",
  category: "Random",
  path: "/api/random/katabucin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kata Bucin acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/katabucin", 'GET', values, cdn);
  }
};

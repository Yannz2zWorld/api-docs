'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kata Dilan",
  category: "Random",
  path: "/api/random/katadilan",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kata Dilan acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/katadilan", 'GET', values, cdn);
  }
};

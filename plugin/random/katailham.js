'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kata Ilham",
  category: "Random",
  path: "/api/random/katailham",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kata Ilham acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/katailham", 'GET', values, cdn);
  }
};

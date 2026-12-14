'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Quotes",
  category: "Random",
  path: "/api/random/quotes",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Quotes acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/quotes", 'GET', values, cdn);
  }
};

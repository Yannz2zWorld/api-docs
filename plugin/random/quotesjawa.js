'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Quotes Jawa",
  category: "Random",
  path: "/api/random/quotesjawa",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Quotes Jawa acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/quotesjawa", 'GET', values, cdn);
  }
};

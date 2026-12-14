'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bijak",
  category: "Random",
  path: "/api/random/bijak",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bijak acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/bijak", 'GET', values, cdn);
  }
};

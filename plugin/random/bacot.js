'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bacot",
  category: "Random",
  path: "/api/random/bacot",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bacot acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/bacot", 'GET', values, cdn);
  }
};

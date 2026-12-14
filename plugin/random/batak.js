'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Batak",
  category: "Random",
  path: "/api/random/batak",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Batak acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/batak", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Fiersa",
  category: "Random",
  path: "/api/random/fiersa",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Fiersa acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/fiersa", 'GET', values, cdn);
  }
};

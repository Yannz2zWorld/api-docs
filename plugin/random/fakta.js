'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Fakta",
  category: "Random",
  path: "/api/random/fakta",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Fakta acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/fakta", 'GET', values, cdn);
  }
};

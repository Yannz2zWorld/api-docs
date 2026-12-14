'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Sunda",
  category: "Random",
  path: "/api/random/sunda",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Sunda acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/sunda", 'GET', values, cdn);
  }
};

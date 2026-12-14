'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Dare",
  category: "Random",
  path: "/api/random/dare",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Dare acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/dare", 'GET', values, cdn);
  }
};

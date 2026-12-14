'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "China",
  category: "Random",
  path: "/api/random/china",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "China acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/china", 'GET', values, cdn);
  }
};

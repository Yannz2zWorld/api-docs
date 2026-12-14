'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Truth",
  category: "Random",
  path: "/api/random/truth",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Truth acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/truth", 'GET', values, cdn);
  }
};

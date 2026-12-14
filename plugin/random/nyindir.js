'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Nyindir",
  category: "Random",
  path: "/api/random/nyindir",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Nyindir acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/nyindir", 'GET', values, cdn);
  }
};

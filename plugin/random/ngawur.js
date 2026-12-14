'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ngawur",
  category: "Random",
  path: "/api/random/ngawur",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Ngawur acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/ngawur", 'GET', values, cdn);
  }
};

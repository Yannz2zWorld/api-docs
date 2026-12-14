'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Aceh",
  category: "Random",
  path: "/api/random/aceh",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Aceh acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/aceh", 'GET', values, cdn);
  }
};

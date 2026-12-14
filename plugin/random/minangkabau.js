'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Minangkabau",
  category: "Random",
  path: "/api/random/minangkabau",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Minangkabau acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/minangkabau", 'GET', values, cdn);
  }
};

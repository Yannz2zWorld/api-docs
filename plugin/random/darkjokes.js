'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Darkjokes",
  category: "Random",
  path: "/api/random/darkjokes",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Darkjokes acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/darkjokes", 'GET', values, cdn);
  }
};

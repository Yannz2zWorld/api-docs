'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Motivasi",
  category: "Random",
  path: "/api/random/motivasi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Motivasi acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/motivasi", 'GET', values, cdn);
  }
};

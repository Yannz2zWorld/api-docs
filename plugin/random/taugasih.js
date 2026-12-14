'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Taugasih",
  category: "Random",
  path: "/api/random/taugasih",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Taugasih acak.",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/random/taugasih", 'GET', values, cdn);
  }
};

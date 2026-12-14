'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Random Address",
  category: "Tools",
  path: "/api/tools/random-address",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Random Address.",
  parameters: [
    { name: "country", required: true, description: "country" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/random-address", 'GET', values, cdn);
  }
};

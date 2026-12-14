'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cerpen",
  category: "Random",
  path: "/api/random/cerpen",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cerpen.",
  parameters: [
    { name: "type", required: true, description: "type" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/story/cerpen", 'GET', values, cdn);
  }
};

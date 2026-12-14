'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Niat Maghrib",
  category: "Islamic",
  path: "/api/islamic/niatmaghrib",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Niat Maghrib (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/niatmaghrib", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Niat Dzuhur",
  category: "Islamic",
  path: "/api/islamic/niatdzuhur",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Niat Dzuhur (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/niatdzuhur", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tahlil",
  category: "Islamic",
  path: "/api/islamic/tahlil",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Tahlil (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/islamic/tahlil", 'GET', values, cdn);
  }
};

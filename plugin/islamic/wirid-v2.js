'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Wirid",
  category: "Islamic",
  path: "/api/islamic/wirid-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Wirid (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/wirid", 'GET', values, cdn);
  }
};

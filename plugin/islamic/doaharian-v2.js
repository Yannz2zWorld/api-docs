'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Doaharian",
  category: "Islamic",
  path: "/api/islamic/doaharian-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Doaharian (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/doaharian", 'GET', values, cdn);
  }
};

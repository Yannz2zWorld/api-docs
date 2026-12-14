'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bacaan Shalat",
  category: "Islamic",
  path: "/api/islamic/bacaanshalat-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bacaan Shalat (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/bacaanshalat", 'GET', values, cdn);
  }
};

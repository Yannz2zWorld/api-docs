'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bacaan Shalat",
  category: "Islamic",
  path: "/api/islamic/bacaanshalat",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bacaan Shalat (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/islamic/bacaanshalat", 'GET', values, cdn);
  }
};

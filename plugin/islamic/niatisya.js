'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Niat Isya",
  category: "Islamic",
  path: "/api/islamic/niatisya",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Niat Isya (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/niatisya", 'GET', values, cdn);
  }
};

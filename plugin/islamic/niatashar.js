'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Niat Ashar",
  category: "Islamic",
  path: "/api/islamic/niatashar",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Niat Ashar (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/niatashar", 'GET', values, cdn);
  }
};

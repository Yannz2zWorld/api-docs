'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kisah Nabi2",
  category: "Islamic",
  path: "/api/islamic/kisahnabi2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kisah Nabi2 (islami).",
  parameters: [],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/muslim/kisahnabi2", 'GET', values, cdn);
  }
};

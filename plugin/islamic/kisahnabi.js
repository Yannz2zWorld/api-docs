'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Kisah Nabi",
  category: "Islamic",
  path: "/api/islamic/kisahnabi",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Kisah Nabi (islami).",
  parameters: [
    { name: "nabi", required: true, example: "adam", description: "nabi" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/islamic/kisahnabi", 'GET', values, cdn);
  }
};

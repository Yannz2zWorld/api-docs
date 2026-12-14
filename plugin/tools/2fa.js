'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "2fa",
  category: "Tools",
  path: "/api/tools/2fa",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "2fa.",
  parameters: [
    { name: "token", required: true, example: "en", description: "token" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/2fa", 'GET', values, cdn);
  }
};

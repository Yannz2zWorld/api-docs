'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tinyurl",
  category: "Tools",
  path: "/api/tools/tinyurl-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Tinyurl.",
  parameters: [
    { name: "link", required: true, example: "https://example.com", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/tinyurl", 'GET', values, cdn);
  }
};

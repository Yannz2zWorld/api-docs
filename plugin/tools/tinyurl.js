'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tinyurl",
  category: "Tools",
  path: "/api/tools/tinyurl",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Tinyurl.",
  parameters: [
    { name: "link", required: true, example: "https://example.com", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/linkshort/tinyurl", 'GET', values, cdn);
  }
};

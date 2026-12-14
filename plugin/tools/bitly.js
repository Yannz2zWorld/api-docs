'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Bitly",
  category: "Tools",
  path: "/api/tools/bitly",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Bitly.",
  parameters: [
    { name: "link", required: true, example: "https://example.com", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/linkshort/bitly", 'GET', values, cdn);
  }
};

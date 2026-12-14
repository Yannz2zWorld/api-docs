'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Cuttly",
  category: "Tools",
  path: "/api/tools/cuttly",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cuttly.",
  parameters: [
    { name: "link", required: true, example: "https://example.com", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/linkshort/cuttly", 'GET', values, cdn);
  }
};

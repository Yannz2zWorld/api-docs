'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ssweb",
  category: "Tools",
  path: "/api/tools/ssweb-v5",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Ssweb.",
  parameters: [
    { name: "url", required: true, example: "https://example.com", description: "Link" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/ssweb", 'GET', values, cdn);
  }
};

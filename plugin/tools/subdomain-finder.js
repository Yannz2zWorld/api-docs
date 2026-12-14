'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Subdomain Finder",
  category: "Tools",
  path: "/api/tools/subdomain-finder",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Subdomain Finder.",
  parameters: [
    { name: "query", required: true, description: "Kata kunci" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/tools/subdomain-finder", 'GET', values, cdn);
  }
};

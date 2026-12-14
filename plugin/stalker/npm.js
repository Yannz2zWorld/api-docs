'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "NPM Stalk",
  category: "Stalker",
  path: "/api/stalker/npm",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetches information, latest version, author, and statistics about an NPM package.",
  parameters: [
    {name: "name",required: true,description: "name"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/npm', 'GET', values, cdn);
  }
};

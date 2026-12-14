'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "GitHub Stalk",
  category: "Stalker",
  path: "/api/stalker/github",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetch GitHub user profile, stats, repository count, and details by username.",
  parameters: [
    {name: "username",required: true,description: "username"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/github', 'GET', values, cdn);
  }
};

'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Twitter Stalk",
  category: "Stalker",
  path: "/api/stalker/twitter",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Inspect Twitter/X user profiles and retrieve recent tweets without an account.",
  parameters: [
    {name: "username",required: true,description: "username"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/twitter', 'GET', values, cdn);
  }
};

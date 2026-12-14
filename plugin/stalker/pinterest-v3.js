'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Pinterest Stalk",
  category: "Stalker",
  path: "/api/stalker/pinterest-v3",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Fetches a Pinterest user profile, stats, pins, boards, and followers by username.",
  parameters: [
    {name: "username",required: true,description: "username"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/pinterest', 'GET', values, cdn);
  }
};

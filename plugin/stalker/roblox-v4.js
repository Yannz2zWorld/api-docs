'use strict';
const { proxyTheresav } = require('../../lib/theresavProxy');

module.exports = {
  name: "Roblox Stalk",
  category: "Stalker",
  path: "/api/stalker/roblox-v4",
  method: 'GET',
  premium: false,
  source: 'theresav',
  description: "Retrieves comprehensive information about a Roblox user including profile, avatar, badges, groups, and stats.",
  parameters: [
    {name: "username",required: true,description: "username"}
  ],
  async run({ values, cdn }) {
    return proxyTheresav('/api/stalk/roblox', 'GET', values, cdn);
  }
};

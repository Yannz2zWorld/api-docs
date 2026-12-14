'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Roblox Stalk v2",
  category: "Stalker",
  path: "/api/stalker/robloxs",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil Roblox Stalk v2 dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "cristiano", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalk/robloxsv2", 'GET', values, cdn);
  }
};

'use strict';
const { proxyApicloud } = require('../../lib/apicloudProxy');

module.exports = {
  name: "Roblox Stalk",
  category: "Stalker",
  path: "/api/stalker/robloxstalk",
  method: 'GET',
  premium: false,
  source: 'apicloud',
  description: "Cek profil Roblox Stalk dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "cristiano", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyApicloud("/stalker/robloxstalk", 'GET', values, cdn);
  }
};

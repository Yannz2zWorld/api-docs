'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Roblox",
  category: "Stalker",
  path: "/api/stalker/roblox-v5",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Roblox dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "instagram", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/roblox", 'GET', values, cdn);
  }
};

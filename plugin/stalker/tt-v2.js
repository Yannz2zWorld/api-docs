'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tt V2",
  category: "Stalker",
  path: "/api/stalker/tt-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Tt V2 dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "tiktok", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/tt-v2", 'GET', values, cdn);
  }
};

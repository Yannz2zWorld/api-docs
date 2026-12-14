'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ig",
  category: "Stalker",
  path: "/api/stalker/ig-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Ig dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "instagram", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/ig", 'GET', values, cdn);
  }
};

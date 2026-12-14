'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Twitter",
  category: "Stalker",
  path: "/api/stalker/twitter-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Twitter dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "tiktok", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/twitter", 'GET', values, cdn);
  }
};

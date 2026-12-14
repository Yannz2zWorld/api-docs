'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Yt",
  category: "Stalker",
  path: "/api/stalker/yt",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Yt dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "instagram", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/yt", 'GET', values, cdn);
  }
};

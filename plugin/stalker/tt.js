'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Tt",
  category: "Stalker",
  path: "/api/stalker/tt",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Tt dari username/ID.",
  parameters: [
    { name: "username", required: true, example: "tiktok", description: "Username" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/tt", 'GET', values, cdn);
  }
};

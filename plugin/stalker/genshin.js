'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Genshin",
  category: "Stalker",
  path: "/api/stalker/genshin",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Genshin dari username/ID.",
  parameters: [
    { name: "id", required: true, example: "800000000", description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/genshin", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Hok",
  category: "Stalker",
  path: "/api/stalker/hok",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Hok dari username/ID.",
  parameters: [
    { name: "id", required: true, example: "1", description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/hok", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ff",
  category: "Stalker",
  path: "/api/stalker/ff",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Ff dari username/ID.",
  parameters: [
    { name: "id", required: true, example: "1234567", description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/ff", 'GET', values, cdn);
  }
};

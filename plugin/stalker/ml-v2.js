'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ml",
  category: "Stalker",
  path: "/api/stalker/ml-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Ml dari username/ID.",
  parameters: [
    { name: "id", required: true, example: "1422073161", description: "ID" },
    { name: "server", required: true, example: "15910", description: "Server/zone" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/ml", 'GET', values, cdn);
  }
};

'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Ml V3",
  category: "Stalker",
  path: "/api/stalker/ml-v3",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Ml V3 dari username/ID.",
  parameters: [
    { name: "id", required: true, description: "ID" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/ml-v3", 'GET', values, cdn);
  }
};

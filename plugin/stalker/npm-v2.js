'use strict';
const { proxyBotcahx } = require('../../lib/botcahxProxy');

module.exports = {
  name: "Npm",
  category: "Stalker",
  path: "/api/stalker/npm-v2",
  method: 'GET',
  premium: false,
  source: 'botcahx',
  description: "Cek profil Npm dari username/ID.",
  parameters: [
    { name: "name", required: true, example: "budi", description: "Nama" }
  ],
  async run({ values, cdn }) {
    return proxyBotcahx("/api/stalk/npm", 'GET', values, cdn);
  }
};
